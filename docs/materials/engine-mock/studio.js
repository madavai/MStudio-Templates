// One page's drawing -> the objects of a slide of one's own in Madav Studio, each thing one of the Studio's editable kinds.
// The form is the Studio's published one: its docs/data-contract.md ("Templates") and docs/canvas-contract.md.
// `ground` counts the things the page's ground pattern draws: they stand first.
// `most` is the largest size of words in points: 96 in the Studio's own form, more in a presentation file.
function carry(svg, U, most) {
  const PT = 72 / U, objs = [], left = {}, note = (k) => { left[k] = (left[k] || 0) + 1; };
  const r2 = (v) => Math.round(v * 100) / 100, r1 = (v) => Math.round(v * 10) / 10, lim = (v, a, b) => Math.min(b, Math.max(a, v));
  const rgb = (s) => { const m = (s || '').match(/[\d.]+/g); if (!m || m.length < 3) return null; return { c: '#' + m.slice(0, 3).map((v) => Math.round(+v).toString(16).padStart(2, '0')).join('').toUpperCase(), a: m.length > 3 ? +m[3] : 1 }; };
  const local = (el) => { const t = el.transform && el.transform.baseVal.consolidate(); return t ? new DOMMatrix([t.matrix.a, t.matrix.b, t.matrix.c, t.matrix.d, t.matrix.e, t.matrix.f]) : new DOMMatrix(); };
  const at = (M, x, y) => [M.a * x + M.c * y + M.e, M.b * x + M.d * y + M.f];
  const straight = (M) => Math.abs(M.b) < 1e-6 && Math.abs(M.c) < 1e-6 && M.a > 0 && M.d > 0, scaleOf = (M) => Math.sqrt(Math.abs(M.a * M.d - M.b * M.c));
  const num = (el, k) => parseFloat(el.getAttribute(k)) || 0;
  const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path'); svg.appendChild(probe);
  // a curve as short straight sides, two units of the slide long at most
  const curve = (from, cmd, s) => { probe.setAttribute('d', 'M' + from[0] + ' ' + from[1] + cmd); const L = probe.getTotalLength(), n = lim(Math.ceil(L * s / 2), 6, 60), out = []; for (let i = 1; i <= n; i++) { const p = probe.getPointAtLength(L * i / n); out.push([p.x, p.y]); } return out; };
  // a path's runs: [{ pts, closed }]
  function runs(d, s) {
    const out = []; let run = null, cur = [0, 0], start = [0, 0], ctl = null, last = '';
    const toks = d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/g) || []; let i = 0, cmd = '';
    const n = () => parseFloat(toks[i++]), open = () => { if (!run) { run = { pts: [cur.slice()], closed: false }; out.push(run); } };
    while (i < toks.length) {
      if (/[a-zA-Z]/.test(toks[i])) cmd = toks[i++]; else if (cmd === 'M') cmd = 'L'; else if (cmd === 'm') cmd = 'l';
      const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase(), ox = rel ? cur[0] : 0, oy = rel ? cur[1] : 0;
      if (C === 'Z') { if (run) run.closed = true; cur = start.slice(); run = null; }
      else if (C === 'M') { cur = [ox + n(), oy + n()]; start = cur.slice(); run = { pts: [cur.slice()], closed: false }; out.push(run); }
      else if (C === 'L') { open(); cur = [ox + n(), oy + n()]; run.pts.push(cur.slice()); }
      else if (C === 'H') { open(); cur = [ox + n(), cur[1]]; run.pts.push(cur.slice()); }
      else if (C === 'V') { open(); cur = [cur[0], oy + n()]; run.pts.push(cur.slice()); }
      else {
        open(); let a;
        if (C === 'C') a = [ox + n(), oy + n(), ox + n(), oy + n(), ox + n(), oy + n()];
        else if (C === 'S') { const c1 = ctl && /[CS]/.test(last) ? [2 * cur[0] - ctl[0], 2 * cur[1] - ctl[1]] : cur; a = [c1[0], c1[1], ox + n(), oy + n(), ox + n(), oy + n()]; }
        else if (C === 'Q') a = [ox + n(), oy + n(), ox + n(), oy + n()];
        else if (C === 'T') { const c1 = ctl && /[QT]/.test(last) ? [2 * cur[0] - ctl[0], 2 * cur[1] - ctl[1]] : cur; a = [c1[0], c1[1], ox + n(), oy + n()]; }
        else if (C === 'A') a = [n(), n(), n(), n(), n(), ox + n(), oy + n()];
        else { note('a path the check cannot read'); return out; }
        const abs = C === 'S' ? 'C' : C === 'T' ? 'Q' : C; curve(cur, abs + a.join(' '), s).forEach((p) => run.pts.push(p));
        ctl = abs === 'A' ? null : [a[a.length - 4], a[a.length - 3]]; cur = [a[a.length - 2], a[a.length - 1]];
      }
      last = C;
    }
    return out.filter((r) => r.pts.length > 1);
  }
  const dOf = (el) => { const t = el.tagName;
    if (t === 'path') return el.getAttribute('d') || '';
    if (t === 'rect') { const x = num(el, 'x'), y = num(el, 'y'), w = num(el, 'width'), h = num(el, 'height'); return 'M' + x + ' ' + y + 'h' + w + 'v' + h + 'h' + -w + 'Z'; }
    if (t === 'circle' || t === 'ellipse') { const cx = num(el, 'cx'), cy = num(el, 'cy'), rx = num(el, t === 'circle' ? 'r' : 'rx'), ry = num(el, t === 'circle' ? 'r' : 'ry'); return 'M' + (cx + rx) + ' ' + cy + 'a' + rx + ' ' + ry + ' 0 1 1 ' + -2 * rx + ' 0a' + rx + ' ' + ry + ' 0 1 1 ' + 2 * rx + ' 0Z'; }   // from its right point, clockwise, as the page draws it
    if (t === 'line') return 'M' + num(el, 'x1') + ' ' + num(el, 'y1') + 'L' + num(el, 'x2') + ' ' + num(el, 'y2');
    return 'M' + (el.getAttribute('points') || '').trim() + (t === 'polygon' ? 'Z' : ''); };
  // a paint (a colour or a gradient of the page) as the format's names, for a fill ('') or a line ('l')
  function paint(value, alpha, w, h, line) {
    const f = {}, url = /url\(["']?#([^"')]+)/.exec(value || '');
    if (!url) { const c = rgb(value); if (!c || !(c.a * alpha > 0)) return null; f.c = c.c; f.a = c.a * alpha; return f; }
    const g = document.getElementById(url[1]); if (g && g.tagName === 'pattern') { note('the ground of dots, left out'); return null; }   // a pattern fill has a second colour that cannot be see-through: in Madav Studio it covers the slide
    if (!g || !/Gradient$/.test(g.tagName)) { note('a fill that is a ' + (g ? g.tagName : 'missing paint')); return null; }
    const stops = [...g.querySelectorAll('stop')].map((s) => { const cs = getComputedStyle(s), c = rgb(cs.stopColor), o = parseFloat(s.getAttribute('offset')) || 0; return { p: Math.round(lim(o <= 1 ? o * 100 : o, 0, 100)), c: c.c, al: c.a * parseFloat(cs.stopOpacity) * alpha }; });
    if (stops.length < 2) { if (!stops.length) return null; f.c = stops[0].c; f.a = stops[0].al; return f; }
    f.c = stops[0].c; f.a = 1; f.gs = stops.slice(0, 8).map((s) => { const o = { p: s.p, c: s.c }, a = Math.round(100 - s.al * 100); if (a >= 1) o.a = lim(a, 1, 100); return o; }); f.c2 = stops[stops.length - 1].c;
    if (g.tagName === 'radialGradient') f.grad = 'rad';
    else { const v = (k, d) => (g.hasAttribute(k) ? parseFloat(g.getAttribute(k)) : d), dx = v('x2', 1) - v('x1', 0), dy = v('y2', 0) - v('y1', 0); f.grad = 'lin'; f.ga = r2((Math.atan2(dy * h, dx * w) * 180 / Math.PI + 360) % 360); }
    return f;
  }
  const seeThrough = (f, a) => { const t = Math.round(100 - a * 100); if (t > 95) { f.fa = 95; f.op = Math.max(1, Math.round(a / 0.05 * 100)); } else if (t >= 1) f.fa = t; };
  const fill = (f, p) => { f.fill = p.c; if (p.gs) { f.fill2 = p.c2; f.grad = p.grad; f.gs = p.gs; if (p.grad === 'lin') f.ga = p.ga; } else seeThrough(f, p.a); };
  let now = null, ground = 0, inGround = false, held = null; const put = (o) => { if (inGround) ground++; if (glow > 0 && o.k === 'shape' && o.f) { const c = o.f.fill && o.f.fill !== 'none' ? o.f.fill : o.f.ln; if (c && c !== 'none') o.f.fx = [{ t: 'glow', b: r1(12 * PT), a: 60, c }]; } if (item >= 0) o.item = item; if (go) o.go = go; if (!inGround && now) Object.defineProperty(o, 'el', { value: now }); objs.push(o); };   // `el`: the thing of the drawing it was made of, for the way back (both.js)
  // runs of points on the slide -> a free form in its box
  // the lines a ground pattern draws in one look are one thing: a slide of Madav Studio takes 80
  function free(rs, f) {
    if (held) { const key = JSON.stringify(f); (held[key] = held[key] || { f, rs: [] }).rs.push(...rs); return; }
    const all = [].concat(...rs.map((r) => r.pts)), xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
    let x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
    if (rs.length === 1 && rs[0].pts.length === 2 && !rs[0].closed) { const [a, b] = rs[0].pts, o = { k: 'shape', p: 'line', x: r2(x0 / U), y: r2(y0 / U), w: r2(w / U), h: r2(h / U), f }; if ((b[0] - a[0]) * (b[1] - a[1]) < 0) o.fv = 1; return put(o); }
    const least = 0.05 * U; if (w < least) { x0 -= (least - w) / 2; w = least; } if (h < least) { y0 -= (least - h) / 2; h = least; }
    if (all.length > 4000 || rs.length > 256) note('a form of more than 4000 points');
    rs.forEach((r) => { if (r.pts.length === 2) r.pts.splice(1, 0, [(r.pts[0][0] + r.pts[1][0]) / 2, (r.pts[0][1] + r.pts[1][1]) / 2]); });
    const o = { k: 'shape', p: 'free', x: r2(x0 / U), y: r2(y0 / U), w: r2(w / U), h: r2(h / U), f, fp: rs.map((r) => [].concat(...r.pts.map((p) => [Math.round((p[0] - x0) / w * 100000), Math.round((p[1] - y0) / h * 100000)]))) };
    if (rs.some((r) => !r.closed)) o.fq = rs.map((r) => (r.closed ? 0 : [1]));
    put(o);
  }
  // a line too thick for the format (12 points) as the form it covers
  function thick(rs, sw) {
    const out = [];
    rs.forEach((r) => { const P = r.pts.filter((p, i) => !i || Math.hypot(p[0] - r.pts[i - 1][0], p[1] - r.pts[i - 1][1]) > 1e-6); if (r.closed && P.length > 2 && Math.hypot(P[0][0] - P[P.length - 1][0], P[0][1] - P[P.length - 1][1]) < 1e-6) P.pop();
      const n = P.length, a = [], b = []; if (n < 2) return;
      for (let i = 0; i < n; i++) { const p0 = P[r.closed ? (i + n - 1) % n : Math.max(0, i - 1)], p1 = P[r.closed ? (i + 1) % n : Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * sw / 2, ny = dx / L * sw / 2; a.push([P[i][0] + nx, P[i][1] + ny]); b.push([P[i][0] - nx, P[i][1] - ny]); }
      if (r.closed) { out.push({ pts: a, closed: true }); out.push({ pts: b, closed: true }); } else out.push({ pts: a.concat(b.reverse()), closed: true }); });
    return out;
  }
  function shape(el, M, op, cs) {
    const t = el.tagName, s = scaleOf(M), fo = parseFloat(cs.fillOpacity), so = parseFloat(cs.strokeOpacity), sw = parseFloat(cs.strokeWidth) * s * PT, hasLine = cs.stroke !== 'none' && sw > 0;
    const d = dOf(el), ring = /^M\s*(-?[\d.]+)[ ,](-?[\d.]+)a([\d.]+) ([\d.]+) 0 1 1 (-?[\d.]+) 0a[\d.]+ [\d.]+ 0 1 1 -?[\d.]+ 0Z$/i.exec(t === 'path' ? d.trim() : '');
    let box = null, p = '', av = null, part = 1, dashed = false;
    if (hasLine && cs.strokeDasharray !== 'none') { const da = cs.strokeDasharray.match(/[\d.]+/g).map(Number), total = el.getTotalLength(), unit = el.hasAttribute('pathLength') ? total / num(el, 'pathLength') : 1;
      if (da.length === 2 && (da[0] + da[1]) * unit >= total * 0.98) part = Math.min(1, da[0] * unit / total); else dashed = true; }
    const cutAt = (r) => { if (part >= 1) return r; let L = 0; const P = r.closed ? r.pts.concat([r.pts[0]]) : r.pts, seg = P.map((q, i) => (i ? Math.hypot(q[0] - P[i - 1][0], q[1] - P[i - 1][1]) : 0)); seg.forEach((v) => { L += v; });
      const out = [P[0]]; let go = L * part; for (let i = 1; i < P.length && go > 0; i++) { if (seg[i] <= go) out.push(P[i]); else out.push([P[i - 1][0] + (P[i][0] - P[i - 1][0]) * go / seg[i], P[i - 1][1] + (P[i][1] - P[i - 1][1]) * go / seg[i]]); go -= seg[i]; } return { pts: out, closed: false }; };
    if (straight(M) && part >= 1 && !(held && cs.fill === 'none')) {
      if (t === 'rect') { const w = num(el, 'width'), h = num(el, 'height'), rx = Math.min(num(el, 'rx') || num(el, 'ry'), w / 2, h / 2); box = [num(el, 'x'), num(el, 'y'), w, h]; p = rx > 0.2 ? 'roundRect' : 'rect'; if (rx > 0.2) av = { adj: Math.round(rx / Math.min(w, h) * 100000) }; }
      else if (t === 'circle' || t === 'ellipse') { const rx = num(el, t === 'circle' ? 'r' : 'rx'), ry = num(el, t === 'circle' ? 'r' : 'ry'); box = [num(el, 'cx') - rx, num(el, 'cy') - ry, 2 * rx, 2 * ry]; p = 'ellipse'; }
      else if (ring) { box = [+ring[1], +ring[2] - +ring[4], 2 * +ring[3], 2 * +ring[4]]; p = 'ellipse'; }
    }
    const rs = () => runs(d, s).map(cutAt).filter((r) => r.pts.length > 1).map((r) => ({ pts: r.pts.map((q) => at(M, q[0], q[1])), closed: r.closed }));
    const bw = box ? box[2] * M.a : 0, bh = box ? box[3] * M.d : 0;
    let all = null; const size = () => { if (box) return [bw, bh]; all = all || rs(); const q = [].concat(...all.map((r) => r.pts)), xs = q.map((v) => v[0]), ys = q.map((v) => v[1]); return [Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)]; };
    const [w, h] = size(), fp = cs.fill === 'none' ? null : paint(cs.fill, fo * op, w, h), lp = hasLine ? paint(cs.stroke, so * op, w, h) : null;
    if (!fp && !lp) return;
    const wide = lp && sw > 12, f = { ln: 'none' };
    if (fp) fill(f, fp); else f.fill = 'none';
    if (lp && !wide) { f.ln = lp.c; f.lw = lim(r2(sw), 0.25, 12); const lt = Math.round(100 - (lp.gs ? 1 : lp.a) * 100); if (lt >= 1) { if (fp) f.lt = lim(lt, 1, 95); else f.op = Math.max(1, 100 - lt); } if (lp.gs && lp.gs.length >= 2) { f.lgs = lp.gs; if (lp.grad === 'lin') f.lga = lp.ga; } if (cs.strokeLinecap === 'round') f.cap = 'rnd'; if (dashed) f.ld = 'dash'; }
    if (fp || (lp && !wide)) {
      if (box) { const o = { k: 'shape', p, x: r2((M.a * box[0] + M.e) / U), y: r2((M.d * box[1] + M.f) / U), w: r2(bw / U), h: r2(bh / U), f }; if (av) o.av = av; put(o); }
      else { all = all || rs(); let q = all; if (fp) q = q.map((r) => ({ pts: r.pts, closed: true })); if (q.length) free(q, f); }
    }
    if (wide) { const g = { ln: 'none' }; fill(g, lp); const q = thick(rs(), sw / PT); if (cs.strokeLinecap === 'round') note('a round end of a thick line, drawn square'); if (dashed) note('a thick dashed line, drawn whole'); if (q.length) free(q, g); }
  }
  function words(el, M, op, cs) {
    const t = el.textContent.replace(/\s+/g, ' ').trim(); if (!t) return;
    if (el.querySelector('tspan[x],tspan[dy],textPath')) note('words on several lines or on a curve');
    const s = scaleOf(M), fs = parseFloat(cs.fontSize), p0 = el.getStartPositionOfChar(0), len = el.getComputedTextLength(), slack = len * (parseFloat(cs.letterSpacing) ? 0.5 : 0.12) + 6, an = cs.textAnchor;   // room for another font, more where the letters stand apart
    let c = rgb(cs.fill); if (!c) { const g = paint(cs.fill, 1, 1, 1); if (!g) return; note('words filled with a gradient, carried in its first colour'); c = { c: g.c, a: 1 }; }
    const x = an === 'middle' ? p0.x - slack / 2 : an === 'end' ? p0.x - slack : p0.x, y = p0.y - fs, w = len + slack, h = fs * 1.3, mid = at(M, x + w / 2, y + h / 2), rot = (Math.atan2(M.b, M.a) * 180 / Math.PI + 360) % 360;
    const f = { font: cs.fontFamily.split(',')[0].replace(/["']/g, '').trim().slice(0, 60), pt: lim(r1(fs * s * PT), 3, most || 96), c: c.c, al: an === 'middle' ? 'center' : an === 'end' ? 'right' : 'left', an: 'm', fit: 'none', wrap: 'none', ins: [0, 0, 0, 0] };
    const fw = lim(Math.round(parseFloat(cs.fontWeight) / 100) * 100, 300, 700); if (fw !== 400) f.fw = fw; if (parseFloat(cs.fontWeight) < 300) note('words lighter than the lightest weight (300)');
    if (cs.fontStyle === 'italic') f.i = 1; const ls = parseFloat(cs.letterSpacing); if (ls) f.ls = lim(r1(ls * s * PT), -5, 20);
    const a = Math.round(c.a * parseFloat(cs.fillOpacity) * op * 100); if (a < 100) f.op = Math.max(1, a);
    const o = { k: 'text', x: r2((mid[0] - w * s / 2) / U), y: r2((mid[1] - h * s / 2) / U), w: r2(w * s / U), h: r2(h * s / U), f, paras: [{ t: t.slice(0, 2000) }] }; if (rot > 0.05 && rot < 359.95) o.rot = r1(rot); put(o);
  }
  let glow = 0;
  // a picture's own size, read from its first bytes: [w, h], or null
  const sizeOf = (src) => { try { const m = /^data:image\/(png|jpeg|gif);base64,(.*)$/.exec(src); if (!m) return null; const b = atob(m[2].slice(0, 400000)), at8 = (i) => b.charCodeAt(i);
    if (m[1] === 'png') return [at8(16) * 16777216 + at8(17) * 65536 + at8(18) * 256 + at8(19), at8(20) * 16777216 + at8(21) * 65536 + at8(22) * 256 + at8(23)];
    if (m[1] === 'gif') return [at8(6) + at8(7) * 256, at8(8) + at8(9) * 256];
    for (let i = 2; i + 9 < b.length;) { if (at8(i) !== 255) return null; const k = at8(i + 1); if (k >= 192 && k <= 207 && k !== 196 && k !== 200 && k !== 204) return [at8(i + 7) * 256 + at8(i + 8), at8(i + 5) * 256 + at8(i + 6)]; i += 2 + at8(i + 2) * 256 + at8(i + 3); }
    return null; } catch (e) { return null; } };
  // which item of a page that builds up a thing belongs to, and the page a press on it leads to
  const items = itemsOn(svg); let item = -1, go = '';
  function walk(el, M0, op0, inUse) { const item0 = item, go0 = go, i = items.indexOf(el); if (i >= 0) item = i; if (el.getAttribute('data-go')) go = el.getAttribute('data-go'); walk1(el, M0, op0, inUse); item = item0; go = go0; }
  function walk1(el, M0, op0, inUse) {
    const t = el.tagName; if (el === probe || /^(defs|title|desc|style|script|metadata|linearGradient|radialGradient|pattern|filter|clipPath|mask|animate.*|set)$/.test(t)) return;
    const cs = getComputedStyle(el); if (!inUse && (cs.display === 'none' || cs.visibility === 'hidden')) return;
    const op = op0 * (parseFloat(cs.opacity) || (cs.opacity === '0' ? 0 : 1)), M = M0.multiply(local(el)); if (!(op > 0)) return;
    const fx = (el.getAttribute('filter') || '').replace(/[^a-z]/gi, '').replace(/^url/, ''), lit = fx === 'glow'; if (fx && !lit) note('an effect (' + fx + ')'); if (lit) glow++; if (el.getAttribute('clip-path')) note('a cut to a form'); if (el.getAttribute('mask')) note('a mask');
    if (t === 'g' || t === 'svg' || t === 'a') [...el.children].forEach((c) => walk(c, M, op, inUse));
    else if (t === 'use') { const ref = document.getElementById((el.getAttribute('href') || el.getAttribute('xlink:href') || '').slice(1)); if (ref) { const g = ref.id === 'ground' && !inGround; if (g) { inGround = true; held = {}; } walk(ref, M.translate(num(el, 'x'), num(el, 'y')), op, true); if (g) { const all = held; held = null; Object.keys(all).forEach((key) => free(all[key].rs, all[key].f)); inGround = false; } } }
    else if (now = el, /^(rect|circle|ellipse|polygon|polyline|path|line)$/.test(t)) shape(el, M, op, cs);
    else if (t === 'text') words(el, M, op, cs);
    else if (t === 'image') { const src = el.getAttribute('href') || el.getAttribute('xlink:href') || '', how = el.getAttribute('preserveAspectRatio') || 'xMidYMid meet', d = sizeOf(src);
      let x = num(el, 'x'), y = num(el, 'y'), w = num(el, 'width'), h = num(el, 'height');
      if (!/^data:image\/(png|jpeg|webp|gif)/.test(src) || src.length > 700000 || !straight(M)) note('a picture that is no small PNG, JPEG, WebP or GIF');
      else if (how !== 'none' && (!d || /slice/.test(how))) note('a picture cut to a form');
      else { if (how !== 'none') { const k = Math.min(w / d[0], h / d[1]), nw = d[0] * k, nh = d[1] * k; x += (/xMin/.test(how) ? 0 : /xMax/.test(how) ? 1 : 0.5) * (w - nw); y += (/YMin/.test(how) ? 0 : /YMax/.test(how) ? 1 : 0.5) * (h - nh); w = nw; h = nh; }
        put({ k: 'pic', x: r2((M.a * x + M.e) / U), y: r2((M.d * y + M.f) / U), w: r2(w * M.a / U), h: r2(h * M.d / U), src, fit: 'fill' }); } }
    else note('a <' + t + '>');
    if (lit) glow--;
  }
  [...svg.children].forEach((c) => walk(c, new DOMMatrix(), 1, false)); probe.remove();
  return { objs, left, ground };
}

// The pages asked for, as template files of Madav Studio: 30 slides a file, 80 things a slide.
function studioFiles(ks) {
  const pages = ks.filter((k) => holders[k] && holders[k].firstChild).map((k) => { const svg = holders[k].firstChild, g = carry(svg, 96); g.key = k; g.name = svg.getAttribute('aria-label') || PAGE[k] || k; g.n = g.objs.length;
    if (g.objs.length > 80 && g.ground) { g.objs = g.objs.filter((o, i) => i === 0 || i > g.ground); g.left['the ground pattern, left out to stay within 80 things'] = 1; }
    if (g.objs.length > 80) { g.left['things past the 80 a slide takes'] = g.objs.length - 80; g.objs = g.objs.slice(0, 80); }
    g.objs.forEach((o, i) => { delete o.item; delete o.go; if (o.k === 'text' && /[\[\]]/.test(o.paras[0].t)) o.ph = 1;   // a text in brackets is a place to type: the Studio's own mark for a template's hint words
      o.id = 'o' + i.toString(36).padStart(7, '0'); }); return g; });
  const files = [], stamp = state.c1.slice(1) + '-' + state.c2.slice(1);
  for (let i = 0, part = 1; i < pages.length; i += 30, part++) { const id = 'engine-' + stamp.toLowerCase() + (pages.length > 30 ? '-' + part : ''), some = pages.slice(i, i + 30);
    files.push({ name: id + '.json', slides: some.length, text: JSON.stringify({ kind: 'portal.template', v: 1, id, name: 'Template engine' + (pages.length > 30 ? ' ' + part : ''), for: 'deck', about: some.length + ' pages of the template engine, each thing an object of its own.', group: '', look: {}, design: 1,
      slides: some.map((g) => ({ title: g.name, lead: '', say: '', parts: [], canvas: { objs: g.objs, own: { title: { hide: 1 }, subtitle: { hide: 1 } } } })) }) }); }
  return { pages: pages.map((g) => ({ key: g.key, name: g.name, n: g.n, kept: g.objs.length, left: g.left, kinds: g.objs.reduce((a, o) => { const k = o.k === 'shape' ? (o.p === 'free' ? 'free form' : o.p === 'line' ? 'line' : 'shape') : o.k; a[k] = (a[k] || 0) + 1; return a; }, {}) })), files };
}

// The same objects as the shapes of a slide in a presentation file: every thing a shape or a text of its own.
// The objects stand in inches; pictures are handed back in `media` for the slide's own parts.
// `says`: the words for the picture, on its first thing. `to(page)`: the relation of the slide a thing leads to.
function shapesXml(objs, media, says, to) {
  const E = 914400, emu = (v) => Math.round(v * E), xe = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const FACE = { 'Madav Text': 'Inter', 'Madav Display': 'Fraunces' };
  const clr = (c, al) => '<a:srgbClr val="' + c.slice(1) + '">' + (al < 1 ? '<a:alpha val="' + Math.round(Math.max(0, al) * 100000) + '"/>' : '') + '</a:srgbClr>';
  const stops = (gs, k) => '<a:gsLst>' + gs.map((g) => '<a:gs pos="' + g.p * 1000 + '">' + clr(g.c, (1 - (g.a || 0) / 100) * k) + '</a:gs>').join('') + '</a:gsLst>';
  const named = (o, i, kind) => { const r = o.go && to ? to(o.go) : ''; return '<p:cNvPr id="' + (i + 2) + '" name="' + kind + ' ' + (i + 2) + '"' + (!i && says ? ' descr="' + xe(says) + '"' : '') + (r ? '><a:hlinkClick r:id="' + r + '" action="ppaction://hlinksldjump"/></p:cNvPr>' : '/>'); };
  return objs.map((o, i) => { const f = o.f || {}, k = (f.op == null ? 100 : f.op) / 100;
    const xfrm = '<a:xfrm' + (o.rot ? ' rot="' + Math.round(o.rot * 60000) + '"' : '') + (o.fv ? ' flipV="1"' : '') + '><a:off x="' + emu(o.x) + '" y="' + emu(o.y) + '"/><a:ext cx="' + emu(o.w) + '" cy="' + emu(o.h) + '"/></a:xfrm>';
    if (o.k === 'pic') { const m = /^data:image\/(png|jpeg|webp|gif);base64,(.*)$/.exec(o.src); if (!m) return ''; media.push({ ext: m[1] === 'jpeg' ? 'jpg' : m[1], b64: m[2] });
      return '<p:pic><p:nvPicPr>' + named(o, i, 'Picture') + '<p:cNvPicPr/><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="rIdM' + media.length + '"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>' + xfrm + '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>'; }
    if (o.k === 'text') { const t = o.paras.map((p) => p.t).join(' '), al = f.al === 'center' ? 'ctr' : f.al === 'right' ? 'r' : 'l';
      return '<p:sp><p:nvSpPr>' + named(o, i, 'Text') + '<p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr>' + xfrm + '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/></p:spPr>'
        + '<p:txBody><a:bodyPr wrap="none" lIns="0" tIns="0" rIns="0" bIns="0" anchor="ctr"><a:noAutofit/></a:bodyPr><a:lstStyle/><a:p><a:pPr algn="' + al + '"/><a:r><a:rPr lang="en-US" sz="' + Math.round(f.pt * 100) + '"' + (f.fw >= 600 ? ' b="1"' : '') + (f.i ? ' i="1"' : '') + (f.ls ? ' spc="' + Math.round(f.ls * 100) + '"' : '') + ' dirty="0">'
        + '<a:solidFill>' + clr(f.c, k) + '</a:solidFill><a:latin typeface="' + xe(FACE[f.font] || f.font) + '"/></a:rPr><a:t>' + xe(t) + '</a:t></a:r></a:p></p:txBody></p:sp>'; }
    let geom;
    if (o.p === 'free') { const path = (run, open) => '<a:path w="100000" h="100000"' + (open ? ' fill="none"' : '') + '>' + run + '</a:path>', pts = (r, open) => { let d = ''; for (let j = 0; j < r.length; j += 2) d += (j ? '<a:lnTo>' : '<a:moveTo>') + '<a:pt x="' + r[j] + '" y="' + r[j + 1] + '"/>' + (j ? '</a:lnTo>' : '</a:moveTo>'); return d + (open ? '' : '<a:close/>'); };
      const shut = o.fp.filter((r, j) => !(o.fq && o.fq[j])), open = o.fp.filter((r, j) => o.fq && o.fq[j]);
      geom = '<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/><a:rect l="0" t="0" r="r" b="b"/><a:pathLst>' + (shut.length ? path(shut.map((r) => pts(r, false)).join(''), false) : '') + open.map((r) => path(pts(r, true), true)).join('') + '</a:pathLst></a:custGeom>'; }
    else geom = '<a:prstGeom prst="' + o.p + '"><a:avLst>' + (o.av ? '<a:gd name="adj" fmla="val ' + Math.min(50000, o.av.adj) + '"/>' : '') + '</a:avLst></a:prstGeom>';
    const fa = (1 - (f.fa || 0) / 100) * k;
    const fill = !f.fill || f.fill === 'none' ? '<a:noFill/>' : f.gs ? '<a:gradFill rotWithShape="1">' + stops(f.gs, k) + (f.grad === 'rad' ? '<a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>' : '<a:lin ang="' + Math.round((f.ga == null ? 90 : f.ga) * 60000) + '" scaled="0"/>') + '</a:gradFill>'
      : '<a:solidFill>' + clr(f.fill, fa) + '</a:solidFill>';
    const ln = !f.ln || f.ln === 'none' ? '<a:ln><a:noFill/></a:ln>' : '<a:ln w="' + Math.round(f.lw * 12700) + '"' + (f.cap === 'rnd' ? ' cap="rnd"' : '') + '>' + (f.lgs ? '<a:gradFill>' + stops(f.lgs, k) + '<a:lin ang="' + Math.round((f.lga || 0) * 60000) + '" scaled="0"/></a:gradFill>' : '<a:solidFill>' + clr(f.ln, (1 - (f.lt || 0) / 100) * k) + '</a:solidFill>') + (f.ld ? '<a:prstDash val="dash"/>' : '') + '</a:ln>';
    const fx = f.fx && f.fx[0] && f.fx[0].t === 'glow' ? '<a:effectLst><a:glow rad="' + Math.round(f.fx[0].b * 12700) + '">' + clr(f.fx[0].c, f.fx[0].a / 100 * k) + '</a:glow></a:effectLst>' : '';
    return '<p:sp><p:nvSpPr>' + named(o, i, 'Shape') + '<p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr>' + xfrm + geom + fill + ln + fx + '</p:spPr></p:sp>'; }).join('');
}
// The items of a page, one on each press: the format's own "Appear", started by a click; the things of one item come together.
function buildXml(objs) {
  const sets = []; objs.forEach((o, i) => { if (o.item === undefined) return; (sets[o.item] = sets[o.item] || []).push([i + 2, o.k]); }); const all = sets.filter(Boolean); if (all.length < 2) return '';
  let id = 2; const n = () => ++id, now = '<p:stCondLst><p:cond delay="0"/></p:stCondLst>';
  const one = ([sp, k], j) => '<p:par><p:cTn id="' + n() + '" presetID="1" presetClass="entr" presetSubtype="0" fill="hold"' + (k === 'pic' ? '' : ' grpId="0"') + ' nodeType="' + (j ? 'withEffect' : 'clickEffect') + '">' + now + '<p:childTnLst><p:set><p:cBhvr><p:cTn id="' + n() + '" dur="1" fill="hold">' + now + '</p:cTn><p:tgtEl><p:spTgt spid="' + sp + '"/></p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set></p:childTnLst></p:cTn></p:par>';
  const clicks = all.map((l) => '<p:par><p:cTn id="' + n() + '" fill="hold"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst><p:childTnLst><p:par><p:cTn id="' + n() + '" fill="hold">' + now + '<p:childTnLst>' + l.map(one).join('') + '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>').join('');
  const turn = (k, e) => '<p:' + k + 'CondLst><p:cond evt="' + e + '" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:' + k + 'CondLst>';
  return '<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst><p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>' + clicks + '</p:childTnLst></p:cTn>' + turn('prev', 'onPrev') + turn('next', 'onNext') + '</p:seq></p:childTnLst></p:cTn></p:par></p:tnLst><p:bldLst>'
    + [].concat(...all).filter((q) => q[1] !== 'pic').map(([sp, k]) => '<p:bldP spid="' + sp + '" grpId="0"' + (k === 'text' ? '' : ' animBg="1"') + '/>').join('') + '</p:bldLst></p:timing>';
}
// What a page holds that no shape of a presentation file can say: such a page is saved as a picture.
const asPicture = (left) => Object.keys(left).some((k) => /^a <|^a picture|cut to a form|a mask|cannot read|fill that is a|an effect/.test(k));
