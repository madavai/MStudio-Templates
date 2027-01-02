// ---- an uploaded presentation, read on this device and made recolourable: every colour in it becomes a name the sliders can set
const UP = { colours: [], weight: [], urls: [], n: 0, left: {}, made: [], keep: false, file: null };   // made: of a file that is kept, the colour each name comes from
const EMU = 9525;
async function unzip(buf) {
  const v = new DataView(buf), u8 = new Uint8Array(buf), td = new TextDecoder(); let e = buf.byteLength - 22;
  while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('zip');
  const count = v.getUint16(e + 10, true), files = {}, names = []; let p = v.getUint32(e + 16, true);
  for (let i = 0; i < count && v.getUint32(p, true) === 0x02014b50; i++) {
    const nlen = v.getUint16(p + 28, true), name = td.decode(u8.subarray(p + 46, p + 46 + nlen));
    names.push(name); files[name] = { method: v.getUint16(p + 10, true), csize: v.getUint32(p + 20, true), off: v.getUint32(p + 42, true) };
    p += 46 + nlen + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
  }
  const get = async (name) => { const f = files[name]; if (!f) return null; const start = f.off + 30 + v.getUint16(f.off + 26, true) + v.getUint16(f.off + 28, true), raw = u8.subarray(start, start + f.csize);
    if (f.method === 0) return raw.slice();
    return new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()); };
  const xml = async (name) => { const b = await get(name); return b ? new DOMParser().parseFromString(td.decode(b), 'application/xml') : null; };
  return { has: (n) => !!files[n], get, xml, names };
}
const embedOf = (blip) => { if (!blip) return ''; const own = blip.getAttribute('r:embed'); if (own) return own; const sv = [...blip.getElementsByTagName('*')].find((x) => x.localName === 'svgBlip'); return sv ? sv.getAttribute('r:embed') : ''; };
const kid = (el, name) => { if (!el) return null; for (const c of el.children) if (c.localName === name) return c; return null; };
const kids = (el, name) => (el ? [...el.children].filter((c) => !name || c.localName === name) : []);
const deep = (el, ...names) => names.reduce((x, nm) => kid(x, nm), el);
const num = (el, a, d = 0) => (el && el.hasAttribute(a) ? +el.getAttribute(a) : d);
const norm = (base, target) => { const parts = (target[0] === '/' ? target.slice(1) : base.replace(/[^/]+$/, '') + target).split('/'), out = []; parts.forEach((q) => { if (q === '..') out.pop(); else if (q !== '.') out.push(q); }); return out.join('/'); };
async function relsOf(zip, part) { const d = await zip.xml(part.replace(/([^/]+)$/, '_rels/$1.rels')), map = {}; if (d) for (const r of d.documentElement.children) map[r.getAttribute('Id')] = { type: (r.getAttribute('Type') || '').split('/').pop(), target: r.getAttribute('TargetMode') === 'External' ? '' : norm(part, r.getAttribute('Target')) }; return map; }
const PRESET = { black: '000000', white: 'FFFFFF', red: 'FF0000', green: '008000', blue: '0000FF', yellow: 'FFFF00', gray: '808080', grey: '808080', orange: 'FFA500', purple: '800080' };

// a colour as the file writes it, with its lighter, darker and see-through changes
function colourOf(el, theme) {
  const c = el && [...el.children].find((x) => /Clr$/.test(x.localName)); if (!c) return null;
  const val = c.getAttribute('val'); let h = null, slot = '';
  if (c.localName === 'srgbClr') h = val; else if (c.localName === 'schemeClr') h = theme[slot = theme._slot && val !== 'phClr' ? theme._slot(val) : { bg1: 'lt1', tx1: 'dk1', bg2: 'lt2', tx2: 'dk2', phClr: 'accent1' }[val] || val];
  else if (c.localName === 'sysClr') h = c.getAttribute('lastClr') || (val === 'window' ? 'FFFFFF' : '000000'); else if (c.localName === 'prstClr') h = PRESET[val] || '808080';
  if (!/^[0-9a-f]{6}$/i.test(h || '')) return null;
  const mods = modsOf(c); return Object.assign({ mods, far: UP.doc && c.ownerDocument !== UP.doc ? 1 : 0, from: slot ? 'S' + (theme._id || '') + '|' + slot : c.getAttribute('data-use') || '' }, bend(h, mods));
}
const modsOf = (c) => [...c.children].map((t) => [t.localName, num(t, 'val') / 100000]);
function bend(h, mods) {
  let rgb = [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)), a = 1;
  for (const [nm, k] of mods || []) {
    if (nm === 'alpha') a = k; else if (nm === 'tint') rgb = rgb.map((q) => q + (255 - q) * (1 - k)); else if (nm === 'shade') rgb = rgb.map((q) => q * k);
    else if (nm === 'lumMod' || nm === 'lumOff' || nm === 'satMod') { const mx = Math.max(...rgb) / 255, mn = Math.min(...rgb) / 255; let l = (mx + mn) / 2, d = mx - mn, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0, hh = 0;
      if (d) { const [r, g, b] = rgb.map((q) => q / 255); hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hh = (hh * 60 + 360) % 360; }
      if (nm === 'lumMod') l *= k; else if (nm === 'lumOff') l += k; else s *= k; l = clamp(l, 0, 1); s = clamp(s, 0, 1);
      const cc = (1 - Math.abs(2 * l - 1)) * s, x = cc * (1 - Math.abs((hh / 60) % 2 - 1)), m = l - cc / 2; rgb = [[cc, x, 0], [x, cc, 0], [0, cc, x], [0, x, cc], [x, 0, cc], [cc, 0, x]][Math.floor(hh / 60) % 6].map((q) => (q + m) * 255); } }
  return { hex: '#' + rgb.map((q) => clamp(Math.round(q), 0, 255).toString(16).padStart(2, '0')).join(''), a };
}
const cvar = (col, area) => { if (UP.keep) { const key = (col.far ? 'F' : '') + (col.from || col.hex) + JSON.stringify(col.mods || []); let j = UP.keys.indexOf(key); if (j < 0) { j = UP.keys.push(key) - 1; UP.colours.push(col.hex); UP.weight.push(1); UP.made.push(col); } return 'var(--u' + j + ')'; } let i = UP.colours.indexOf(col.hex); if (i < 0) { i = UP.colours.push(col.hex) - 1; UP.weight.push(0); } UP.weight[i] += area || 1; return 'var(--u' + i + ')'; };

