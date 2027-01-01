// Writes every page of the built mock as template files of Madav Studio ("Bring your own template" > "A template file"),
// each thing on a page as one of the Studio's own editable kinds, and prints what could not be carried.
// The form is the Studio's published one: its docs/data-contract.md ("Templates") and docs/canvas-contract.md.
//   node checks/studio-file.cjs <the built mock> <a folder to write to> [units to the inch, 96: a slide of 10 inches] [the mock's settings to try, as JSON]
// Nothing of the Studio is needed to run it. A mock's check, not product code.
const { chromium } = require('playwright'); const fs = require('fs');

// Runs in the mock's page: one page's drawing -> the objects of a slide of one's own.
function carry(svg, U) {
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
    if (t === 'circle' || t === 'ellipse') { const cx = num(el, 'cx'), cy = num(el, 'cy'), rx = num(el, t === 'circle' ? 'r' : 'rx'), ry = num(el, t === 'circle' ? 'r' : 'ry'); return 'M' + (cx - rx) + ' ' + cy + 'a' + rx + ' ' + ry + ' 0 1 1 ' + 2 * rx + ' 0a' + rx + ' ' + ry + ' 0 1 1 ' + -2 * rx + ' 0Z'; }
    if (t === 'line') return 'M' + num(el, 'x1') + ' ' + num(el, 'y1') + 'L' + num(el, 'x2') + ' ' + num(el, 'y2');
    return 'M' + (el.getAttribute('points') || '').trim() + (t === 'polygon' ? 'Z' : ''); };
  // a paint (a colour or a gradient of the page) as the format's names, for a fill ('') or a line ('l')
  function paint(value, alpha, w, h, line) {
    const f = {}, url = /url\(["']?#([^"')]+)/.exec(value || '');
    if (!url) { const c = rgb(value); if (!c || !(c.a * alpha > 0)) return null; f.c = c.c; f.a = c.a * alpha; return f; }
    const g = document.getElementById(url[1]); if (!g || !/Gradient$/.test(g.tagName)) { note('a fill that is a ' + (g ? g.tagName : 'missing paint')); return null; }
    const stops = [...g.querySelectorAll('stop')].map((s) => { const cs = getComputedStyle(s), c = rgb(cs.stopColor), o = parseFloat(s.getAttribute('offset')) || 0; return { p: Math.round(lim(o <= 1 ? o * 100 : o, 0, 100)), c: c.c, al: c.a * parseFloat(cs.stopOpacity) * alpha }; });
    if (stops.length < 2) { if (!stops.length) return null; f.c = stops[0].c; f.a = stops[0].al; return f; }
    f.c = stops[0].c; f.a = 1; f.gs = stops.slice(0, 8).map((s) => { const o = { p: s.p, c: s.c }, a = Math.round(100 - s.al * 100); if (a >= 1) o.a = lim(a, 1, 100); return o; }); f.c2 = stops[stops.length - 1].c;
    if (g.tagName === 'radialGradient') f.grad = 'rad';
    else { const v = (k, d) => (g.hasAttribute(k) ? parseFloat(g.getAttribute(k)) : d), dx = v('x2', 1) - v('x1', 0), dy = v('y2', 0) - v('y1', 0); f.grad = 'lin'; f.ga = r2((Math.atan2(dy * h, dx * w) * 180 / Math.PI + 360) % 360); }
    return f;
  }
  const seeThrough = (f, a) => { const t = Math.round(100 - a * 100); if (t > 95) { f.fa = 95; f.op = Math.max(1, Math.round(a / 0.05 * 100)); } else if (t >= 1) f.fa = t; };
  const fill = (f, p) => { f.fill = p.c; if (p.gs) { f.fill2 = p.c2; f.grad = p.grad; f.gs = p.gs; if (p.grad === 'lin') f.ga = p.ga; } else seeThrough(f, p.a); };
  const put = (o) => { o.id = 'o' + objs.length.toString(36).padStart(7, '0'); objs.push(o); };
  // runs of points on the slide -> a free form in its box
  function free(rs, f) {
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
      if (da.length === 2 && da[1] * unit >= total * 0.98) part = Math.min(1, da[0] * unit / total); else dashed = true; }
    const cutAt = (r) => { if (part >= 1) return r; let L = 0; const P = r.closed ? r.pts.concat([r.pts[0]]) : r.pts, seg = P.map((q, i) => (i ? Math.hypot(q[0] - P[i - 1][0], q[1] - P[i - 1][1]) : 0)); seg.forEach((v) => { L += v; });
      const out = [P[0]]; let go = L * part; for (let i = 1; i < P.length && go > 0; i++) { if (seg[i] <= go) out.push(P[i]); else out.push([P[i - 1][0] + (P[i][0] - P[i - 1][0]) * go / seg[i], P[i - 1][1] + (P[i][1] - P[i - 1][1]) * go / seg[i]]); go -= seg[i]; } return { pts: out, closed: false }; };
    if (straight(M) && part >= 1) {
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
    if (wide) { const g = { ln: 'none' }; fill(g, lp); const q = thick(rs(), sw / PT); if (cs.strokeLinecap === 'round') note('a round end of a thick line, drawn square'); if (q.length) free(q, g); }
  }
  function words(el, M, op, cs) {
    const t = el.textContent.replace(/\s+/g, ' ').trim(); if (!t) return;
    if (el.querySelector('tspan[x],tspan[dy],textPath')) note('words on several lines or on a curve');
    const s = scaleOf(M), fs = parseFloat(cs.fontSize), p0 = el.getStartPositionOfChar(0), len = el.getComputedTextLength(), slack = len * 0.12 + 6, an = cs.textAnchor;
    let c = rgb(cs.fill); if (!c) { const g = paint(cs.fill, 1, 1, 1); if (!g) return; note('words filled with a gradient, carried in its first colour'); c = { c: g.c, a: 1 }; }
    const x = an === 'middle' ? p0.x - slack / 2 : an === 'end' ? p0.x - slack : p0.x, y = p0.y - fs, w = len + slack, h = fs * 1.3, mid = at(M, x + w / 2, y + h / 2), rot = (Math.atan2(M.b, M.a) * 180 / Math.PI + 360) % 360;
    const f = { font: cs.fontFamily.split(',')[0].replace(/["']/g, '').trim().slice(0, 60), pt: lim(r1(fs * s * PT), 3, 96), c: c.c, al: an === 'middle' ? 'center' : an === 'end' ? 'right' : 'left', an: 'm', fit: 'none', wrap: 'none', ins: [0, 0, 0, 0] };
    const fw = lim(Math.round(parseFloat(cs.fontWeight) / 100) * 100, 300, 700); if (fw !== 400) f.fw = fw; if (parseFloat(cs.fontWeight) < 300) note('words lighter than the lightest weight (300)');
    if (cs.fontStyle === 'italic') f.i = 1; const ls = parseFloat(cs.letterSpacing); if (ls) f.ls = lim(r1(ls * s * PT), -5, 20);
    const a = Math.round(c.a * parseFloat(cs.fillOpacity) * op * 100); if (a < 100) f.op = Math.max(1, a);
    const o = { k: 'text', x: r2((mid[0] - w * s / 2) / U), y: r2((mid[1] - h * s / 2) / U), w: r2(w * s / U), h: r2(h * s / U), f, paras: [{ t: t.slice(0, 2000) }] }; if (rot > 0.05 && rot < 359.95) o.rot = r1(rot); put(o);
  }
  function walk(el, M0, op0, inUse) {
    const t = el.tagName; if (el === probe || /^(defs|title|desc|style|script|metadata|linearGradient|radialGradient|pattern|filter|clipPath|mask|animate.*|set)$/.test(t)) return;
    const cs = getComputedStyle(el); if (!inUse && (cs.display === 'none' || cs.visibility === 'hidden')) return;
    const op = op0 * (parseFloat(cs.opacity) || (cs.opacity === '0' ? 0 : 1)), M = M0.multiply(local(el)); if (!(op > 0)) return;
    if (el.getAttribute('filter')) note('an effect (' + el.getAttribute('filter').replace(/[^a-z]/gi, '').replace(/^url/, '') + ')'); if (el.getAttribute('clip-path')) note('a cut to a form'); if (el.getAttribute('mask')) note('a mask');
    if (t === 'g' || t === 'svg' || t === 'a') [...el.children].forEach((c) => walk(c, M, op, inUse));
    else if (t === 'use') { const ref = document.getElementById((el.getAttribute('href') || el.getAttribute('xlink:href') || '').slice(1)); if (ref) walk(ref, M.translate(num(el, 'x'), num(el, 'y')), op, true); }
    else if (/^(rect|circle|ellipse|polygon|polyline|path|line)$/.test(t)) shape(el, M, op, cs);
    else if (t === 'text') words(el, M, op, cs);
    else if (t === 'image') { const src = el.getAttribute('href') || el.getAttribute('xlink:href') || ''; if (/^data:image\/(png|jpeg|webp|gif)/.test(src) && src.length <= 700000 && straight(M)) put({ k: 'pic', x: r2((M.a * num(el, 'x') + M.e) / U), y: r2((M.d * num(el, 'y') + M.f) / U), w: r2(num(el, 'width') * M.a / U), h: r2(num(el, 'height') * M.d / U), src, fit: 'fill' }); else note('a picture that is no small PNG, JPEG, WebP or GIF'); }
    else note('a <' + t + '>');
  }
  [...svg.children].forEach((c) => walk(c, new DOMMatrix(), 1, false)); probe.remove();
  return { objs, left };
}

(async () => {
  const [mock, out, unit, state] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await p.goto('file://' + mock); await p.waitForTimeout(900);
  const keys = await p.evaluate((st) => { setPages(PAGES.map((x) => x[0]).join(','), st); return PAGES.map((x) => x[0]); }, state ? JSON.parse(state) : null);
  await p.waitForTimeout(2500);
  const pages = await p.evaluate(([fn, U]) => { const carry = new Function('return ' + fn)();
    return [...document.querySelectorAll('figure.slide:not([hidden])')].map((f) => { const svg = f.querySelector('svg[role="img"]'); return Object.assign({ key: f.dataset.k, name: svg.getAttribute('aria-label') || f.dataset.k }, carry(svg, U)); }); }, [carry.toString(), +unit || 96]);
  const kinds = {}, slide = (g) => ({ title: g.name, lead: '', say: '', parts: [], canvas: { objs: g.objs.slice(0, 80), own: { title: { hide: 1 }, subtitle: { hide: 1 } } } });
  console.log('pages asked ' + keys.length + ', drawn ' + pages.length);
  pages.forEach((g) => { const n = {}; g.objs.forEach((o) => { const k = o.k === 'shape' ? (o.p === 'free' ? 'free form' : o.p === 'line' ? 'line' : 'shape') : o.k; n[k] = (n[k] || 0) + 1; kinds[k] = (kinds[k] || 0) + 1; });
    console.log((g.objs.length > 80 ? 'OVER 80  ' : '         ') + g.key.padEnd(10) + String(g.objs.length).padStart(4) + '  ' + JSON.stringify(n) + (Object.keys(g.left).length ? '  NOT CARRIED ' + JSON.stringify(g.left) : '')); });
  console.log('all kinds ' + JSON.stringify(kinds));
  for (let i = 0, part = 1; i < pages.length; i += 30, part++) { const id = 'engine-mock-' + part;
    fs.writeFileSync(out + '/' + id + '.json', JSON.stringify({ kind: 'portal.template', v: 1, id, name: 'Engine mock ' + part, for: 'deck', about: 'Pages of the template engine\'s mock, each thing an object of its own.', group: '', look: {}, design: 1, slides: pages.slice(i, i + 30).map(slide) }));
    console.log('written ' + out + '/' + id + '.json, ' + pages.slice(i, i + 30).length + ' slides'); }
  fs.writeFileSync(out + '/pages.json', JSON.stringify(pages.map((g) => ({ key: g.key, name: g.name, n: g.objs.length, left: g.left }))));
  for (const k of keys) { const f = p.locator('figure.slide[data-k="' + k + '"] svg[role="img"]'); if (await f.count()) await f.screenshot({ path: out + '/mock-' + k + '.png' }); }
  await b.close();
})();