// the outline of a ready shape, in its own box
const STAR = { star4: [4, 0.25], star5: [5, 0.382], star6: [6, 0.577], star7: [7, 0.692], star8: [8, 0.75], star10: [10, 0.851], star12: [12, 0.75], star16: [16, 0.75], star24: [24, 0.75], star32: [32, 0.75] }, SIDES = { pentagon: 5, heptagon: 7, decagon: 10, dodecagon: 12 };
const FOLD = { octagon: [1, 1, 1, 1], snip1Rect: [0, 1, 0, 0], snip2SameRect: [1, 1, 0, 0], snip2DiagRect: [2, 1, 2, 1], round1Rect: [0, 1, 0, 0], round2SameRect: [1, 1, 0, 0], round2DiagRect: [1, 2, 1, 2], plaque: [1, 1, 1, 1], flowChartAlternateProcess: [1, 1, 1, 1] };
function geom(prst, w, h, av, avs) {
  const m = Math.min(w, h), o = m * (av == null ? 0.25 : av), f = (q) => +q.toFixed(2);
  if (STAR[prst] || SIDES[prst]) { const [n, r] = STAR[prst] || [SIDES[prst], 1], k = av != null && STAR[prst] ? av * 2 : r, N = STAR[prst] ? n * 2 : n, q = []; for (let i = 0; i < N; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / N, c = STAR[prst] && i % 2 ? k : 1; q.push(f(w / 2 + w / 2 * c * Math.cos(a)) + ' ' + f(h / 2 + h / 2 * c * Math.sin(a))); } return 'M' + q.join('L') + 'Z'; }
  if (FOLD[prst]) { const d = { octagon: 0.29289, snip2DiagRect: [0, 0.16667], round2DiagRect: [0.16667, 0] }[prst], a = [0, 1].map((i) => m * Math.min(0.5, avs && avs[i] !== undefined ? avs[i] : Array.isArray(d) ? d[i] : d !== undefined ? d : i && /2Same/.test(prst) ? 0 : 0.16667)), c = FOLD[prst].map((x) => (x ? a[x - 1] || 0 : 0)), R = /^round|Alternate/.test(prst), t = (r, x, y) => (!r ? '' : R ? 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x) + ' ' + f(y) : 'L' + f(x) + ' ' + f(y));
    return 'M' + f(c[0]) + ' 0H' + f(w - c[1]) + t(c[1], w, c[1]) + 'V' + f(h - c[2]) + t(c[2], w - c[2], h) + 'H' + f(c[3]) + t(c[3], 0, h - c[3]) + 'V' + f(c[0]) + t(c[0], c[0], 0) + 'Z'; }
  const arrow = (a, len, th) => { const q = m * (avs && avs[1] !== undefined ? avs[1] : 0.5), y = th * (1 - (avs && avs[0] !== undefined ? avs[0] : 0.5)) / 2; return [[0, y], [len - q, y], [len - q, 0], [len, th / 2], [len - q, th], [len - q, th - y], [0, th - y]].concat(a === 'notchedRightArrow' ? [[q * (th - 2 * y) / th, th / 2]] : []); }, lines = (l) => 'M' + l.map((q) => f(q[0]) + ' ' + f(q[1])).join('L') + 'Z';
  if (prst === 'rightArrow' || prst === 'notchedRightArrow') return lines(arrow(prst, w, h)); if (prst === 'leftArrow') return lines(arrow(prst, w, h).map((q) => [w - q[0], q[1]])); if (prst === 'downArrow') return lines(arrow(prst, h, w).map((q) => [q[1], q[0]])); if (prst === 'upArrow') return lines(arrow(prst, h, w).map((q) => [q[1], h - q[0]]));
  if (prst === 'plus' || prst === 'mathPlus') { const c = m * (av == null ? 0.25 : av); return lines([[c, 0], [w - c, 0], [w - c, c], [w, c], [w, h - c], [w - c, h - c], [w - c, h], [c, h], [c, h - c], [0, h - c], [0, c], [c, c]]); } if (prst === 'flowChartDecision') return geom('diamond', w, h); if (prst === 'flowChartPreparation') return lines([[w / 5, 0], [w * 0.8, 0], [w, h / 2], [w * 0.8, h], [w / 5, h], [0, h / 2]]);
  switch (prst) {
    case 'ellipse': return 'M0 ' + f(h / 2) + 'a' + f(w / 2) + ' ' + f(h / 2) + ' 0 1 0 ' + f(w) + ' 0a' + f(w / 2) + ' ' + f(h / 2) + ' 0 1 0 ' + f(-w) + ' 0Z';
    case 'roundRect': { const r = f(m * (av == null ? 0.1667 : Math.min(0.5, av))); return 'M' + r + ' 0H' + f(w - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + f(w) + ' ' + r + 'V' + f(h - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + f(w - r) + ' ' + f(h) + 'H' + r + 'A' + r + ' ' + r + ' 0 0 1 0 ' + f(h - r) + 'V' + r + 'A' + r + ' ' + r + ' 0 0 1 ' + r + ' 0Z'; }
    case 'triangle': return 'M' + f(w * (av == null ? 0.5 : av)) + ' 0L' + f(w) + ' ' + f(h) + 'L0 ' + f(h) + 'Z';
    case 'rtTriangle': return 'M0 0L' + f(w) + ' ' + f(h) + 'L0 ' + f(h) + 'Z';
    case 'diamond': return 'M' + f(w / 2) + ' 0L' + f(w) + ' ' + f(h / 2) + 'L' + f(w / 2) + ' ' + f(h) + 'L0 ' + f(h / 2) + 'Z';
    case 'parallelogram': return 'M' + f(o) + ' 0H' + f(w) + 'L' + f(w - o) + ' ' + f(h) + 'H0Z';
    case 'trapezoid': return 'M' + f(o) + ' 0H' + f(w - o) + 'L' + f(w) + ' ' + f(h) + 'H0Z';
    case 'hexagon': return 'M' + f(o) + ' 0H' + f(w - o) + 'L' + f(w) + ' ' + f(h / 2) + 'L' + f(w - o) + ' ' + f(h) + 'H' + f(o) + 'L0 ' + f(h / 2) + 'Z';
    case 'homePlate': { const q = m * (av == null ? 0.5 : av); return 'M0 0H' + f(w - q) + 'L' + f(w) + ' ' + f(h / 2) + 'L' + f(w - q) + ' ' + f(h) + 'H0Z'; }
    case 'chevron': { const q = m * (av == null ? 0.5 : av); return 'M0 0H' + f(w - q) + 'L' + f(w) + ' ' + f(h / 2) + 'L' + f(w - q) + ' ' + f(h) + 'H0L' + f(q) + ' ' + f(h / 2) + 'Z'; }
    case 'donut': { const q = m * (av == null ? 0.25 : av); return geom('ellipse', w, h) + 'M' + f(q) + ' ' + f(h / 2) + 'a' + f(w / 2 - q) + ' ' + f(h / 2 - q) + ' 0 1 1 ' + f(w - 2 * q) + ' 0a' + f(w / 2 - q) + ' ' + f(h / 2 - q) + ' 0 1 1 ' + f(2 * q - w) + ' 0Z'; }
    case 'frame': { const q = m * (av == null ? 0.125 : av); return 'M0 0H' + f(w) + 'V' + f(h) + 'H0ZM' + f(q) + ' ' + f(q) + 'V' + f(h - q) + 'H' + f(w - q) + 'V' + f(q) + 'Z'; }
    case 'textNoShape': return '';
    case 'line': case 'straightConnector1': return 'M0 0L' + f(w) + ' ' + f(h);
    default: return 'M0 0H' + f(w) + 'V' + f(h) + 'H0Z';
  }
}
const KNOWN = 'frame textNoShape rect ellipse roundRect triangle rtTriangle diamond parallelogram trapezoid hexagon homePlate chevron donut line straightConnector1 snip1Rect snip2DiagRect snip2SameRect round1Rect round2SameRect round2DiagRect flowChartProcess'.split(' ').concat(Object.keys(STAR), Object.keys(SIDES), Object.keys(FOLD), 'rightArrow notchedRightArrow leftArrow upArrow downArrow plus mathPlus flowChartDecision flowChartPreparation'.split(' '));
// a shape drawn by hand in the file: its own lines and curves
function custom(cg, w, h) {
  let d = '';
  for (const p of kids(kid(cg, 'pathLst'), 'path')) { const sx = w / (num(p, 'w') || w * EMU), sy = h / (num(p, 'h') || h * EMU); let cur = [0, 0];
    const pt = (q) => { cur = [num(q, 'x') * sx, num(q, 'y') * sy]; return cur[0].toFixed(2) + ' ' + cur[1].toFixed(2); };
    for (const c of p.children) { const ps = kids(c, 'pt');
      if (c.localName === 'moveTo') d += 'M' + pt(ps[0]); else if (c.localName === 'lnTo') d += 'L' + pt(ps[0]);
      else if (c.localName === 'cubicBezTo') d += 'C' + ps.map(pt).join(' '); else if (c.localName === 'quadBezTo') d += 'Q' + ps.map(pt).join(' ');
      else if (c.localName === 'arcTo') { const rx = num(c, 'wR') * sx, ry = num(c, 'hR') * sy, st = num(c, 'stAng') / 60000 * Math.PI / 180, swp = num(c, 'swAng') / 60000 * Math.PI / 180, cx = cur[0] - rx * Math.cos(st), cy = cur[1] - ry * Math.sin(st);
        if (Math.abs(swp) > 6.2) { const mx = cx + rx * Math.cos(st + Math.PI), my = cy + ry * Math.sin(st + Math.PI), one = 'A' + rx.toFixed(2) + ' ' + ry.toFixed(2) + ' 0 1 1 '; d += one + mx.toFixed(2) + ' ' + my.toFixed(2) + one + cur[0].toFixed(2) + ' ' + cur[1].toFixed(2); continue; } cur = [cx + rx * Math.cos(st + swp), cy + ry * Math.sin(st + swp)]; d += 'A' + rx.toFixed(2) + ' ' + ry.toFixed(2) + ' 0 ' + (Math.abs(swp) > Math.PI ? 1 : 0) + ' ' + (swp > 0 ? 1 : 0) + ' ' + cur[0].toFixed(2) + ' ' + cur[1].toFixed(2); }
      else if (c.localName === 'close') d += 'Z'; } }
  return d;
}

// the outline of any shape of the file in its own box, with its handles
function outlineOf(pr, w, h) { const pg = kid(pr, 'prstGeom'), cg = kid(pr, 'custGeom'); if (cg) return custom(cg, w, h); const avs = kids(kid(pg, 'avLst'), 'gd').map((g) => +(g.getAttribute('fmla') || '').replace('val ', '') / 100000); return geom(pg ? pg.getAttribute('prst') : 'rect', w, h, avs.length ? avs[0] : null, avs); }

// how far the words of a shape stand in from its edges, as the form itself asks
function roomOf(pr, w, h) { const pg = kid(pr, 'prstGeom'), n = pg ? pg.getAttribute('prst') : '', avs = kids(kid(pg, 'avLst'), 'gd').map((g) => +(g.getAttribute('fmla') || '').replace('val ', '') / 100000), m = Math.min(w, h), all = (v) => [v, v, v, v], a = (i, d) => m * Math.min(0.5, avs[i] === undefined ? d : avs[i]); if (n === 'ellipse') return [w * 0.14645, h * 0.14645, w * 0.14645, h * 0.14645]; if (n === 'roundRect') return all(a(0, 0.16667) * 0.29289); if (n === 'octagon') return all(a(0, 0.29289) / 2); if (n === 'snip2DiagRect') return all(Math.max(a(0, 0), a(1, 0.16667)) / 2); if (n === 'round2DiagRect') return all(Math.max(a(0, 0.16667), a(1, 0)) * 0.29289); if (n === 'flowChartPreparation') return [w / 5, 0, w / 5, 0]; if (n === 'hexagon') { const v = a(0, 0.25) * 0.6; return [v, v * h / w, v, v * h / w]; } if (/^(diamond|flowChartDecision)$/.test(n)) return [w / 4, h / 4, w / 4, h / 4]; return [0, 0, 0, 0]; }

// where a thing stands, in pixels; a title or a text that says no place of its own stands where its layout, or its master, says
const boxOf = (pr) => { const x = kid(pr, 'xfrm'), off = kid(x, 'off'), ext = kid(x, 'ext'); return x && off && ext ? { x: num(off, 'x') / EMU, y: num(off, 'y') / EMU, w: num(ext, 'cx') / EMU, h: num(ext, 'cy') / EMU, rot: num(x, 'rot') / 60000, fh: x.getAttribute('flipH') === '1', fv: x.getAttribute('flipV') === '1', el: x } : null; };
async function aboveOf(zip, rels) { const out = []; let lay = Object.values(rels).find((r) => r.type === 'slideLayout'); for (let i = 0; i < 2 && lay; i++) { const d = await zip.xml(lay.target); if (!d) break; out.push(d); const r = await relsOf(zip, lay.target); lay = Object.values(r).find((q) => q.type === 'slideMaster'); } return out; }
const phOf = (el) => deep(el, 'nvSpPr', 'nvPr', 'ph'), phKind = (p) => (/title/i.test(p.getAttribute('type') || '') && p.getAttribute('type') !== 'subTitle' ? 'title' : p.getAttribute('type') || 'body');
function placeOf(el, above) { const p = phOf(el); if (!p) return null; for (const d of above) { const all = [...d.getElementsByTagNameNS('*', 'sp')].filter(phOf), hit = (p.hasAttribute('idx') && all.find((q) => phOf(q).getAttribute('idx') === p.getAttribute('idx'))) || all.find((q) => phKind(phOf(q)) === phKind(p)) || (phKind(p) === 'subTitle' && all.find((q) => phKind(phOf(q)) === 'body')), b = hit && boxOf(kid(hit, 'spPr')); if (b) return b; } return null; }

// with a third word, the file is one that is kept (kept.js): each slide then reads its own theme and its master's drawings too
// `again`: slides of that file drawn anew from their changed words (restyle.js): { docs, under, rels, items, pre, font }; the names of colours go on
async function readPptx(file, most, whole, again) {
  const zip = whole ? whole.zip : await unzip(await file.arrayBuffer()), pres = await zip.xml('ppt/presentation.xml'); if (!pres) throw new Error('pptx');
  const prels = await relsOf(zip, 'ppt/presentation.xml'), sz = [...pres.documentElement.children].find((c) => c.localName === 'sldSz'), W = num(sz, 'cx', 12192000) / EMU, H = num(sz, 'cy', 6858000) / EMU;
  const order = kids(kid(pres.documentElement, 'sldIdLst')).map((x) => (prels[x.getAttribute('r:id')] || {}).target).filter(Boolean).slice(0, most || 12).filter((p) => !again || again.docs[p]);
  const themeDoc = await zip.xml(Object.values(prels).filter((r) => r.type === 'theme').map((r) => r.target)[0] || 'ppt/theme/theme1.xml'); let theme = {};
  const scheme = themeDoc && themeDoc.getElementsByTagNameNS('*', 'clrScheme')[0];
  if (scheme) for (const c of scheme.children) { const x = c.firstElementChild; theme[c.localName] = x ? (x.getAttribute('val') && x.localName === 'srgbClr' ? x.getAttribute('val') : x.getAttribute('lastClr') || '000000') : '000000'; }
  if (!again) Object.assign(UP, { colours: [], weight: [], urls: [], left: {}, made: [], keys: [], keep: !!whole });
  const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', bmp: 'image/bmp', svg: 'image/svg+xml', webp: 'image/webp' }, pics = whole ? whole.pics || (whole.pics = {}) : {}, PRE = again ? again.pre : '';
  const picture = async (part) => { if (part in pics) return pics[part]; if (again && again.made[part]) return again.made[part]; const ext = part.split('.').pop().toLowerCase(), b = MIME[ext] ? await zip.get(part) : null; let u = ''; if (b) { let bin = ''; for (let i = 0; i < b.length; i += 32768) bin += String.fromCharCode.apply(null, b.subarray(i, i + 32768)); u = 'data:' + MIME[ext] + ';base64,' + btoa(bin); } pics[part] = u; return u; };
  const out = []; let gid = 0;
  const leave = (what) => { if (again) return; UP.left[what] = (UP.left[what] || 0) + 1; };
  for (const part of order) {
    const doc = again ? again.docs[part] : await zip.xml(part); if (!doc) continue; UP.doc = whole ? doc : null;   // what stands in another part than the slide (its layout, its theme) is `far`
    let rels = Object.assign({}, await relsOf(zip, part), again && again.rels[part]), above = await aboveOf(zip, rels); const defs = [], S1 = whole && whole.slides.find((s) => s.part === part); if (S1) theme = S1.env.theme;
    // the ground: the slide's own, else its layout's, else its master's
    let bgEl = deep(doc.documentElement, 'cSld', 'bg'), bgRels = rels, lay = Object.values(rels).find((r) => r.type === 'slideLayout');
    if (!bgEl && lay) { const ld = await zip.xml(lay.target), lr = await relsOf(zip, lay.target); bgEl = ld && deep(ld.documentElement, 'cSld', 'bg'); bgRels = lr;
      if (!bgEl) { const ms = Object.values(lr).find((r) => r.type === 'slideMaster'); if (ms) { const md = await zip.xml(ms.target); bgEl = md && deep(md.documentElement, 'cSld', 'bg'); bgRels = await relsOf(zip, ms.target); } } }
    const paint = (pr, w, h, area) => {       // how a thing is filled: '' when the file says nothing
      if (!pr) return ''; if (kid(pr, 'noFill')) return 'fill:none';
      const so = kid(pr, 'solidFill'), gr = kid(pr, 'gradFill'), pa = kid(pr, 'pattFill');
      if (so) { const c = colourOf(so, theme); return c ? 'fill:' + cvar(c, area) + (c.a < 1 ? ';fill-opacity:' + c.a.toFixed(3) : '') : ''; }
      if (gr) { const stops = kids(kid(gr, 'gsLst'), 'gs').map((g) => [num(g, 'pos') / 1000, colourOf(g, theme)]).filter((q) => q[1]).sort((a, b) => a[0] - b[0]); if (!stops.length) return '';
        const id = PRE + 'ug' + (gid++), ln = kid(gr, 'lin'), st = stops.map(([p, c]) => '<stop offset="' + p + '%" style="stop-color:' + cvar(c, area / stops.length) + (c.a < 1 ? ';stop-opacity:' + c.a.toFixed(3) : '') + '"/>').join('');
        if (ln || !kid(gr, 'path')) { const a = num(ln, 'ang') / 60000 * Math.PI / 180; defs.push('<linearGradient id="' + id + '" x1="' + (0.5 - 0.5 * Math.cos(a)).toFixed(3) + '" y1="' + (0.5 - 0.5 * Math.sin(a)).toFixed(3) + '" x2="' + (0.5 + 0.5 * Math.cos(a)).toFixed(3) + '" y2="' + (0.5 + 0.5 * Math.sin(a)).toFixed(3) + '">' + st + '</linearGradient>'); }
        else defs.push('<radialGradient id="' + id + '" cx="0.5" cy="0.5" r="0.7">' + st + '</radialGradient>');
        return 'fill:url(#' + id + ')'; }
      if (pa) { const c = colourOf(kid(pa, 'fgClr'), theme); return c ? 'fill:' + cvar(c, area) + ';fill-opacity:0.5' : ''; }
      return '';
    };
    const edge = (ln, style) => { if (ln && kid(ln, 'noFill')) return ''; const so = ln && kid(ln, 'solidFill'), ref = !so && style && kid(style, 'lnRef'), c = so ? colourOf(so, theme) : ref && num(ref, 'idx') > 0 ? colourOf(ref, theme) : null;
      return c ? ';stroke:' + cvar(c, 1) + ';stroke-width:' + Math.max(0.5, num(ln, 'w', 12700) / EMU).toFixed(2) + (c.a < 1 ? ';stroke-opacity:' + c.a.toFixed(3) : '') + dashOf(ln) : ''; };
    const dashOf = (ln) => { const q = ln && kid(ln, 'prstDash'), v = q && q.getAttribute('val'), w = Math.max(0.5, num(ln, 'w', 9525) / EMU), l = { dot: [1, 3], sysDot: [1, 1], dash: [4, 3], sysDash: [3, 1], lgDash: [8, 3], dashDot: [4, 3, 1, 3], lgDashDot: [8, 3, 1, 3], sysDashDot: [3, 1, 1, 1], lgDashDotDot: [8, 3, 1, 3, 1, 3], sysDashDotDot: [3, 1, 1, 1, 1, 1] }[v]; return l ? ';stroke-dasharray:' + l.map((x) => (x * w).toFixed(1)).join(' ') : ''; };
    let bg = '<rect width="' + W + '" height="' + H + '" style="fill:#ffffff"/>', bgHex = '#ffffff';
    if (bgEl) { const bp = kid(bgEl, 'bgPr'), ref = kid(bgEl, 'bgRef'), blip = bp && deep(bp, 'blipFill', 'blip');
      if (blip) { const r = bgRels[embedOf(blip)], u = r && await picture(r.target); if (u) bg = '<image href="' + u + '" width="' + W + '" height="' + H + '" preserveAspectRatio="xMidYMid slice"/>'; bgHex = '#555555'; }
      else { const st = bp ? paint(bp, W, H, W * H) : ''; const c = !st && ref ? colourOf(ref, theme) : null; if (st || c) bg = '<rect width="' + W + '" height="' + H + '" style="' + (st || 'fill:' + cvar(c, W * H)) + '"/>';
        const first = bp && (kid(bp, 'solidFill') || deep(bp, 'gradFill', 'gsLst', 'gs')); const fc = first ? colourOf(first, theme) : c; if (fc) bgHex = fc.hex; } }
    const dark = lum(bgHex) < 0.25;
    const words = (sp, w, h, style, room = [0, 0, 0, 0]) => {       // the words of a shape, wrapped and placed as the file says
      const body = kid(sp, 'txBody'); if (!body || !body.textContent.trim()) return '';
      const bp = kid(body, 'bodyPr'), ph = deep(sp, 'nvSpPr', 'nvPr', 'ph'), type = ph ? ph.getAttribute('type') || 'body' : '', base = /title/i.test(type) ? (type === 'subTitle' ? 2400 : 4000) : 1800;
      const bps = [bp].concat(S1 ? phHits(sp, above).map((q) => deep(q, 'txBody', 'bodyPr')) : []).filter(Boolean), said = (k) => { const q = bps.find((x) => x.hasAttribute(k)); return q ? q.getAttribute(k) : null; }, ins = ['lIns', 'tIns', 'rIns', 'bIns'].map((k, i) => (said(k) === null ? (i % 2 ? 45720 : 91440) : +said(k)) / EMU + room[i]), scale = num(kid(bp, 'normAutofit'), 'fontScale', 100000) / 100000;
      const fref = style && kid(style, 'fontRef'), inh = S1 && whole.ink(sp, above, S1.env), dflt = (inh && colourOf(inh, theme)) || (S1 && theme[theme._slot('tx1')] && { hex: '#' + theme[theme._slot('tx1')].toLowerCase(), a: 1, mods: [], far: 1, from: 'S' + theme._id + '|' + theme._slot('tx1') }) || (fref && colourOf(fref, theme)) || { hex: dark ? '#ffffff' : '#' + (theme.dk1 || '000000').toLowerCase(), a: 1 };
      const html = kids(body, 'p').map((p) => { const pp = kid(p, 'pPr'), up = S1 ? whole.chain(sp, above, S1.env, num(pp, 'lvl')) : null, got = (fn, d) => { for (const q of up || []) { const v = fn(q); if (v) return v; } return d; }, al = { ctr: 'center', r: 'right', just: 'justify' }[(pp && pp.getAttribute('algn')) || got((q) => q.getAttribute('algn'))] || 'left', size0 = +got((q) => num(kid(q, 'defRPr'), 'sz'), base), bold0 = got((q) => { const d = kid(q, 'defRPr'); return d && d.getAttribute('b'); }, '0'); let inner = '', endSz = num(kid(p, 'endParaRPr'), 'sz', size0);
        for (const r of p.children) { if (r.localName === 'br') { inner += '<br>'; continue; } if (r.localName !== 'r' && r.localName !== 'fld') continue;
          const rp = kid(r, 'rPr'), c = (rp && kid(rp, 'solidFill') && colourOf(kid(rp, 'solidFill'), theme)) || dflt, szp = num(rp, 'sz', size0) / 100 * 1.3333 * scale, face0 = rp && kid(rp, 'latin') ? kid(rp, 'latin').getAttribute('typeface') : '', face = S1 && !/^[^+]/.test(face0 || '') ? whole.faceOf(sp, above, S1.env, face0, num(pp, 'lvl'), again && again.font) : face0;
          inner += '<span style="font-size:' + szp.toFixed(1) + 'px;color:' + cvar(c, 2) + (c.a < 1 ? ';opacity:' + c.a.toFixed(2) : '') + (((rp && rp.getAttribute('b')) || bold0) === '1' ? ';font-weight:700' : '') + (rp && rp.getAttribute('i') === '1' ? ';font-style:italic' : '')
            + (rp && rp.hasAttribute('spc') ? ';letter-spacing:' + (num(rp, 'spc') / 100 * 1.3333).toFixed(1) + 'px' : '') + (rp && rp.getAttribute('cap') === 'all' ? ';text-transform:uppercase' : '') + (face && !/^\+/.test(face) ? ';font-family:\'' + esc(face).replace(/'/g, '') + '\',' + FALLS(face) : '') + '">' + (S1 ? figMarks : esc)(kid(r, 't') ? kid(r, 't').textContent : '') + '</span>'; }
        return '<div style="text-align:' + al + ';min-height:' + (endSz / 100 * 1.3333 * 1.2 * scale).toFixed(1) + 'px">' + inner + '</div>'; }).join('');
      const anchor = { ctr: 'center', b: 'flex-end' }[said('anchor')] || 'flex-start', vert = bp && /vert/i.test(bp.getAttribute('vert') || '');
      return '<foreignObject width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" style="overflow:visible"><div style="width:' + w.toFixed(1) + 'px;height:' + h.toFixed(1) + 'px;box-sizing:border-box;padding:' + ins[1].toFixed(1) + 'px ' + ins[2].toFixed(1) + 'px ' + ins[3].toFixed(1) + 'px ' + ins[0].toFixed(1) + 'px;display:flex;flex-direction:column;justify-content:' + anchor + ';line-height:1.2;font-family:Inter,system-ui,sans-serif;white-space:' + (bp && bp.getAttribute('wrap') === 'none' ? 'pre' : 'pre-wrap') + (vert ? ';writing-mode:vertical-rl' : '') + '">' + html + '</div></foreignObject>';
    };
    const box = boxOf;
    // a shadow or a glow, as near as the page can draw it; an inner shadow and 3D are not drawn
    const effect = (pr, w, h) => { const ef = kid(pr, 'effectLst'), sh = kid(ef, 'outerShdw'), gl = kid(ef, 'glow'); if (!sh && !gl) return ''; const q = sh || gl, c = colourOf(q, theme); if (!c) return ''; const r = num(q, sh ? 'blurRad' : 'rad') / EMU, d = sh ? num(sh, 'dist') / EMU : 0, a = sh ? num(sh, 'dir') / 60000 * Math.PI / 180 : 0, id = PRE + 'uf' + (gid++), pad = r * 2 + d + 4, one = (k, o) => '<feDropShadow in="SourceGraphic" dx="' + (d * Math.cos(a)).toFixed(1) + '" dy="' + (d * Math.sin(a)).toFixed(1) + '" stdDeviation="' + (r * k).toFixed(1) + '" style="flood-color:' + cvar(c, 1) + ';flood-opacity:' + Math.min(1, c.a * o).toFixed(3) + '" result="s' + k + '"/>';
      defs.push('<filter id="' + id + '" filterUnits="userSpaceOnUse" x="' + (-pad).toFixed(0) + '" y="' + (-pad).toFixed(0) + '" width="' + (w + 2 * pad).toFixed(0) + '" height="' + (h + 2 * pad).toFixed(0) + '">' + (sh ? one(0.5, 1) : one(0.5, 1.3) + one(0.25, 1.3).replace('in="SourceGraphic"', 'in="s0.5"')) + '</filter>'); return ';filter:url(#' + id + ')'; };
    const place = (b) => 'translate(' + b.x.toFixed(2) + ' ' + b.y.toFixed(2) + ')' + (b.rot ? ' rotate(' + b.rot.toFixed(2) + ' ' + (b.w / 2).toFixed(2) + ' ' + (b.h / 2).toFixed(2) + ')' : '') + (b.fh || b.fv ? ' translate(' + (b.fh ? b.w.toFixed(2) : 0) + ' ' + (b.fv ? b.h.toFixed(2) : 0) + ') scale(' + (b.fh ? -1 : 1) + ' ' + (b.fv ? -1 : 1) + ')' : '');
    const outline = (pr, b) => { const prst = (kid(pr, 'prstGeom') || pr).getAttribute('prst') || 'rect', d = outlineOf(pr, b.w, b.h); if (kid(pr, 'custGeom')) return d; if (KNOWN.indexOf(prst) < 0) leave('shapes drawn as plain boxes'); return d; };
    const walk = async (tree, gf) => { let s = '';
      for (const el of tree.children) { const nm = el.localName;
        if (nm === 'sp' || nm === 'cxnSp') { const pr = kid(el, 'spPr'); let b = pr && box(pr); if (!b) b = placeOf(el, above); if (!b) { if (kid(el, 'txBody') && kid(el, 'txBody').textContent.trim()) leave('words that take their place from the master'); continue; } const style = kid(el, 'style'), d = outline(pr, b);
          let st = paint(pr, b.w, b.h, b.w * b.h); const blip = deep(pr, 'blipFill', 'blip');
          if (kid(pr, 'grpFill') && gf) { if (gf.url) { const id = PRE + 'uc' + (gid++); defs.push('<clipPath id="' + id + '"><path d="' + d + '" transform="' + place(b) + '"/></clipPath>'); s += '<image href="' + gf.url + '" x="' + gf.x.toFixed(1) + '" y="' + gf.y.toFixed(1) + '" width="' + gf.w.toFixed(1) + '" height="' + gf.h.toFixed(1) + '" preserveAspectRatio="xMidYMid slice" clip-path="url(#' + id + ')"/>'; st = 'fill:none'; } else if (gf.style) st = gf.style; }
          if (!st && !blip) { const fr = style && kid(style, 'fillRef'), c = fr && num(fr, 'idx') > 0 && nm === 'sp' ? colourOf(fr, theme) : null; st = c ? 'fill:' + cvar(c, b.w * b.h) : 'fill:none'; }
          if (/^(line|straightConnector1)$/.test((kid(pr, 'prstGeom') || pr).getAttribute('prst') || '') || nm === 'cxnSp') st = 'fill:none';
          let inner = '';
          if (blip) { const r = rels[embedOf(blip)], u = r && await picture(r.target), id = PRE + 'uc' + (gid++); if (u) { defs.push('<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>'); inner += '<image href="' + u + '" width="' + b.w.toFixed(1) + '" height="' + b.h.toFixed(1) + '" preserveAspectRatio="xMidYMid slice" clip-path="url(#' + id + ')"/>'; st = 'fill:none'; } else leave('pictures in a form a browser cannot show'); }
          if (deep(pr, 'effectLst', 'innerShdw') || kid(pr, 'scene3d') || kid(pr, 'sp3d')) leave('inner shadows and 3D');
          s += '<g transform="' + place(b) + '">' + inner + '<path d="' + d + '" style="fill-rule:evenodd;' + st + edge(kid(pr, 'ln'), style) + effect(pr, b.w, b.h) + '"/>' + (b.fh || b.fv ? '' : words(el, b.w, b.h, style, S1 ? roomOf(pr, b.w, b.h) : undefined)) + '</g>' + (b.fh || b.fv ? '<g transform="translate(' + b.x.toFixed(2) + ' ' + b.y.toFixed(2) + ')">' + words(el, b.w, b.h, style, S1 ? roomOf(pr, b.w, b.h) : undefined) + '</g>' : ''); }
        else if (nm === 'pic') { const pr = kid(el, 'spPr'), b = pr && box(pr), blip = deep(el, 'blipFill', 'blip'), r = blip && rels[embedOf(blip)], u = r && await picture(r.target); if (!b) continue;
          if (!u) { leave('pictures in a form a browser cannot show'); s += '<g transform="' + place(b) + '"><rect width="' + b.w.toFixed(1) + '" height="' + b.h.toFixed(1) + '" style="fill:#888;fill-opacity:0.25"/></g>'; continue; }
          const sr = deep(el, 'blipFill', 'srcRect'), l = num(sr, 'l') / 100000, t = num(sr, 't') / 100000, rr2 = num(sr, 'r') / 100000, bb = num(sr, 'b') / 100000, fw = b.w / Math.max(0.01, 1 - l - rr2), fh2 = b.h / Math.max(0.01, 1 - t - bb), id = PRE + 'uc' + (gid++);
          defs.push('<clipPath id="' + id + '"><path d="' + outline(pr, b) + '"/></clipPath>');
          s += '<g transform="' + place(b) + '"><g clip-path="url(#' + id + ')"><image href="' + u + '" x="' + (-l * fw).toFixed(1) + '" y="' + (-t * fh2).toFixed(1) + '" width="' + fw.toFixed(1) + '" height="' + fh2.toFixed(1) + '" preserveAspectRatio="none"' + (deep(el, 'blipFill', 'blip', 'alphaModFix') ? ' opacity="' + (num(deep(el, 'blipFill', 'blip', 'alphaModFix'), 'amt', 100000) / 100000).toFixed(2) + '"' : '') + '/></g></g>'; }
        else if (nm === 'grpSp') { const b = box(kid(el, 'grpSpPr')); if (!b) { s += await walk(el, gf); continue; } const co = kid(b.el, 'chOff'), ce = kid(b.el, 'chExt'), cw = num(ce, 'cx') / EMU || b.w, chh = num(ce, 'cy') / EMU || b.h, gp = kid(el, 'grpSpPr'), gb = deep(gp, 'blipFill', 'blip'), gr = gb && rels[embedOf(gb)], gu = gr && await picture(gr.target), gst = gu ? '' : paint(gp, cw, chh, cw * chh);
          const mine = gu ? { url: gu, x: num(co, 'x') / EMU, y: num(co, 'y') / EMU, w: cw, h: chh } : gst && gst !== 'fill:none' ? { style: gst } : gf;
          s += '<g transform="' + place(b) + ' scale(' + (b.w / cw).toFixed(5) + ' ' + (b.h / chh).toFixed(5) + ') translate(' + (-num(co, 'x') / EMU).toFixed(2) + ' ' + (-num(co, 'y') / EMU).toFixed(2) + ')">' + await walk(el, mine) + '</g>'; }
        else if (nm === 'graphicFrame') { leave('charts, tables and ready-made diagrams'); const b = S1 && box(el); if (b) { const what = el.getElementsByTagNameNS('*', 'tbl').length ? 'Table' : el.getElementsByTagNameNS('*', 'chart').length ? 'Chart' : 'Diagram'; s += '<g transform="' + place(b) + '"><rect width="' + b.w.toFixed(1) + '" height="' + b.h.toFixed(1) + '" rx="6" style="fill:#888;fill-opacity:0.12;stroke:#888;stroke-dasharray:6 6"/><text x="' + (b.w / 2).toFixed(1) + '" y="' + (b.h / 2 + 7).toFixed(1) + '" text-anchor="middle" style="fill:#888;font-size:20px">' + what + ': in your file, not drawn here</text></g>'; } }
        else if (nm === 'AlternateContent') { const ch = kid(el, 'Fallback') || kid(el, 'Choice'); if (ch) s += await walk(ch, gf); } }
      return s; };
    let behind = ''; if (S1) { const r0 = rels, a0 = above; above = []; for (const [d0, p0] of S1.under) { rels = await relsOf(zip, p0); const t0 = deep(d0.documentElement, 'cSld', 'spTree'); const du = again && again.under[p0], t1 = du ? deep(du.documentElement, 'cSld', 'spTree') : t0; behind += await walk({ children: [...t1.children].filter((x) => !x.getElementsByTagNameNS('*', 'ph').length) }); } rels = r0; above = a0; }
    const tree = deep(doc.documentElement, 'cSld', 'spTree'), its = again && again.items[part]; let content = behind; if (tree && its) { let j = -1; for (const el of tree.children) { j++; const h = await walk({ children: [el] }), no = its[j]; content += h && no !== undefined ? '<g class="mv" data-item="' + no + '" style="--i:' + no + '">' + h + '</g>' : h; } } else if (tree) content += await walk(tree);
    if (deep(doc.documentElement, 'timing')) leave('slides with animation, shown still');
    out.push('<defs>' + defs.join('') + '</defs>' + bg + content);
  }
  return { slides: out, W, H };
}

// the file's colours, set anew from the sliders: greys stay, every colour takes its place between your two colours
function wearUpload(P) {
  if (UP.keep) return;   // a file that is kept answers to its own rule (kept.js)
  const root = $('slides'); if (!UP.colours.length) return;
  const src = UP.colours.map(lch), chrom = src.map((o, i) => (o.C >= 0.045 ? i : -1)).filter((i) => i >= 0);
  if (!state.upOwn || !chrom.length) { UP.colours.forEach((c, i) => root.style.setProperty('--u' + i, c)); return; }
  let sx = 0, sy = 0, cmax = 0, lsum = 0, wsum = 0; chrom.forEach((i) => { const o = src[i], w = Math.sqrt(UP.weight[i]) * o.C; sx += w * Math.cos(o.H * Math.PI / 180); sy += w * Math.sin(o.H * Math.PI / 180); cmax = Math.max(cmax, o.C); lsum += o.L * w; wsum += w; });
  const Hm = (Math.atan2(sy, sx) * 180 / Math.PI + 360) % 360, Lm = lsum / (wsum || 1), off = (h) => ((h - Hm + 540) % 360) - 180, ds = chrom.map((i) => off(src[i].H)), dmin = Math.min(...ds), dmax = Math.max(...ds), span = dmax - dmin;
  const A = P.A, B = lch(state.c2), dh = ((B.H - A.H + 540) % 360) - 180;
  UP.colours.forEach((c, i) => { const o = src[i]; if (o.C < 0.045) { root.style.setProperty('--u' + i, c); return; }
    const d = off(o.H), t = span > 24 ? (d - dmin) / span : 0, T = { L: A.L + (B.L - A.L) * t, C: A.C + (B.C - A.C) * t };
    root.style.setProperty('--u' + i, state.many ? hex(o.L + (A.L - Lm) * 0.4, o.C * Math.max(A.C, 0.1) / cmax, A.H + d) : hex(o.L + (T.L - Lm) * 0.5, o.C * Math.max(T.C, 0.08) / cmax, A.H + dh * t)); });
}

// the drawn slides become pages of the deck, in the place of those of the file before
function placeSlides(r) {
  document.querySelectorAll('figure[data-up]').forEach((f) => f.remove()); Object.keys(PAGE).filter((k) => /^u\d+$/.test(k)).forEach((k) => { delete PAGE[k]; delete holders[k]; });
  r.slides.forEach((svg, i) => { const k = 'u' + (i + 1); PAGE[k] = 'Your slide ' + (i + 1); const f = makeHolder(k, PAGE[k], true); f.firstChild.setAttribute('viewBox', '0 0 ' + r.W + ' ' + r.H); f.firstChild.setAttribute('font-family', 'Inter, system-ui, sans-serif'); f.firstChild.innerHTML = svg; });
  UP.n = r.slides.length;
}
async function takeUpload(file) {
  const tx = $('uptx'); if (!file) return;
  if (!/\.(pptx|potx)$/i.test(file.name)) { tx.textContent = 'That is not a PowerPoint file. Choose a .pptx file.'; return; }
  if (!window.DecompressionStream) { tx.textContent = 'This browser cannot open the file. A newer browser can.'; return; }
  tx.textContent = 'Reading ' + safe(file.name) + '…'; UP.file = file;
  if (state.upKeep) { await takeKept(file); return; }
  try {
    const r = await readPptx(file);
    placeSlides(r);
    const left = Object.keys(UP.left);
    $('updroptx').textContent = safe(file.name);
    tx.textContent = UP.n + (UP.n === 1 ? ' slide' : ' slides') + ' read, with ' + UP.colours.length + ' colours. ' + (left.length ? 'Not carried over: ' + left.join('; ') + '.' : 'Everything in it was carried over.') + ' The fonts are replaced where this device does not have them.';
    setPages(r.slides.map((_, i) => 'u' + (i + 1)).concat(deckOf().filter((k) => !/^u\d+$/.test(k))).join(','), { upOwn: 0 });
  } catch (err) { tx.textContent = 'This file could not be read.'; }
}
$('upfile').addEventListener('change', (e) => { takeUpload(e.target.files[0]); e.target.value = ''; });
['dragover', 'dragleave', 'drop'].forEach((k) => $('updrop').addEventListener(k, (e) => { e.preventDefault(); $('updrop').classList.toggle('over', k === 'dragover'); if (k === 'drop') takeUpload(e.dataTransfer.files[0]); }));
