// an icon for the page's own controls, in one of the three styles
const iconSvg = (k, style) => '<svg viewBox="0 0 24 24" class="at-ic" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + iconMarks(k, style, 'currentColor', 'var(--panel)') + '</svg>';
// ---- painting: the controls stay in place, only what they show changes
const holders = {}, TABS = ['start', 'design', 'pages', 'proc', 'col', 'look', 'brand', 'make', 'studio', 'coach'];
const SEGS = ['look', 'count', 'many', 'as', 'shape', 'pat', 'lp', 'lt', 'lf', 'motion', 'few', 'fmt', 'logoAt', 'font', 'weight', 'frame', 'headS', 'scope', 'lang', 'pic', 'sched', 'icon'];
const TOGS = ['kCol', 'kLook', 'kShape', 'kLay', 'showLogo', 'brandLock', 'pageNo', 'footer', 'secCol', 'where', 'cb', 'margin', 'heads', 'zoomP', 'zoomM', 'tso', 'linkAt', 'alt', 'places'];
const POINTS = { growth: 'point', finance: 'bar', table: 'bar or point' };   // the charts that take a callout
const ZOOM = { process: 'zoomP', map: 'zoomM' };
const RANGES = ['light', 'vivid', 'depth', 'patS', 'flow', 'shade', 'corner', 'pad', 'line', 'type'];
// a design: everything but the colours and the pages. One page can wear its own.
const DKEYS = ['shape', 'look', 'depth', 'pat', 'frame', 'headS', 'font', 'shade', 'corner', 'line', 'weight'], OVERK = ['shape', 'look', 'frame', 'headS', 'corner', 'line', 'type', 'weight', 'few', 'pad'];
const DESIGNS = [{ name: 'Glass panes', shape: 'ribbon', look: 'soft', depth: 60, pat: 'none', frame: 'panes', headS: 'left', font: 'modern', shade: 50, corner: 50, line: 50, weight: 0 },
  { name: 'Bold blocks', shape: 'sharp', look: 'bold', depth: 30, pat: 'none', frame: 'band', headS: 'bar', font: 'modern', shade: 15, corner: 0, line: 75, weight: 2 },
  { name: 'Neon circuit', shape: 'hex', look: 'neon', depth: 50, pat: 'circuit', frame: 'frame', headS: 'left', font: 'modern', shade: 50, corner: 50, line: 40, weight: 0 },
  { name: 'Soft paper', shape: 'round', look: 'soft', depth: 35, pat: 'waves', frame: 'clean', headS: 'centre', font: 'madav', shade: 25, corner: 85, line: 40, weight: 0 },
  { name: 'Orbit', shape: 'circle', look: 'glass', depth: 80, pat: 'map', frame: 'orbit', headS: 'left', font: 'classic', shade: 60, corner: 100, line: 50, weight: 0 },
  { name: 'Playful', shape: 'blob', look: 'soft', depth: 55, pat: 'dots', frame: 'clean', headS: 'centre', font: 'modern', shade: 80, corner: 70, line: 65, weight: 1 }];
const GALLERY = [{ name: 'Midnight frame', shape: 'round', look: 'glass', depth: 70, pat: 'aurora', frame: 'frame', headS: 'centre', font: 'classic', shade: 40, corner: 60, line: 30, weight: 0 },
  { name: 'Blueprint', shape: 'sharp', look: 'neon', depth: 40, pat: 'map', frame: 'clean', headS: 'bar', font: 'modern', shade: 50, corner: 0, line: 30, weight: 1 },
  { name: 'Candy', shape: 'circle', look: 'bold', depth: 45, pat: 'dots', frame: 'band', headS: 'left', font: 'modern', shade: 70, corner: 100, line: 80, weight: 2 },
  { name: 'Editorial', shape: 'ribbon', look: 'soft', depth: 25, pat: 'none', frame: 'orbit', headS: 'centre', font: 'madav', shade: 35, corner: 20, line: 45, weight: 0 }];
let mine = [], healthNow = [], taste = {};
const ALLD = () => DESIGNS.concat(GALLERY, mine);
const like = (k, v) => { taste[k + ':' + v] = (taste[k + ':' + v] || 0) + 1; };
const anyT = (k, list) => { const w = list.map((v) => 1 + 2 * (taste[k + ':' + v] || 0)); let r = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < list.length; i++) { r -= w[i]; if (r <= 0) return list[i]; } return list[0]; };
const topOf = (k) => { const e = Object.keys(taste).filter((x) => x.indexOf(k + ':') === 0).sort((a, b) => taste[b] - taste[a])[0]; return e ? e.split(':')[1] : ''; };
const paged = () => state.scope === 'page' && !!PAGE[state.sel];
const E = (k) => (keptOn() && KDZ.indexOf(k) >= 0 ? keptE(k) : paged() && state.over[state.sel] && k in state.over[state.sel] ? state.over[state.sel][k] : state[k]);
const press = (el, on) => { el.classList.toggle('on', !!on); el.setAttribute(el.getAttribute('role') === 'switch' ? 'aria-checked' : 'aria-pressed', String(!!on)); };
const seg = (id, v) => $(id).querySelectorAll('button').forEach((b) => press(b, b.dataset.v === String(v)));
const safe = (t) => esc(t).slice(0, 40), sizeNow = () => (keptOn() ? [960, +(960 * KF.H / KF.W).toFixed(2)] : FMT[state.fmt]);   // beside a kept file a page takes the form of its slides
const deckOf = () => state.pages.split(',').filter((k) => PAGE[k]);
// the deck as it is shown and saved: his pages, and after each the pages the engine adds to it (a zoom, a list that goes on)
let allPages = []; const deckAll = () => allPages.slice();
let shownPages = null, baseDeck = '', lastHealth = '', needText = '';

function makeHolder(k, name, up) {
  const added = baseOf(k) !== k, zoomed = ZOOM[baseOf(k)];
  const f = document.createElement('figure'); f.className = 'at-box at-card slide'; f.dataset.k = k; if (up) f.dataset.up = '1';
  if (added) { f.innerHTML = '<svg viewBox="0 0 960 540" role="img" aria-label="' + name + '"></svg><div class="at-card-head"><h3>' + name + '</h3><span class="at-quiet at-card-says"></span><div class="at-card-tail">' + (zoomed ? '<button type="button" class="icon-btn" data-zoom="' + zoomed + '" title="Take the zoom pages out" aria-label="Take the zoom pages out">' + IC.X + '</button>' : '') + '</div></div>'; underPage(f, k); $('slides').appendChild(f); holders[k] = f; return f; }
  f.innerHTML = '<svg viewBox="0 0 960 540" role="img" aria-label="' + name + '"></svg><div class="at-card-head"><h3>' + name + '</h3><span class="at-quiet at-card-says"></span><div class="at-card-tail">'
    + (ZOOM[k] ? '<button type="button" class="icon-btn" data-zoom="' + ZOOM[k] + '" title="Zoom: a page for each part" aria-label="Zoom: a page for each part of ' + name + '">' + IC.Maximize2 + '</button>' : '')
    + (LAYS[k] ? '<button type="button" class="icon-btn" data-lay="' + LAYS[k] + '" title="Another layout" aria-label="Another layout of ' + name + '">' + IC.RotateCw + '</button>' : '')
    + '<button type="button" class="icon-btn" data-build="' + k + '" title="Build up: item by item" aria-label="Build up ' + name + ', item by item" hidden>' + IC.ListTree + '</button>'
    + '<button type="button" class="icon-btn" data-sel="' + k + '" title="Change this page only" aria-label="Change ' + name + ' only">' + IC.Pencil + '</button><button type="button" class="icon-btn" data-rm="' + k + '" title="Take out of the deck" aria-label="Take ' + name + ' out of the deck">' + IC.X + '</button></div></div>'
    + (POINTS[k] ? '<p class="at-quiet" data-callhint="' + k + '">Press a ' + POINTS[k] + ' to point at it.</p><div class="line" data-callrow="' + k + '" hidden><input class="at-box at-input grow" type="text" data-callt="' + k + '" placeholder="So what?" aria-label="What the callout says" autocomplete="off"><button type="button" class="icon-btn" data-calloff="' + k + '" title="Take the callout away" aria-label="Take the callout away">' + IC.X + '</button></div>' : '');
  if (isAppr(k)) f.insertAdjacentHTML('beforeend', '<p class="at-quiet" data-appr="' + k + '" role="status" hidden></p>');
  underPage(f, k); $('slides').appendChild(f); holders[k] = f; return f;
}
// under a page: its play control where it builds up, a few true words, and the sentence that says what it shows
function underPage(f, k) { f.insertAdjacentHTML('beforeend', '<div class="line" data-bar="' + k + '" hidden><button type="button" class="icon-btn" data-bback="' + k + '" title="One back" aria-label="One item back">' + IC.ArrowLeft + '</button><button type="button" class="at-press at-btn" data-bnext="' + k + '"></button><span class="at-quiet" role="status"></span></div>' + (k === 'menu' || k === 'scan' ? '<p class="at-quiet" data-hint="' + k + '"></p>' : '') + '<p class="at-quiet" data-alt="' + k + '" hidden></p>'); }
function build() { PAGES.forEach(([k, name]) => makeHolder(k, name)); }
const chipList = (list, grad) => list.map((x, i) => '<span class="at-chip">' + (grad ? '<i class="dab" style="background:linear-gradient(90deg,' + x.c1 + ',' + x.c2 + ')"></i>' : '') + '<button type="button" class="chip-go at-chip-t" data-i="' + i + '">' + safe(x.name) + '</button><button type="button" class="at-chip-x" data-x="' + i + '" title="Remove ' + safe(x.name) + '" aria-label="Remove ' + safe(x.name) + '">' + IC.X + '</button></span>').join('');
const FONTS = { modern: "'Madav Text', Inter, system-ui, sans-serif", classic: "'Madav Display', Georgia, serif", madav: "'Source Serif 4', Georgia, serif" };

// what is drawn over a page: its section, where we are, the house logo, its number and the company line
function dress(P, k, i, chosen, secs, secIts, W, H) {
  const si = secs.indexOf(groupOf(k)), sc = secIts[si]; let o = '';
  // on a page a menu leads to: the way back
  if (chosen.indexOf('menu') >= 0 && menuTiles(state.pages).some((x) => x.k === k)) { const x = state.logoAt === 'tl' ? 132 : 72; o += '<g data-go="menu" style="cursor:pointer"><rect x="' + (x - 12) + '" y="6" width="84" height="28" fill="#fff" fill-opacity="0"/><text x="' + x + '" y="24" font-size="12" fill="' + P.ink + '">\u2039 Menu</text></g>'; }
  if (state.secCol) o += '<rect width="10" height="' + H + '" fill="' + sc.a + '"/><rect x="' + (W - 150) + '" y="0" width="150" height="24" fill="' + sc.a + '"/><text x="' + (W - 75) + '" y="16" font-size="10" letter-spacing="2" text-anchor="middle" fill="' + sc.on + '">' + groupOf(k).toUpperCase() + '</text>';
  if (state.where && secs.length > 1) { const x0 = (W - (secs.length * 22 + 60)) / 2; secs.forEach((g, j) => { const x = x0 + j * 22 + (j > si ? 60 : 0);
    o += j === si ? '<rect x="' + x + '" y="' + (H - 25) + '" width="76" height="13" rx="6.5" fill="' + secIts[j].a + '"/><text x="' + (x + 38) + '" y="' + (H - 15.500) + '" font-size="8" letter-spacing="1" text-anchor="middle" fill="' + secIts[j].on + '">' + g.toUpperCase() + '</text>' : '<circle cx="' + (x + 8) + '" cy="' + (H - 18.500) + '" r="4" fill="' + P.ink + '" fill-opacity="0.3"/>'; }); }
  if (state.logoAt !== 'none' && !(state.showLogo && logoUrl && (k === 'cover' || k === 'closing'))) { const left = state.logoAt === 'tl', x = left ? 28 : W - 118, y = state.logoAt === 'br' ? H - 64 : state.secCol && !left ? 30 : 8;
    o += logoUrl ? '<image href="' + logoUrl + '" x="' + x + '" y="' + y + '" width="90" height="28" preserveAspectRatio="' + (left ? 'xMinYMid' : 'xMaxYMid') + ' meet"/>'
      : '<rect x="' + x + '" y="' + y + '" width="90" height="28" rx="4" fill="none" stroke="' + P.ink + '" stroke-opacity="0.4" stroke-dasharray="4 4"/><text x="' + (x + 45) + '" y="' + (y + 18) + '" font-size="10" letter-spacing="2" text-anchor="middle" fill="' + P.ink + '" fill-opacity="0.6">[LOGO]</text>'; }
  if (state.pageNo) o += '<text x="' + (W - 72) + '" y="' + (H - 18) + '" font-size="11" text-anchor="end" fill="' + P.ink + '" fill-opacity="0.6">' + (i + 1) + ' / ' + chosen.length + '</text>';
  if (state.footer) o += '<text x="72" y="' + (H - 18) + '" font-size="9" letter-spacing="3" fill="' + P.ink + '" fill-opacity="0.6">[YOUR COMPANY]  \u00b7  [DATE]</text>';
  return o;
}
function health(P, S, chosen, objs, all) {
  if (keptOn()) return keptHealth(chosen);
  const l = [], g = guard(P, S.its), named = state.steps.split(',').filter((x) => x.trim()).length >= 2;
  if (!chosen.length) l.push(['warn', 'No page is chosen yet. Pick a ready deck or add a page.']);
  else { if (chosen.indexOf('cover') < 0) l.push(['warn', 'Your deck has no starting page.', 'cover', 'Add it']);
    if (chosen.indexOf('closing') < 0 && chosen.indexOf('questions') < 0) l.push(['warn', 'Your deck has no closing page.', 'closing', 'Add it']);
    if (chosen.length > 12) l.push(['warn', 'Your deck has ' + chosen.length + ' pages. People follow about ten.', 'standard', 'Make it standard']);
    if (!state.few && chosen.length >= 9) l.push(['warn', 'Much writing on ' + chosen.length + ' pages for a talk.', 'few', 'Use few words']);
    if (g.tone === 'warn') l.push(['warn', 'The colours are hard to read on this ground.', 'colours', 'Mend colours']);
    if (state.many && !state.safe) l.push(['warn', 'Some item colours can look alike to a colour-blind reader.', 'safe', 'Mend it']);
    if (state.count >= 6 && !named && !state.few) l.push(['warn', NUMW[state.count] + ' items make small words on a phone.', 'five', 'Show five']);
    if (!state.heads && state.lang === 'en') l.push(['warn', 'The titles are still labels, not messages.', 'heads', 'Write headlines']);
    all.filter((k) => objs[k] > 80).slice(0, 2).forEach((k) => l.push(['warn', PAGE[k] + ' has about ' + objs[k] + ' objects. Madav Studio takes 80 on a slide.'].concat(state.few ? [] : ['few', 'Use few words']))); }
  if (!l.length) l.push(['ok', 'The deck is in good health: it starts, it closes and it reads well.']);
  return l;
}
const PROC = { 0: 'Items', 6: 'Arrows', 1: 'Stairs', 2: 'Cycle', 5: 'Funnel', 3: 'Mountain', 4: 'Road' };

// the deck of `state`, ready to be drawn page by page: painted here, and drawn small for the versions (both.js)
function sheet() {
  ownPages(); const st = keptOn() ? Object.assign({}, state, dzOf(-1)) : state, P = rule(st), S = slides(P, Object.assign({}, st, { _bare: 1 }, keptOn() ? { fmt: 'wide' } : {})), mine1 = deckOf(), worn = {};
  // a page that wears a design of its own is drawn from its own settings, and so are the pages the engine adds to it
  const drawn = (k) => { const ov = state.over[k]; if (!ov || isUp(k)) return S; if (!worn[k]) { const m = Object.assign({}, st, ov, { _bare: 1 }, keptOn() ? { fmt: 'wide' } : {}); worn[k] = slides(Object.assign({}, P, { look: m.look }), m); } return worn[k]; };
  const chosen = [].concat(...mine1.map((k) => [k].concat(drawn(k).more[k] || [])));
  chosen.forEach((k) => { const b = baseOf(k); if (b !== k && !PAGE[k]) PAGE[k] = PAGE[b] + (b === 'agenda' ? ', continued' : ', part ' + k.split('~')[1]); });
  const [W, H] = sizeNow(), k0 = Math.min(W / 960, H / 540), tx = (W - 960 * k0) / 2, ty = (H - 540 * k0) / 2, gk = Math.max(W / 960, H / 540);
  const secs = []; chosen.forEach((k) => { const g = groupOf(k); if (secs.indexOf(g) < 0) secs.push(g); }); const secIts = P.set(Math.max(2, secs.length));
  // one page: what it is, and what stands on it
  const page = (k, i) => { const ov = state.over[baseOf(k)], Sk = drawn(baseOf(k)), pg = ownPage(k, P) || Sk.pages[k], sc = Math.min(state.margin ? 0.92 : 1, 1 - 0.16 * (ov && 'pad' in ov ? ov.pad : state.pad) / 100);
    return { Sk, pg, html: !pg ? '' : '<rect width="' + W + '" height="' + H + '" fill="url(#gbg)"/><g transform="translate(' + ((W - 960 * gk) / 2) + ' ' + ((H - 540 * gk) / 2) + ') scale(' + gk + ')"><use href="#ground"/></g>'
      + (pg[2] ? pg[1] : '<g transform="translate(' + tx + ' ' + ty + ') scale(' + k0 + ')">' + Sk.deco + (sc < 1 ? '<g transform="translate(' + 480 * (1 - sc) + ' ' + 270 * (1 - sc) + ') scale(' + sc + ')">' + pg[1] + '</g>' : pg[1]) + '</g>') + dress(P, k, i, chosen, secs, secIts, W, H) }; };
  return { P, S, mine1, chosen, page, W, H, k0, st };
}
function paint() {
  if (keptOn()) keptWork();
  const Q = sheet(), { P, S, mine1, chosen, W, H } = Q; allPages = chosen; chosen.forEach((k) => { if (!holders[k]) makeHolder(k, PAGE[k]); });
  document.documentElement.dataset.theme = state.face;
  $('defs').innerHTML = defsOf(P, Q.st);
  const deckKey = chosen.join() + (keptOn() ? '|' + keptLeft().join() + '|' + orderOf().join() : ''), fresh = shownPages !== deckKey; shownPages = deckKey; mendLost = 0;
  Object.keys(holders).forEach((k) => { holders[k].hidden = chosen.indexOf(k) < 0; });
  const objs = {};
  chosen.forEach((k, i) => { const h = holders[k], svg = h.firstChild, { Sk, pg, html } = Q.page(k, i); if (fresh) $('slides').appendChild(h);
    h.classList.toggle('on', state.sel === k);
    if (pg) { svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('font-family', FONTS[Q.st.font]);
      svg.innerHTML = html; mend(svg, state.back[k], P, Q.k0); }
    objs[k] = pg ? svg.querySelectorAll('path,rect,circle,ellipse,polygon,polyline,text,image,line').length - 1 : 0;
    h.querySelector('.at-card-says').textContent = (i + 1) + ' of ' + chosen.length + ' \u00b7 ' + (pg ? pg[0] + ' \u00b7 ' + objs[k] + ' objects' : 'From your file');
    const ah = h.querySelector('[data-appr]'); if (ah) { const own = !!state.owner; if (own) ah.textContent = 'Its words: Brand, Approved pages.'; if (own || ah.dataset.said !== '1') ah.hidden = !own; if (own) ah.dataset.said = ''; }
    applyBuild(k); const hb = h.querySelector('[data-build]'); if (hb) { hb.hidden = !canBuild(k); press(hb, isBuilt(k)); } const at1 = h.querySelector('[data-alt]'); at1.hidden = !state.alt; if (state.alt) at1.textContent = altOf(k, Sk);
    const zb = h.querySelector('[data-zoom]'); if (zb && ZOOM[k]) press(zb, state[ZOOM[k]]);
    if (POINTS[k]) { const c = state.call[k], at = (k === 'table' && [0, 4].indexOf(state.tv) < 0), row = h.querySelector('[data-callrow]'), hint = h.querySelector('[data-callhint]'), on = !!c && !at && !!svg.querySelector('[data-point="' + k + ':' + c.i + '"]'), inp = h.querySelector('[data-callt]'); row.hidden = !on; hint.hidden = on || at; if (on && document.activeElement !== inp) inp.value = c.t; } });
  $('empty').hidden = chosen.length > 0; $('slides').classList.toggle('cb', !!state.cb);
  if (fresh) {
    $('deck').innerHTML = chosen.map((k, i) => baseOf(k) !== k ? '<div role="listitem" class="at-li"><button type="button" class="at-li-go" data-go="' + k + '"><span class="at-li-t at-quiet">' + (i + 1) + '\u2002' + PAGE[k] + '</span></button></div>' : '<div role="listitem" class="at-li has-aside"><button type="button" class="at-li-go" data-go="' + k + '"><span class="at-li-t">' + (i + 1) + '\u2002' + PAGE[k] + '</span></button><span class="at-li-aside">' + (keptOn() && isUp(k) ? '' : '<button type="button" class="icon-btn" data-mv="' + k + ':-1" title="Move up" aria-label="Move ' + PAGE[k] + ' up"' + (mine1.indexOf(k) ? '' : ' disabled') + '>' + IC.ArrowUp + '</button><button type="button" class="icon-btn down" data-mv="' + k + ':1" title="Move down" aria-label="Move ' + PAGE[k] + ' down"' + (mine1.indexOf(k) < mine1.length - 1 ? '' : ' disabled') + '>' + IC.ArrowUp + '</button>') + '<button type="button" class="icon-btn" data-rm="' + k + '" title="Take out" aria-label="Take ' + PAGE[k] + ' out">' + IC.X + '</button></span></div>').join('') + (keptOn() ? keptLeftRows() : '');
    $('deckn').textContent = String(chosen.length);
    $('shelf').innerHTML = GROUPS.map(([g, ks]) => '<div class="at-field"><span class="at-field-l">' + g + '</span><div class="at-row wrap">' + ks.map((k) => '<button type="button" class="at-press at-chip' + (chosen.indexOf(k) >= 0 ? ' on' : '') + '" data-add="' + k + '" aria-pressed="' + (chosen.indexOf(k) >= 0) + '">' + PAGE[k] + '</button>').join('') + '</div></div>').join('');
    $('mydecks').innerHTML = chipList(decks.map((d) => ({ name: d.name + ' \u00b7 ' + d.pages.split(',').length })), false);
  }
  const hl = healthNow = health(P, S, mine1, objs, chosen), hs = JSON.stringify(hl);
  if (hs !== lastHealth) { lastHealth = hs; $('coachlist').innerHTML = $('health').innerHTML = hl.map((x) => '<div class="line"><span class="at-chip ' + x[0] + '">' + (x[0] === 'ok' ? 'Good' : 'Look') + '</span><span class="grow">' + x[1] + '</span>' + (x[2] ? '<button type="button" class="at-press at-btn" data-mend="' + x[2] + '">' + x[3] + '</button>' : '') + '</div>').join(''); }
  const Pc = paged() && isUp(state.sel) ? rule(Object.assign({}, state, state.over[state.sel])) : P; [1, 2].forEach((k) => { const c = E('c' + k); $('sw' + k).firstChild.style.background = c; $('cv' + k).textContent = c.toUpperCase(); if (document.activeElement !== $('h' + k)) $('h' + k).value = Math.round(lch(c).H) % 360; });
  RANGES.forEach((k) => { if (document.activeElement !== $(k)) $(k).value = keptOn() ? rangeOf(k) : E(k); });
  $('vbar').style.background = 'linear-gradient(90deg,' + P.calm + ',' + E('c1') + ')';
  $('combos').innerHTML = Pc.combos.map(([nm, c]) => '<button type="button" class="at-swatch at-press' + (c === E('c2') ? ' on' : '') + '" data-c="' + c + '" title="' + nm + '" aria-label="' + nm + '"><i style="background:linear-gradient(135deg,' + E('c1') + ',' + c + ')"></i></button>').join('');
  $('twin').textContent = E('light') < 50 ? 'Show the light twin' : 'Show the dark twin';
  const g = keptOn() ? keptGuard() : guard(P, S.its); $('guard').innerHTML = '<span class="at-chip ' + g.tone + '">' + (g.tone === 'ok' ? 'Good' : 'Look') + '</span><span class="grow">' + g.words + '</span>' + (g.mend ? '<button type="button" class="at-press at-btn" data-mend="colours">Mend it</button>' : '');
  SEGS.forEach((k) => seg(k, E(k)));
  const isD = (d) => (keptOn() ? keptIs(d) : DKEYS.every((k) => E(k) === d[k])), now = ALLD().find(isD);
  const thumb = (d, i) => { const s2 = Object.assign({}, state, d); return '<button type="button" class="at-box at-press dpick' + (isD(d) ? ' on' : '') + '" data-d="' + i + '" aria-pressed="' + isD(d) + '"><svg viewBox="0 0 960 540" font-family="' + FONTS[d.font] + '" aria-hidden="true">' + slides(rule(s2), s2).pages.process[1] + '</svg><span>' + safe(d.name) + '</span></button>'; };
  if (state.tab === 'design' && !keptOn()) { ['designs', 'gallery'].forEach((id) => { delete $(id).dataset.key; }); $('designs').innerHTML = DESIGNS.map(thumb).join('') + mine.map((d, i) => thumb(d, DESIGNS.length + GALLERY.length + i)).join(''); $('gallery').innerHTML = GALLERY.map((d, i) => thumb(d, DESIGNS.length + i)).join(''); }
  const warns = hl.filter((x) => x[0] === 'warn').length, score = Math.max(20, 100 - warns * 11 - Object.keys(state.over).length * 2);
  $('score').innerHTML = '<svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="30" fill="none" stroke="var(--line-strong)" stroke-width="7"/><circle cx="36" cy="36" r="30" fill="none" stroke="var(--accent)" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + (188.5 * score / 100).toFixed(1) + ' 188.5" transform="rotate(-90 36 36)"/><text x="36" y="43" text-anchor="middle" font-size="20" fill="currentColor">' + score + '</text></svg><span class="grow">' + (warns ? warns + (warns === 1 ? ' thing weakens' : ' things weaken') + ' this deck. Each has a press that mends it.' : 'Nothing weakens this deck.') + '</span>';
  seg('pface', E('light') < 50 ? 'dark' : 'light');
  $('tastetx').textContent = topOf('shape') || topOf('look') ? 'So far you lean to ' + [topOf('shape'), topOf('look'), topOf('frame')].filter(Boolean).join(', ') + '. Surprise me leans that way too.' : 'Pick shapes, looks and designs: the engine remembers what you keep, and Surprise me follows.';
  $('schedtx').textContent = state.sched === 'none' ? 'Choose how often the deck is made anew from its figures.' : 'The deck would be made anew every ' + (state.sched === 'week' ? 'Monday' : 'first day of the month') + '. In the mock nothing runs by itself: press the button to see it.';
  $('libtx').textContent = 'Everything saved here wears the brand you set now. Change a colour or the logo, and your ' + decks.length + ' saved decks and ' + mine.length + ' own designs follow at once.';
  $('mine').innerHTML = chipList(mine, false);
  $('scopetx').textContent = state.scope === 'all' ? 'What you change here changes every page.' : paged() && isUp(state.sel) ? 'What you change now moves only the colours of "' + PAGE[state.sel] + '".' : paged() ? 'What you change now changes only "' + PAGE[state.sel] + '": its design, frame, headings and format. The colours stay the family\u2019s.' : 'Press the pencil under a page to choose it.';
  $('clearover').hidden = !state.over[state.sel]; seg('len', state.len); TOGS.forEach((k) => press($(k), E(k)));
  press($('upOwn'), state.upOwn); $('upbox').hidden = !UP.n || UP.keep;
  const on = state.blocks.split(','); $('blocks').querySelectorAll('button').forEach((b) => press(b, on.indexOf(b.dataset.v) >= 0));
  $('colfs').disabled = !!state.brandLock; $('locked').hidden = !state.brandLock;
  $('strip').innerHTML = [P.gr0, P.gr1, P.g0, P.g1, P.g2].concat(S.its.map((i) => i.a)).map((c) => '<span style="background:' + c + '" title="' + c.toUpperCase() + '"></span>').join('');
  $('found').innerHTML = found.map((c) => '<button type="button" class="at-swatch at-press" data-c="' + c + '" title="' + c.toUpperCase() + '" aria-label="' + c.toUpperCase() + '"' + (state.brandLock ? ' disabled' : '') + '><i style="background:' + c + '"></i></button>').join('');
  $('sets').innerHTML = chipList(sets, true); $('kept').innerHTML = chipList(kept, false); $('shared').innerHTML = chipList(shared, true);
  $('setstx').textContent = sets.length ? 'Press a set to wear it. It brings its colours and mood.' : 'No set saved yet. Name the colours you have now and press Save.';
  $('kepttx').textContent = kept.length ? 'Press one to make the family like it again.' : 'Nothing kept yet. A kept version remembers shape, look, layouts and ground.';
  const ic = state.words.split(',').filter((x) => x.trim()), hit = ic.filter((x) => iconFor(x)).length;
  $('wordstx').textContent = ic.length ? hit + ' of ' + ic.length + ' words found an icon. They stand on every page that shows the steps.' : 'A word for each item, with commas between.';
  TABS.forEach((k) => { const b = $('t-' + k), sel = state.tab === k; b.classList.toggle('on', sel); if (sel) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); $('p-' + k).hidden = !sel; });
  $('slides').style.setProperty('--an', E('motion') === 'draw' ? 'fade' : E('motion') || 'none');
  ['deckseg', 'kits', 'whom'].forEach((id) => $(id).querySelectorAll('button').forEach((b) => press(b, PRESETS[id][b.dataset.v].pages === state.pages)));
  const nowSteps = state.steps.split(',').map((x) => x.trim()).filter(Boolean), n = itemsOf(state);
  $('stepsets').querySelectorAll('button').forEach((b) => press(b, b.dataset.s === state.steps));
  if (document.activeElement !== $('steps')) $('steps').value = state.steps.split(',').join(', ');
  $('stat').innerHTML = Array.from({ length: n }, (_, i) => { const v = +(state.stat[i] || 0); return '<button type="button" class="at-press at-chip' + (v ? ' on' : '') + '" data-i="' + i + '" aria-pressed="' + (v > 0) + '">' + (i + 1) + ' ' + esc(cut(nowSteps[i] || '', 10)) + ' \u00b7 ' + ['To do', 'Doing', 'Done'][v] + '</button>'; }).join('');
  $('count').style.opacity = nowSteps.length >= 2 ? '0.5' : '';
  $('face').querySelector('.at-li-t').textContent = state.face === 'dark' ? 'Light face' : 'Dark face';
  const says = { 'y-colours': E('c1').toUpperCase() + ' to ' + E('c2').toUpperCase(), 'y-mood': E('light') < 50 ? 'Dark' : 'Light', 'y-shape': $('shape').querySelector('.on') ? $('shape').querySelector('.on').textContent : '', 'y-look': state.look[0].toUpperCase() + state.look.slice(1),
    'y-pat': state.pat === 'none' ? 'None' : state.pat[0].toUpperCase() + state.pat.slice(1), 'y-kind': PROC[state.lp], 'y-steps': n + ' steps', 'y-fmt': state.fmt[0].toUpperCase() + state.fmt.slice(1), 'y-health': hl[0][0] === 'ok' ? 'Good' : hl.length + ' to look at',
    'y-motion': state.motion[0].toUpperCase() + state.motion.slice(1), 'y-every': state.few ? 'Few words' : 'More detail', 'y-rules': state.logoAt === 'none' ? 'No logo place' : 'Logo on every page', 'y-read': g.tone === 'ok' ? 'Good' : 'Look', 'y-design': now ? now.name : 'Your own', 'y-scope': paged() ? PAGE[state.sel] : 'All pages', 'y-score': String(score) };
  says['y-zoom'] = state.zoomP || state.zoomM ? 'On' : 'Off'; says['y-count'] = n + (n === 2 || n <= 6 ? ' in one row' : ' in rows');
  Object.keys(says).forEach((id) => { $(id).textContent = says[id]; });
  thinking(S); company(P); inFront(S); bothWays(Q);
  wearUpload(P); keptPaint(); restylePaint(keptOn());
}
function set(part0) { const part = Object.assign({}, part0); keptPage(part); keptWears(part); keptTouch(part);
  if (paged() && !isUp(state.sel) && !('scope' in part) && !('sel' in part)) { const o = Object.assign({}, state.over[state.sel]); let hit = false; Object.keys(part).forEach((k) => { if (OVERK.indexOf(k) >= 0) { o[k] = part[k]; delete part[k]; hit = true; } }); if (hit) state.over = Object.assign({}, state.over, { [state.sel]: o }); }
  Object.assign(state, part); keptRule(); paint(); }
function setPages(p, more) { baseDeck = p; set(Object.assign({ pages: p, len: keptOn() && /(^|,)u\d/.test(p) ? state.len : 'full' }, more || {})); }
function play() { const el = $('slides'); if ((E('motion') || 'none') === 'none') { $('motiontx').textContent = 'Choose a motion first.'; return; } el.classList.remove('play'); paint(); void el.offsetWidth; el.classList.add('play'); clearTimeout(play.t); play.t = setTimeout(() => el.classList.remove('play'), 2600); }

// ---- choosing pages: ready decks, kits, audiences, lengths, the shelf, the list
const PRESETS = {
  deckseg: Object.fromEntries(Object.keys(DECKS).map((k) => [k, Object.assign({ pages: DECKS[k][0] }, DECKS[k][1] ? { steps: DECKS[k][1], lp: DECKS[k][2], stat: '' } : {})])),
  kits: { review: { pages: 'cover,agenda,metrics,finance,growth,roadmap,next,closing', pat: 'map', motion: 'fade', shape: 'round', look: 'soft' },
    launch: { pages: 'cover,statement,journey,process,roadmap,figures,team,questions', steps: 'Tease,Announce,Launch,Follow up', stat: '', lp: 6, pat: 'aurora', motion: 'rise', look: 'bold' },
    conference: { pages: 'cover,statement,agenda,divider,flywheel,figures,team,closing', pat: 'waves', motion: 'zoom', few: 1, shape: 'circle' },
    training: { pages: 'cover,agenda,tabs,process,pyramid,next,questions', steps: 'Learn,Try,Apply,Teach', stat: '', lp: 1, motion: 'draw', few: 0, shape: 'round' } },
  whom: { board: { pages: 'cover,metrics,finance,growth,next,closing', few: 1 }, customers: { pages: 'cover,statement,process,figures,compare,sales,questions', few: 1 }, team: { pages: 'cover,agenda,process,timeline,lanes,next,team,closing', few: 0 } }
};
Object.keys(PRESETS).forEach((id) => $(id).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const p = Object.assign({}, PRESETS[id][b.dataset.v]), pages = p.pages; delete p.pages; setPages(pages, p); }));
const PRIO = ['cover', 'closing', 'process', 'metrics', 'figures', 'agenda', 'growth', 'timeline', 'sales', 'finance', 'compare', 'next', 'statement', 'roadmap', 'team'];
function byLen(base, len) { const l = base.split(',').filter((k) => PAGE[k]), max = len === 'short' ? 5 : len === 'standard' ? 10 : 99; if (l.length <= max) return l.join(',');
  const keep = l.slice().sort((a, b) => ((PRIO.indexOf(a) + 1) || 99) - ((PRIO.indexOf(b) + 1) || 99)).slice(0, max); return l.filter((k) => keep.indexOf(k) >= 0).join(','); }
$('len').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (keptOn()) { keptLen(b.dataset.v); return; } if (state.len === 'full' || !baseDeck) baseDeck = state.pages; set({ len: b.dataset.v, pages: byLen(baseDeck, b.dataset.v) }); });
function addPage(k) { if (keptOn()) { keptAdd(k); return; } const l = deckOf(), at = l.indexOf(k); if (at >= 0) l.splice(at, 1); else if (k === 'cover') l.unshift(k); else if (k === 'menu') l.splice(l[0] === 'cover' ? 1 : 0, 0, k); else { const end = l.findIndex((x) => ['next', 'closing', 'questions'].indexOf(x) >= 0); if (end < 0 || ['closing', 'questions'].indexOf(k) >= 0) l.push(k); else l.splice(end, 0, k); } setPages(l.join(',')); }
const MEND = { cover: () => addPage('cover'), closing: () => addPage('closing'), standard: () => { if (keptOn()) { keptLen('standard'); return; } baseDeck = state.pages; set({ len: 'standard', pages: byLen(state.pages, 'standard') }); }, few: () => set({ few: 1 }),
  colours: () => keptOn() ? keptMend() : set({ light: lch(state.c1).L + lch(state.c2).L > 1.2 ? 12 : 94 }), safe: () => set({ safe: 1 }), five: () => set({ count: 5 }), heads: () => set({ heads: 1 }), kalt: () => { kfSet({ descr: 1 }); set({ alt: 1 }); } };
function pageClick(e) {
  const lay = e.target.closest('[data-lay]'), rm = e.target.closest('[data-rm]'), add = e.target.closest('[data-add]'), mv = e.target.closest('[data-mv]'), go = e.target.closest('[data-go]'), mend = e.target.closest('[data-mend]'), op = e.target.closest('[data-open]');
  const bu = e.target.closest('[data-build]'), bn = e.target.closest('[data-bnext]'), bb = e.target.closest('[data-bback]');
  if (bu && keptOn() && isUp(bu.dataset.build)) { const k = bu.dataset.build, o = Object.assign({}, state.over[k]), on = !dzOf(+k.slice(1) - 1).build; delete stepAt[k]; o.build = on ? 1 : null; set({ over: Object.assign({}, state.over, { [k]: o }) }); return; }
  if (bu) { const k = bu.dataset.build; delete stepAt[k]; set({ built: Object.assign({}, state.built, { [k]: isBuilt(k) ? 0 : 1 }) }); return; }
  if (bn || bb) { const k = (bn || bb).dataset[bn ? 'bnext' : 'bback'], n = groupsOn(k).length, q = stepAt[k] || 0; stepAt[k] = bn ? (q + 1) % (n + 1) : Math.max(0, q - 1); applyBuild(k); return; }
  const sel = e.target.closest('[data-sel]'), zoom = e.target.closest('[data-zoom]'), pt = e.target.closest('[data-point]'), off = e.target.closest('[data-calloff]');
  if (zoom) { set({ [zoom.dataset.zoom]: state[zoom.dataset.zoom] ? 0 : 1 }); return; }
  if (off) { pointAt(off.dataset.calloff, -1); return; }
  if (pt) { const q = pt.dataset.point.split(':'), c = state.call[q[0]]; pointAt(q[0], c && c.i === +q[1] ? -1 : +q[1]); return; }
  if (sel && locked(sel.dataset.sel)) { approvedSays(sel.dataset.sel); return; }
  if (sel) { const k = sel.dataset.sel, on = state.sel !== k; set({ sel: on ? k : '', scope: on ? 'page' : 'all', tab: isUp(k) && keptOn() ? 'col' : 'design' }); }
  else if (lay) { const k = lay.dataset.lay; set({ [k]: (state[k] + 1) % LMAX[k] }); }
  else if (rm && keptOn() && isUp(rm.dataset.rm)) keptLeave(rm.dataset.rm);
  else if (e.target.closest('[data-kin]')) keptBring(e.target.closest('[data-kin]').dataset.kin);
  else if (rm) setPages(deckOf().filter((x) => x !== rm.dataset.rm).join(','));
  else if (add) addPage(add.dataset.add);
  else if (mv) { const q = mv.dataset.mv.split(':'), l = deckOf(), i = l.indexOf(q[0]), j = i + (+q[1]); if (i >= 0 && j >= 0 && j < l.length) { l.splice(i, 1); l.splice(j, 0, q[0]); setPages(l.join(',')); } }
  else if (go && holders[go.dataset.go]) holders[go.dataset.go].scrollIntoView({ behavior: 'smooth', block: 'center' });
  else if (mend) MEND[mend.dataset.mend]();
  else if (op) set({ open: +op.dataset.open });
}
['slides', 'side', 'props'].forEach((id) => $(id).addEventListener('click', pageClick));
$('savedeck').addEventListener('click', () => { if (!deckOf().length) return; if (keptOn()) { keptSave(); return; } decks = [{ name: 'My deck ' + (decks.length + 1), pages: state.pages }].concat(decks).slice(0, 8); shownPages = null; paint(); });
function listPress(id, get, use, drop) { $(id).addEventListener('click', (e) => { const x = e.target.closest('[data-x]'), c = e.target.closest('[data-i]'); if (x) { drop(+x.dataset.x); shownPages = null; paint(); } else if (c) use(get()[+c.dataset.i]); }); }
listPress('mydecks', () => decks, (d) => (d.s ? keptBack(d.s) : setPages(d.pages)), (i) => { decks.splice(i, 1); keepKept(); });
['designs', 'gallery'].forEach((id) => $(id).addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (!b) return; const d = Object.assign({}, ALLD()[+b.dataset.d]); delete d.name; like('shape', d.shape); like('look', d.look); like('frame', d.frame); set(keptOn() ? keptDesign(d) : d); }));
$('dsave').addEventListener('click', () => { const d = { name: $('dname').value.trim() || 'My design ' + (mine.length + 1) }; DKEYS.forEach((k) => { d[k] = E(k); if (d[k] === null || d[k] === undefined) { if (KOFF[k]) d[k] = KOFF[k]; else delete d[k]; } }); mine = mine.filter((x) => x.name !== d.name).concat([d]).slice(-8); $('dname').value = ''; paint(); });
$('clearover').addEventListener('click', () => { const o = Object.assign({}, state.over); delete o[state.sel]; state.over = o; paint(); });
listPress('mine', () => mine, (d) => { const q = Object.assign({}, d); delete q.name; set(keptOn() ? keptDesign(q) : q); }, (i) => mine.splice(i, 1));
// a page found by what a person wants to show
const NEED = { menu: 'menu navigate jump tiles order sections', scan: 'scan code qr link web address phone camera website', plain: 'plain empty blank free own words write text notes', cover: 'start open title begin', closing: 'end close thanks contact', agenda: 'agenda contents overview topics', statement: 'quote message vision statement belief', process: 'steps how process flow method way', timeline: 'when history dates milestones time past',
  tabs: 'detail explain each step deep', next: 'actions next todo tasks follow plan', supply: 'supply chain logistics delivery source stock', about: 'about us company who we are approved', values: 'values principles culture stand for approved', legal: 'legal disclaimer copyright imprint notice approved', figures: 'numbers figures results percent share', compare: 'compare versus options offers choose two against', table: 'table list rows data ranking', big: 'one big number single figure moment', then: 'then now before after change last year this compare',
  metrics: 'kpi metrics dashboard performance numbers', finance: 'money budget cost profit finance bridge revenue', growth: 'growth trend rise trajectory future forecast', sales: 'sales funnel pipeline leads customers win', matrix: 'priorities two axes matrix effort impact',
  swot: 'strengths weaknesses opportunities threats position', pyramid: 'levels hierarchy priority layers foundation', flywheel: 'loop cycle momentum repeat flywheel', journey: 'customer journey experience feel stages', lanes: 'who does what responsibilities roles teams lanes',
  tree: 'decision choices if yes no decide', org: 'people team organisation organization who leads structure', roadmap: 'plan quarters roadmap year schedule', profile: 'person profile speaker cv about', team: 'team people members faces', questions: 'questions answers discuss', divider: 'section part chapter break' };
$('need').addEventListener('input', (e) => { const ws = e.target.value.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 2);
  const hits = Object.keys(NEED).map((k) => [k, ws.filter((w) => NEED[k].split(' ').some((c) => c === w || (w.length > 3 && (c.indexOf(w) === 0 || w.indexOf(c) === 0)))).length]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 5);
  $('needres').innerHTML = !ws.length ? '' : hits.length ? hits.map(([k]) => '<button type="button" class="at-press at-chip" data-add="' + k + '">' + PAGE[k] + '</button>').join('') : '<span class="at-quiet">No page fits these words yet.</span>'; });
// a family shared with the company: in the mock it stays on this device
const FAMILY = ['c1', 'c2', 'light', 'vivid', 'many', 'look', 'shape', 'depth', 'pat', 'patS', 'flow', 'motion', 'font', 'pages', 'steps', 'lp', 'lt', 'lf'];
$('share').addEventListener('click', () => { const f = { name: 'Family ' + (shared.length + 1) }; FAMILY.forEach((k) => { f[k] = state[k]; }); shared = [f].concat(shared).slice(0, 8); paint(); });
listPress('shared', () => shared, (f) => { const p = {}; FAMILY.forEach((k) => { if (k !== 'pages' && !(state.brandLock && (k === 'c1' || k === 'c2'))) p[k] = f[k]; }); setPages(f.pages, p); }, (i) => shared.splice(i, 1));

// ---- the plain controls
TABS.forEach((k) => $('t-' + k).addEventListener('click', () => set({ tab: k })));
$('face').addEventListener('click', () => set({ face: state.face === 'dark' ? 'light' : 'dark' }));
[1, 2].forEach((k) => {
  $('h' + k).addEventListener('input', (e) => { const o = lch(E('c' + k)); set({ ['c' + k]: hex(o.L, Math.max(o.C, 0.1), +e.target.value) }); });
  $('sw' + k).addEventListener('click', () => openColours(k));
});
RANGES.forEach((k) => $(k).addEventListener('input', (e) => set({ [k]: +e.target.value })));
$('combos').addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) set({ c2: b.dataset.c }); });
// the other face of the same template: a dark ground answers with a clear light one, and back
const flip = (l) => (l < 50 ? Math.round(100 - 0.4 * l) : Math.round(clamp((100 - l) / 0.4, 5, 45)));
$('twin').addEventListener('click', () => set({ light: flip(E('light')) }));
SEGS.forEach((id) => $(id).addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (id === 'shape' || id === 'look' || id === 'frame') like(id, b.dataset.v); if (keptOn() && KDZ.indexOf(id) >= 0 && String(E(id)) === b.dataset.v) { set({ [id]: null }); return; } set({ [id]: /^\d+$/.test(b.dataset.v) ? +b.dataset.v : b.dataset.v }); if (id === 'motion') play(); }));
TOGS.forEach((id) => $(id).addEventListener('click', () => set({ [id]: E(id) ? 0 : 1 })));
$('upOwn').addEventListener('click', () => set({ upOwn: state.upOwn ? 0 : 1 }));
$('found').addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b && !state.brandLock) set({ ['c' + state.as]: b.dataset.c }); });
$('blocks').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const list = state.blocks.split(',').filter(Boolean), at = list.indexOf(b.dataset.v); if (at >= 0) list.splice(at, 1); else if (b.dataset.v === 'title' || list.filter((x) => x !== 'title').length < 4) list.push(b.dataset.v); set({ blocks: list.join(',') }); });
['words', 'nums', 'table', 'vs', 'vsl'].forEach((k) => $(k).addEventListener('input', (e) => { const p = { [k]: e.target.value }; const pg = { table: 'table', vs: 'then' }[k]; if (pg && (k === 'table' ? e.target.value.trim() : vsRows(e.target.value).length >= 2) && deckOf().indexOf(pg) < 0) { set(p); addPage(pg); } else set(p); }));
// the story is laid out while he types; the button does the same once more
function layIt() { const l = $('story').value.split('\n').map((x) => x.trim()).filter(Boolean); if (!l.length) return; const p = l.slice(1); set({ title: l[0], points: p.join('\n'), count: p.length ? clamp(p.length, 3, NMAX) : state.count }); }
$('lay').addEventListener('click', layIt); $('story').addEventListener('input', () => { clearTimeout(layIt.t); layIt.t = setTimeout(layIt, 250); });
$('unlay').addEventListener('click', () => { clearTimeout(layIt.t); $('story').value = ''; set({ title: '', points: '' }); });
$('play').addEventListener('click', play);
$('stepsets').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) set({ steps: state.steps === b.dataset.s ? '' : b.dataset.s, stat: '' }); });
$('steps').addEventListener('input', (e) => set({ steps: e.target.value.split(',').map((x) => x.trim()).filter(Boolean).join(','), stat: '' }));
$('nosteps').addEventListener('click', () => set({ steps: '', stat: '' }));
$('stat').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b) return; const a = (state.stat + '0'.repeat(NMAX)).slice(0, NMAX).split(''), i = +b.dataset.i; a[i] = String((+a[i] + 1) % 3); set({ stat: a.join('') }); });

// ---- pictures that think: the picture that fits the numbers, one big number, pointing at a chart, words that fit
function pointAt(k, i) { const c = Object.assign({}, state.call); if (i < 0) delete c[k]; else c[k] = { i, t: c[k] ? c[k].t : '' }; set({ call: c }); if (i >= 0 && holders[k]) { const inp = holders[k].querySelector('[data-callt]'); inp.value = c[k].t; inp.focus({ preventScroll: true }); } }
$('slides').addEventListener('input', (e) => { const k = e.target.dataset.callt; if (k && state.call[k]) set({ call: Object.assign({}, state.call, { [k]: { i: state.call[k].i, t: e.target.value } }) }); });
$('pointers').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.v; if (deckOf().indexOf(k) < 0) addPage(k); if (k === 'table' && [0, 4].indexOf(state.tv) < 0) set({ tv: 0 });
  if (!state.call[k]) { const r = tableRows(state); pointAt(k, k === 'finance' ? 4 : k === 'growth' ? itemsOf(state) - 1 : r.reduce((b1, x, i) => (x[1] > r[b1][1] ? i : b1), 0)); } holders[k].scrollIntoView({ behavior: 'smooth', block: 'center' }); });
$('bigpick').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (!b) return; set({ big: b.dataset.v }); if (deckOf().indexOf('big') < 0) addPage('big'); });
['propose', 'propose2'].forEach((id) => $(id).addEventListener('click', (e) => { if (!e.target.closest('[data-fit]')) return; const from = id === 'propose2', t = from ? figsIn(state.nums).map((f) => f[0] + ', ' + f[1]).join('\n') : state.table, pk = pickPicture(rowsIn(t)); if (!pk) return;
  if (from) $('table').value = t; set(Object.assign({ table: t }, pk.part)); if (deckOf().indexOf('table') < 0) addPage('table'); }));
let thought = '';
function thinking(S) {
  const offer = (txt) => { const rows = rowsIn(txt), pk = pickPicture(rows); if (!pk) return ''; const on = txt === state.table && state.tv === pk.part.tv && state.tso === pk.part.tso && deckOf().indexOf('table') >= 0, s2 = Object.assign({}, state, { table: txt, call: {} }, pk.part);
    return '<div class="fitpick"><button type="button" class="at-box at-press dpick' + (on ? ' on' : '') + '" data-fit="1" aria-pressed="' + on + '"><svg viewBox="0 0 960 540" font-family="' + FONTS[state.font] + '" aria-hidden="true">' + slides(rule(s2), s2).pages.table[1].replace(/ data-point="[^"]*"/g, '') + '</svg><span>' + pk.name + '</span></button><p class="at-quiet">' + (on ? '<span class="at-chip ok">In use</span> ' : '<span class="at-chip accent">It fits</span> ') + pk.why + '</p></div>'; };
  const nt = figsIn(state.nums), named = nt.length >= 2 && nt.every((f) => f[0]) ? nt.map((f) => f[0] + ', ' + f[1]).join('\n') : '', own = rowsIn(state.table);
  if (state.tab === 'make') { const key = JSON.stringify(Object.assign({}, state, { call: 0, over: 0, stat: 0, open: 0 })); if (key !== thought) { thought = key; $('propose').innerHTML = offer(state.table) || '<span class="at-quiet">Two lines or more, and a picture is proposed here.</span>'; $('propose2').innerHTML = named && (own.length < 2 || named === state.table) ? offer(named) : ''; }
    const BL = bigList(state), cur = BL.find((o) => o[0] === state.big) || BL[0]; $('bigpick').innerHTML = BL.length ? BL.map((o) => '<button type="button" class="at-press at-chip' + (o === cur ? ' on' : '') + '" data-v="' + esc(o[0]) + '" aria-pressed="' + (o === cur) + '">' + safe(cut(o[0], 18)) + ' \u00b7 ' + o[1] + '</button>').join('') : '<button type="button" class="at-press at-chip" data-v="">Add the page</button>'; }
  const vr = vsRows(state.vs).length; $('vstx').textContent = state.vs.trim() && vr < 2 ? 'Each line needs a name and two numbers.' : vr ? vr + ' figures read.' : 'A name, the figure then, the figure now.';
  const F = S.fits, title = { 'as it is': 'fits as it is', smaller: 'made smaller', 'two lines': 'on two lines', 'cut short': 'cut short, the last resort' }[F.title];
  $('fittx').innerHTML = state.title ? '<span class="at-chip">Title \u00b7 ' + title + '</span>' + (F.points ? '<span class="at-chip">' + F.points + (F.points === 1 ? ' point' : ' points') + ' \u00b7 ' + (F.agenda > 1 ? 'goes on over ' + F.agenda + ' agenda pages' : 'one agenda page') + '</span>' : '') : '';
}
if (document.fonts && document.fonts.ready) { const anew = () => { measure.forget(); thought = ''; if (holders.cover) paint(); }; document.fonts.ready.then(anew); document.fonts.addEventListener('loadingdone', anew); }   // a design's own font comes in when it is first worn: then the words are measured once more

// ---- mood words, and Surprise me with its locks
const MOODS = { calm: { c1: '#2a9d8f', c2: '#8ecae6', light: 90, vivid: 35, look: 'soft', shape: 'round', depth: 35, pat: 'waves' }, bold: { c1: '#e63946', c2: '#1d4ed8', light: 12, vivid: 95, look: 'bold', shape: 'sharp', depth: 70, pat: 'none' },
  tech: { c1: '#00d5ff', c2: '#7c4dff', light: 8, vivid: 85, look: 'neon', shape: 'hex', depth: 50, pat: 'circuit' }, luxury: { c1: '#e0b75a', c2: '#b8763a', light: 8, vivid: 30, look: 'glass', shape: 'circle', depth: 85, pat: 'map' },
  playful: { c1: '#ff5d8f', c2: '#ffb703', light: 92, vivid: 90, look: 'soft', shape: 'blob', depth: 55, pat: 'dots' } };
$('moodw').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const m = Object.assign({}, MOODS[b.dataset.v]); if (state.brandLock) { delete m.c1; delete m.c2; } set(m); });
const any = (l) => l[Math.floor(Math.random() * l.length)];
$('surprise').addEventListener('click', () => {
  const p = {};
  if (!state.kCol && !state.brandLock) { const h = Math.random() * 360; p.c1 = hex(0.62 + Math.random() * 0.14, 0.17, h); p.c2 = hex(0.66 + Math.random() * 0.12, 0.16, h + any([35, 120, 150, 180, -60])); p.light = any([10, 16, 22, 90, 94]); p.vivid = 55 + Math.round(Math.random() * 40); }
  if (!state.kLook) { p.look = anyT('look', ['soft', 'bold', 'glass', 'neon']); p.depth = 30 + Math.round(Math.random() * 60); p.pat = any(['none', 'waves', 'dots', 'circuit', 'map', 'aurora']); p.flow = Math.round(Math.random() * 100); p.many = any([0, 0, 1]); p.frame = any(['panes', 'band', 'frame', 'orbit', 'clean']); p.headS = any(['left', 'centre', 'bar']); }
  if (!state.kShape) p.shape = anyT('shape', ['ribbon', 'sharp', 'round', 'circle', 'hex', 'blob']);
  if (!state.kLay) { p.lp = any([0, 1, 2, 3, 4, 5, 6]); p.lt = any([0, 1]); p.lf = any([0, 1]); p.tv = any([0, 1, 2, 3]); }
  set(keptOnly(p));
});

// ---- a wall of twelve versions of the process; one press makes the family like it
const VARY = ['look', 'shape', 'lp', 'lt', 'lf', 'pat', 'depth', 'count', 'many', 'flow', 'patS'];
let wallList = [];
$('wallb').addEventListener('click', () => {
  if (keptOn()) { keptWall('Twelve designs of your slide', theSlide(), keptTwelve()); return; }
  const shapes = ['ribbon', 'sharp', 'round', 'circle', 'hex', 'blob'], looks = ['soft', 'bold', 'glass', 'neon'];
  $('wall-t').textContent = 'Twelve versions';
  wallList = Array.from({ length: 12 }, (_, k) => ({ shape: shapes[k % 6], look: looks[(k + Math.floor(k / 6)) % 4], lp: (k * 2 + Math.floor(k / 6)) % 7 }));
  $('wall-b').innerHTML = wallList.map((v, k) => { const s2 = Object.assign({}, state, v); return '<button type="button" class="at-box at-press wallpick" data-k="' + k + '"><svg viewBox="0 0 960 540" font-family="' + FONTS[state.font] + '" aria-label="Version ' + (k + 1) + '">' + slides(rule(s2), s2).pages.process[1] + '</svg></button>'; }).join('');
  $('wall').hidden = false; $('wall-no').focus();
});
$('wall-b').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b) return; $('wall').hidden = true; const v = wallList[+b.dataset.k]; if (v.kept) { keptPick(v); return; }
  if (v.page) { const o = Object.assign({}, state.over[v.page]); ['shape', 'look', 'frame', 'headS'].forEach((q) => { if (v[q] !== undefined) o[q] = v[q]; }); state.over = Object.assign({}, state.over, { [v.page]: o }); set(LAYS[v.page] ? { [LAYS[v.page]]: v.lay } : {}); } else set(v); });
$('wall-no').addEventListener('click', () => { $('wall').hidden = true; $('wallb').focus(); });
$('wall').addEventListener('click', (e) => { if (e.target === $('wall')) $('wall').hidden = true; });
$('keep').addEventListener('click', () => { const v = { name: 'Version ' + (kept.length + 1) }; VARY.forEach((k) => { v[k] = keptOn() && KDZ.indexOf(k) >= 0 ? (E(k) === undefined ? null : E(k)) : state[k]; }); if (keptOn()) { v.frame = E('frame') || null; v.headS = E('headS') || null; } kept = [v].concat(kept).slice(0, 12); paint(); });
listPress('kept', () => kept, (v) => { const p = {}; VARY.concat('frame', 'headS').forEach((k) => { if (k in v) p[k] = v[k] === null && !keptOn() ? INIT[k] : v[k]; }); set(keptOnly(p)); }, (i) => kept.splice(i, 1));

// ---- pictures: a logo, a photo, and the style of any picture. Each is read on this device.
function readPicture(file, done, fail) { if (!file || !/^image\//.test(file.type)) { fail('That is not a picture. Choose a PNG, JPEG, WebP or SVG file.'); return; }
  const fr = new FileReader(); fr.onerror = () => fail('This picture could not be opened.');
  fr.onload = () => { const img = new Image(); img.onerror = () => fail('This picture could not be opened.');
    img.onload = () => { const cv = document.createElement('canvas'), q = 72; cv.width = cv.height = q; const x = cv.getContext('2d'); x.drawImage(img, 0, 0, q, q); let d; try { d = x.getImageData(0, 0, q, q).data; } catch (err) { fail('This picture could not be read.'); return; }
      const bins = {}; let sl = 0, sc = 0, cnt = 0;
      for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 128) continue; const o = lch('#' + [d[i], d[i + 1], d[i + 2]].map((v) => v.toString(16).padStart(2, '0')).join('')); sl += o.L; sc += o.C; cnt++;
        if (o.C < 0.06 || o.L < 0.18 || o.L > 0.95) continue; const k = Math.round(o.H / 24) + ':' + Math.round(o.L * 3), b = bins[k] || (bins[k] = { n: 0, r: 0, g: 0, b: 0 }); b.n++; b.r += d[i]; b.g += d[i + 1]; b.b += d[i + 2]; }
      const list = Object.values(bins).sort((a, b) => b.n - a.n).map((b) => '#' + [b.r, b.g, b.b].map((v) => Math.round(v / b.n).toString(16).padStart(2, '0')).join('')), cols = [];
      list.forEach((c) => { if (cols.length < 6 && cols.every((f) => { const p = lch(f), r = lch(c); return Math.min(Math.abs(p.H - r.H), 360 - Math.abs(p.H - r.H)) > 18 || Math.abs(p.L - r.L) > 0.18; })) cols.push(c); });
      done({ url: fr.result, img, ar: img.naturalWidth > 0 && img.naturalHeight > 0 ? img.naturalWidth / img.naturalHeight : 1, cols, L: cnt ? sl / cnt : 0.5, C: cnt ? sc / cnt : 0 }); };
    img.src = fr.result; };
  fr.readAsDataURL(file);
}
function readLogo(file) { readPicture(file, (r) => { logoPng = plainPic(r); logoUrl = r.url; logoAR = r.ar; found = r.cols; $('droptx').textContent = safe(file.name);
  if (!found.length) { $('foundtx').textContent = (keptOn() ? '' : 'The logo is placed. ') + 'No colour was found in it: it is black, white or grey.'; paint(); return; }
  if (state.brandLock) { $('foundtx').textContent = (keptOn() ? '' : 'The logo is placed. ') + 'The colours are locked, so they stay.'; paint(); return; }
  $('foundtx').textContent = found.length > 1 ? 'The two most used became your first and second colour. Press another to swap it in.' : 'One colour was found and became your first colour.'; if (keptOn()) $('foundtx').textContent += KLOGO;
  set(found.length > 1 ? { c1: found[0], c2: found[1] } : { c1: found[0] }); }, (why) => { $('foundtx').textContent = why; }); }
function readPhoto(file) { readPicture(file, (r) => { photoUrl = r.url; $('pdroptx').textContent = safe(file.name); if (deckOf().indexOf('profile') < 0) addPage('profile'); else paint(); }, (why) => { $('pdroptx').textContent = why; }); }
function readStyle(file) { readPicture(file, (r) => { const dark = r.L < 0.55, p = { light: dark ? 14 : 90, vivid: clamp(Math.round(r.C * 560), 20, 95), look: r.C > 0.12 && dark ? 'neon' : r.C < 0.05 ? 'glass' : r.C > 0.1 ? 'bold' : 'soft', depth: dark ? 70 : 45, pat: 'aurora' };
  if (!state.brandLock && r.cols.length) { p.c1 = r.cols[0]; if (r.cols[1]) p.c2 = r.cols[1]; }
  $('sdroptx').textContent = safe(file.name); $('stx').textContent = 'Taken from the picture: ' + (r.cols.length ? Math.min(2, r.cols.length) + ' colours, ' : '') + 'a ' + (dark ? 'dark' : 'light') + ' mood' + (keptOn() ? '. On your file that is all.' : ' and the ' + p.look + ' look.') + (state.brandLock ? ' The colours are locked, so they stay.' : ''); set(colourOnly(p)); }, (why) => { $('stx').textContent = why; }); }
[['logo', 'drop', readLogo], ['guest', 'gdrop', readGuest], ['photo', 'pdrop', readPhoto], ['sfile', 'sdrop', readStyle]].forEach(([inp, zone, fn]) => {
  $(inp).addEventListener('change', (e) => { fn(e.target.files[0]); e.target.value = ''; });
  ['dragover', 'dragleave', 'drop'].forEach((k) => $(zone).addEventListener(k, (e) => { e.preventDefault(); $(zone).classList.toggle('over', k === 'dragover'); if (k === 'drop') fn(e.dataTransfer.files[0]); }));
});

// a picture in a form every presentation file can hold
const plainPic = (r) => { if (/^data:image\/(png|jpeg|gif)/.test(r.url) && r.url.length < 600000) return r.url; const ar = clamp(r.ar, 0.2, 12), cv = document.createElement('canvas'), w = ar >= 1 ? 600 : 600 * ar; cv.width = Math.round(w); cv.height = Math.max(1, Math.round(w / ar)); cv.getContext('2d').drawImage(r.img, 0, 0, cv.width, cv.height); return cv.toDataURL('image/png'); };
// a customer's logo, for this deck only: it stands beside his own, and one of its colours is worn by the line under each heading
function readGuest(file) { readPicture(file, (r) => { guestUrl = r.url; guestAR = clamp(r.ar, 0.2, 12); guestFound = r.cols.slice(0, 5); guestCol = guestFound[0] || ''; $('gdroptx').textContent = safe(file.name);
  if (!/^data:image\/(png|jpeg|gif)/.test(r.url) || r.url.length > 600000) { const cv = document.createElement('canvas'), w = guestAR >= 1 ? 600 : 600 * guestAR; cv.width = Math.round(w); cv.height = Math.max(1, Math.round(w / guestAR)); cv.getContext('2d').drawImage(r.img, 0, 0, cv.width, cv.height); guestUrl = cv.toDataURL('image/png'); }   // a form every download can hold
  if (keptOn()) { set({ scope: 'all', sel: '' }); set({ guest: 1 }); return; } paint(); }, (why) => { $('gtx').textContent = why; }); }

// ---- saved colour sets, kept on this device
const KEPT = ['c1', 'c2', 'light', 'vivid', 'many'];
function keepSets() { try { localStorage.setItem('engine-mock-sets', JSON.stringify(sets)); } catch (e) { /* kept for this visit only */ } }
try { const l = JSON.parse(localStorage.getItem('engine-mock-sets') || '[]'); if (Array.isArray(l)) sets = l.filter((s) => s && /^#[0-9a-f]{6}$/i.test(s.c1) && /^#[0-9a-f]{6}$/i.test(s.c2) && typeof s.name === 'string').slice(0, 12); } catch (e) { sets = []; }
function saveSet() { const name = $('setname').value.trim() || 'Set ' + (sets.length + 1), s = { name }; KEPT.forEach((k) => { s[k] = state[k]; }); sets = [s].concat(sets.filter((x) => x.name !== name)).slice(0, 12); $('setname').value = ''; keepSets(); paint(); }
$('saveset').addEventListener('click', saveSet);
$('setname').addEventListener('keydown', (e) => { if (e.key === 'Enter') saveSet(); });
listPress('sets', () => sets, (v) => { if (state.brandLock) return; const p = {}; KEPT.forEach((k) => { if (v[k] !== undefined) p[k] = v[k]; }); set(p); }, (i) => { sets.splice(i, 1); keepSets(); });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('wall').hidden) $('wall').hidden = true; });

// ---- one meaning, one colour: names with a colour of their own, the icons' style, divisions, a guest's logo, approved pages
const kept1 = (key, fit) => { try { const v = JSON.parse(localStorage.getItem(key)); return fit(v) ? v : null; } catch (e) { return null; } }, keep1 = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* kept for this visit only */ } };
const SHOWS = [['table', ['table', 'map']], ['vs', ['then']], ['nums', ['figures', 'metrics', 'sales']]];   // where each kind of name is shown
$('means').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (!b) return; const name = b.dataset.m, j = +b.dataset.s, k = meanKey(name), m = Object.assign({}, state.mean); if (j < 0 || m[k] === j) delete m[k]; else m[k] = j; set({ mean: m });
  if (m[k] === undefined) return; const inIt = { table: () => rowsIn(state.table), vs: () => vsRows(state.vs), nums: () => figsIn(state.nums) }, homes = SHOWS.filter((x) => inIt[x[0]]().some((r) => meanKey(r[0]) === k)); if (homes.length && !homes.some((x) => x[1].some((p) => deckOf().indexOf(p) >= 0))) addPage(homes[0][1][0]); });
$('meanex').addEventListener('click', () => { const t = 'Revenue: 120, Cost: 80, Profit: 40'; $('nums').value = t; set({ nums: t }); if (deckOf().indexOf('figures') < 0) addPage('figures'); });
$('icon').querySelectorAll('button').forEach((b) => b.insertAdjacentHTML('afterbegin', iconSvg('home', b.dataset.v)));
const ICONW = 'idea, team, build, launch, grow, money, time, mail, secure, love, world, home';
$('iconon').addEventListener('click', () => { const t = state.words.trim() ? '' : ICONW; $('words').value = t; set({ words: t }); });
// three divisions as an example; his own are kept on this device
const DIVS = [{ name: 'Energy', c1: '#f2a33a', c2: '#d9483b', vivid: 85 }, { name: 'Health', c1: '#35b58a', c2: '#2f7fd6', vivid: 70 }, { name: 'Finance', c1: '#5b7cfa', c2: '#9aa9c9', vivid: 55 }], HEX6 = /^#[0-9a-f]{6}$/i;
divs = (kept1('engine-mock-divisions', Array.isArray) || []).filter((d) => d && HEX6.test(d.c1) && HEX6.test(d.c2) && typeof d.name === 'string' && isFinite(d.vivid)).slice(0, 8);
$('divs').addEventListener('click', (e) => { const x = e.target.closest('[data-x]'), c = e.target.closest('[data-i]'); if (x) { divs.splice(+x.dataset.x - DIVS.length, 1); keep1('engine-mock-divisions', divs); paint(); return; } if (!c) return;
  const d = DIVS.concat(divs)[+c.dataset.i], home = divOn(state) ? state.home : { c1: state.c1, c2: state.c2, vivid: state.vivid }; set({ c1: d.c1, c2: d.c2, vivid: d.vivid, div: d.name, divC: d.c1 + d.c2, home }); });
$('divoff').addEventListener('click', () => set(Object.assign({}, state.home, { div: '', divC: '', home: {} })));
function saveDiv() { const name = $('divname').value.trim() || 'Division ' + (divs.length + 1), d = { name, c1: state.c1, c2: state.c2, vivid: state.vivid }; divs = divs.filter((x) => x.name !== name).concat([d]).slice(-8); $('divname').value = ''; keep1('engine-mock-divisions', divs); paint(); }
$('divsave').addEventListener('click', saveDiv); $('divname').addEventListener('keydown', (e) => { if (e.key === 'Enter') saveDiv(); });
$('goff').addEventListener('click', () => { if (keptOn()) set({ guest: null }); guestUrl = guestCol = ''; guestFound = []; $('gdroptx').textContent = 'Choose the customer\u2019s logo, or drop one here'; paint(); });
$('gfound').addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) { guestCol = b.dataset.c; paint(); } });
// pages the company approved: added as they are; only its owner changes the words
let apNow = 'about'; { const v = kept1('engine-mock-approved', (x) => x && typeof x === 'object' && !Array.isArray(x)) || {}; Object.keys(APPR).forEach((k) => { if (typeof v[k] === 'string' && v[k].trim()) appr[k] = v[k].slice(0, 1200); }); }
const APSAYS = 'This page is approved: it stays as it is.';
function approvedSays(k) { const p = holders[k].querySelector('[data-appr]'); p.textContent = APSAYS; p.dataset.said = '1'; p.hidden = false; }
$('apprs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; apNow = b.dataset.v; $('apprtx').textContent = ''; if (deckOf().indexOf(apNow) < 0) addPage(apNow); else paint(); holders[apNow].scrollIntoView({ behavior: 'smooth', block: 'center' }); });
['pointerdown', 'keydown', 'paste'].forEach((k) => $('apprw').addEventListener(k, (e) => { if (!state.owner && e.key !== 'Tab') $('apprtx').textContent = APSAYS; }));
$('apprw').addEventListener('input', (e) => { if (!state.owner) return; if (e.target.value.trim()) appr[apNow] = e.target.value.slice(0, 1200); else delete appr[apNow]; keep1('engine-mock-approved', appr); paint(); });
$('apprback').addEventListener('click', () => { delete appr[apNow]; keep1('engine-mock-approved', appr); paint(); });
$('owner').addEventListener('click', () => { const on = !state.owner; $('apprtx').textContent = ''; set(Object.assign({ owner: on ? 1 : 0 }, !on && isAppr(state.sel) ? { sel: '', scope: 'all' } : {})); });
function company(P) {
  const names = bigList(state).map((o) => o[0]).slice(0, 12), slots = state.brandLock ? [0, 1, 2] : [0, 1, 2, 3, 4, 5], n = names.filter((x) => state.mean[meanKey(x)] !== undefined).length;
  // two places that look alike are shown once
  const like2 = (i, j) => { const a = lch(P.mean[i].a), b = lch(P.mean[j].a), d = Math.abs(a.H - b.H); return Math.min(d, 360 - d) < 12 && Math.abs(a.L - b.L) < 0.09; };
  $('means').innerHTML = names.map((x) => { const now = state.mean[meanKey(x)]; return '<div><div class="line"><span class="at-field-l grow meanname" title="' + esc(x) + '">' + esc(x) + '</span>' + (now === undefined ? '' : '<button type="button" class="icon-btn" data-m="' + esc(x) + '" data-s="-1" title="Take the meaning off" aria-label="Take the meaning off ' + esc(x) + '">' + IC.X + '</button>') + '</div><div class="line">' + slots.filter((j) => j === now || !slots.some((q) => q < j && like2(q, j))).map((j) => '<button type="button" class="at-swatch at-press' + (j === now ? ' on' : '') + '" data-m="' + esc(x) + '" data-s="' + j + '" aria-pressed="' + (j === now) + '" title="' + MEANS[j] + '" aria-label="' + esc(x) + ': ' + MEANS[j] + ' colour"><i style="background:' + P.mean[j].a + '"></i></button>').join('') + '</div></div>'; }).join('');
  $('meanex').hidden = names.length > 0; $('meantx').textContent = names.length ? 'Press a colour beside a name. On its pages the others turn quiet.' : 'Name your figures or your table under Create first.'; $('y-mean').textContent = n ? n + (n === 1 ? ' name' : ' names') : 'None';
  if (gridStyle !== state.icon) iconGrid(); $('y-icon').textContent = { line: 'Line', solid: 'Solid', two: 'Two-tone' }[state.icon]; $('iconon').textContent = state.words.trim() ? 'Take the icons off my items' : 'Put icons on my items';
  const wears = divOn(state), lk = !!state.brandLock; $('divs').innerHTML = DIVS.concat(divs).map((d, i) => { const on = wears && state.div === d.name && state.divC === d.c1 + d.c2; return '<span class="at-press at-chip' + (on ? ' on' : '') + '"><i class="dab" style="background:linear-gradient(90deg,' + d.c1 + ',' + d.c2 + ')"></i><button type="button" class="chip-go at-chip-t" data-i="' + i + '" aria-pressed="' + on + '">' + safe(d.name) + '</button>' + (i >= DIVS.length && !lk ? '<button type="button" class="at-chip-x" data-x="' + i + '" title="Remove ' + safe(d.name) + '" aria-label="Remove ' + safe(d.name) + '">' + IC.X + '</button>' : '') + '</span>'; }).join('');
  $('divoff').hidden = !wears; $('divsaver').hidden = lk; $('y-div').textContent = wears ? state.div : 'The company'; $('divtx').textContent = lk ? 'The colours are locked. The company\u2019s own divisions stay free.' : 'Three examples. Yours are kept on this device only.';
  $('goff').hidden = !guestUrl; $('gfoundf').hidden = guestFound.length < 1; $('gfound').innerHTML = guestFound.map((c) => '<button type="button" class="at-swatch at-press' + (c === guestCol ? ' on' : '') + '" data-c="' + c + '" title="' + c.toUpperCase() + '" aria-label="' + c.toUpperCase() + '" aria-pressed="' + (c === guestCol) + '"><i style="background:' + c + '"></i></button>').join('');
  $('gtx').textContent = !guestUrl ? 'For this deck only. The picture stays on your device.' : guestCol ? 'It stands beside yours on cover and closing. The line under each heading wears its colour.' : 'It stands beside yours. No colour was found in it, so the lines stay yours.'; $('y-guest').textContent = guestUrl ? 'On' : 'None';
  const own = !!state.owner, w = $('apprw'); press($('owner'), own); $('apprs').querySelectorAll('button').forEach((b) => press(b, b.dataset.v === apNow && deckOf().indexOf(b.dataset.v) >= 0)); w.readOnly = !own; if (!own || document.activeElement !== w || !appr[apNow]) { const t = appr[apNow] || APPR[apNow]; if (w.value !== t) w.value = t; } $('apprback').hidden = !own || !appr[apNow]; $('y-appr').textContent = own ? 'You can change them' : 'Locked'; $('apprl').textContent = 'The words of "' + PAGE[apNow] + '"';
}

// ---- taking the deck out: as an HTML page, or as a presentation document
let saver = null; if (window.claude && window.claude.use) window.claude.use('downloads').then((d) => { saver = d; }, () => {});
async function save(filename, data, type) {
  const tell = (t) => { $('dlsay').textContent = t; if (!$('info').hidden) $('info-s').textContent = t; };   // said in the open window too, which covers the head
  if (saver) { try { await saver.save({ filename, data }); tell('Saved as ' + filename + '.'); } catch (err) { tell(err && err.code === 'declined' ? 'Not saved: you said no.' : err && err.code === 'host_unavailable' ? 'This app cannot save files. Open the page in a browser to save it.' : 'The file could not be saved here.'); } return; }
  if (window.claude && window.claude.use) { tell('Saving is not ready in this view yet. Try again in a moment.'); return; }
  const a = document.createElement('a'), url = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type })); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); tell('Saved as ' + filename + '.');
}
const upVars = (k) => UP.colours.map((c, i) => '--u' + i + ':' + (UP.keep && KF ? wornBy(k, i) : $('slides').style.getPropertyValue('--u' + i))).join(';');
function pageSvg(k, withDefs) { const svg = holders[k].firstChild.cloneNode(true); svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); svg.removeAttribute('role'); if (!svg.getAttribute('font-family')) svg.setAttribute('font-family', FONTS[state.font]);
  if (holders[k].dataset.up) svg.setAttribute('style', upVars(k));
  if (withDefs) { const d = document.createElementNS('http://www.w3.org/2000/svg', 'defs'); d.innerHTML = $('defs').innerHTML; svg.insertBefore(d, svg.firstChild); const st = document.createElementNS('http://www.w3.org/2000/svg', 'style'); st.textContent = FONTCSS; svg.insertBefore(st, svg.firstChild); }
  return svg; }
// a page for the web: its words for who cannot see it, its tiles as links, its items marked where it builds up
const SNS = 'http://www.w3.org/2000/svg';
function webPage(k, ks) { const svg = pageSvg(k, false), links = svg.querySelectorAll('[data-go]'); svg.setAttribute('aria-label', altOf(k)); svg.setAttribute('role', links.length ? 'group' : 'img'); if (isBuilt(k) && !isUp(k)) itemsOn(svg).forEach((g) => g.classList.add('it'));
  links.forEach((g) => { const i = ks.indexOf(g.getAttribute('data-go')), a = document.createElementNS(SNS, 'a'); if (i < 0) return; a.setAttribute('href', '#page-' + (i + 1)); a.setAttribute('aria-label', g.getAttribute('data-go') === 'menu' ? 'Back to the menu' : 'Go to ' + PAGE[ks[i]]); while (g.firstChild) a.appendChild(g.firstChild); g.appendChild(a); }); return svg.outerHTML; }
const WEBCSS = 'section.bu{cursor:pointer}.it{transition:opacity .3s}.it.off{opacity:0;visibility:hidden}.it.dim{opacity:.4}.it.on{opacity:1}.nx,.m{position:absolute;right:12px;bottom:12px;height:28px;padding:0 12px;border-radius:9px;border:1px solid rgba(128,128,128,.5);background:rgba(128,128,128,.25);color:inherit;font:500 13px/28px system-ui,sans-serif;cursor:pointer;text-decoration:none}.m{right:auto;bottom:auto;left:12px;top:12px}@media (max-width:600px){.nx{right:4px;bottom:4px;height:20px;padding:0 7px;font-size:10px;line-height:18px}}@media print{.it{opacity:1!important;visibility:visible!important}.nx,#f{display:none}}';
// a press on a page, or the arrow keys: the next item, the one just shown lit; after the last one all of them
const WEBJS = ';(function(){var all=[].slice.call(document.querySelectorAll("section"));function items(s){return [].slice.call(s.querySelectorAll(".d .it")).map(function(g,i){return [g,s.querySelectorAll(".l .it")[i]]})}function show(s,n){var q=items(s);n=Math.max(1,Math.min(q.length+1,n));s.setAttribute("data-at",n);q.forEach(function(p,i){p.forEach(function(g){if(g){g.classList.toggle("off",i>=n);g.classList.toggle("dim",n<=q.length&&i<n-1);g.classList.toggle("on",n<=q.length&&i===n-1)}})});s.querySelector(".nx").textContent=n>q.length?"All "+q.length:n+" / "+q.length+" \u203a"}function at(s){return +s.getAttribute("data-at")}'
  + 'all.forEach(function(s){if(s.className!=="bu")return;var b=document.createElement("button");b.type="button";b.className="nx";b.setAttribute("aria-label","Next item");s.appendChild(b);show(s,1);s.addEventListener("click",function(e){if(e.target.closest("a"))return;show(s,at(s)>items(s).length?1:at(s)+1)})});'
  + 'addEventListener("keydown",function(e){var d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!d)return;var best=0,cur=0;all.forEach(function(s,i){var r=s.getBoundingClientRect(),v=Math.min(r.bottom,innerHeight)-Math.max(r.top,0);if(v>best+1){best=v;cur=i}});var s=all[cur];e.preventDefault();if(s.className==="bu"&&(d>0?at(s)<=items(s).length:at(s)>1)){show(s,at(s)+d);return}var t=all[cur+d];if(t)t.scrollIntoView({block:"center"})})})()';
$('dlHtml').addEventListener('click', () => { const ks = deckAll(); if (!ks.length) { $('dlsay').textContent = 'There is no page to save yet.'; return; }
  rest(); const grab = () => ({ defs: $('defs').innerHTML, pages: ks.map((k) => webPage(k, ks)), bg: rule(state).gr1 }), menuAt = ks.indexOf('menu'), homes = menuAt < 0 ? [] : menuTiles(state.pages).map((x) => x.k), ups = ks.filter((k) => isBuilt(k) && !isUp(k));
  const one = keptOn(), here = grab(), was = one ? (lum(keptGround()) < 0.25 ? 10 : 90) : state.light; let twin = { defs: '', pages: ks.map(() => ''), bg: '' }; if (!one) { state.light = flip(was); paint(); twin = grab(); state.light = was; paint(); } else here.bg = keptGround();   // a kept file has the one face it wears now
  const pre = (t) => t.replace(/\bid="/g, 'id="L-').replace(/url\(#/g, 'url(#L-').replace(/href="#/g, 'href="#L-').replace(/href="#L-page-/g, 'href="#page-'), dark = was < 50 ? here : twin, light = was < 50 ? twin : here;
  save('template-deck.html', '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + esc(state.title || 'Template deck') + '</title><style>' + FONTCSS
    + 'html,body{margin:0}body{display:grid;gap:24px;justify-items:center;padding:24px;transition:background .3s}body.dark{background:' + dark.bg + '}body.light{background:' + light.bg + '}body.dark .l,body.light .d{display:none}section{width:min(100%,1280px);position:relative;scroll-margin:12px}html{scroll-behavior:smooth}@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.it{transition:none!important}}a:focus-visible{outline:3px solid currentColor}' + (ups.length || homes.some((k) => holders[k].dataset.up) ? WEBCSS : '') + 'svg{display:block;width:100%;height:auto;border-radius:9px}'
    + '#f{position:fixed;top:12px;right:12px;z-index:2;height:32px;padding:0 14px;border-radius:9px;border:1px solid rgba(128,128,128,.5);background:rgba(128,128,128,.25);color:inherit;font:500 14px system-ui,sans-serif;cursor:pointer}body.dark{color:#fff}body.light{color:#222}</style></head><body class="' + (was < 50 ? 'dark' : 'light') + '">'
    + (one ? '' : '<button id="f" type="button">Light or dark</button>') + '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + (one ? here.defs : dark.defs + pre(light.defs)) + '</defs></svg>\n' + ks.map((k, i) => '<section id="page-' + (i + 1) + '"' + (ups.indexOf(k) >= 0 ? ' class="bu"' : '') + '>' + (holders[k].dataset.up && homes.indexOf(k) >= 0 ? '<a class="m" href="#page-' + (menuAt + 1) + '">\u2039 Menu</a>' : '') + (one ? '<div class="' + (was < 50 ? 'd' : 'l') + '">' + here.pages[i] + '</div>' : '<div class="d">' + dark.pages[i] + '</div><div class="l">' + pre(light.pages[i]) + '</div>') + '</section>').join('\n') + (one ? '\n<p style="margin:0;font:14px/1.5 system-ui,sans-serif">' + KDRAW + '</p>' : '')
    + '\n<script>' + (one ? '' : 'document.getElementById("f").onclick=function(){var b=document.body;b.className=b.className==="dark"?"light":"dark"}') + (ups.length ? WEBJS : '') + '<\/script></body></html>\n', 'text/html').then(() => { if (one && /^Saved/.test($('dlsay').textContent)) $('dlsay').textContent += ' ' + KDRAW; }); });
// a presentation document holds every thing of a page as a shape or a text of its own (studio.js), so that it can be edited,
// in Madav Studio too; a page that holds what no shape can say is saved as a picture
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return (u) => { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = t[(c ^ u[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }; })();
function zip(files) { const te = new TextEncoder(), parts = [], cd = []; let off = 0;
  files.forEach(([name, data]) => { const nm = te.encode(name), u = typeof data === 'string' ? te.encode(data) : data, crc = CRC(u), h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(8, 0, true); h.setUint32(14, crc, true); h.setUint32(18, u.length, true); h.setUint32(22, u.length, true); h.setUint16(26, nm.length, true);
    const c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint32(16, crc, true); c.setUint32(20, u.length, true); c.setUint32(24, u.length, true); c.setUint16(28, nm.length, true); c.setUint32(42, off, true);
    parts.push(new Uint8Array(h.buffer), nm, u); cd.push(new Uint8Array(c.buffer), nm); off += 30 + nm.length + u.length; });
  const size = cd.reduce((a, b) => a + b.length, 0), e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
  return new Blob(parts.concat(cd, [new Uint8Array(e.buffer)]), { type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' }); }
function pagePng(k, w, h) { return new Promise((res, rej) => { const svg = pageSvg(k, true); svg.setAttribute('width', w); svg.setAttribute('height', h);
  const img = new Image(); img.onerror = () => rej(new Error('draw'));
  img.onload = () => { try { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.getContext('2d').drawImage(img, 0, 0, w, h); cv.toBlob((b) => (b ? b.arrayBuffer().then((a) => res(new Uint8Array(a))) : rej(new Error('picture'))), 'image/jpeg', 0.92); } catch (err) { rej(err); } };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg)); }); }
const X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', NSA = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"', REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/';
const rels = (l) => X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + l.map(([id, t, target]) => '<Relationship Id="' + id + '" Type="' + REL + t + '" Target="' + target + '"/>').join('') + '</Relationships>';
const TREE0 = '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>';
$('dlPptx').addEventListener('click', async () => { if (keptOn()) { await saveKept(); return; } const ks = deckAll(); if (!ks.length) { $('dlsay').textContent = 'There is no page to save yet.'; return; }
  rest(); $('dlsay').textContent = 'Drawing ' + ks.length + ' pages\u2026';
  try { const W = FMT[state.fmt][0], H = FMT[state.fmt][1], cx = 12192000, cy = Math.round(cx * H / W), pw = 1920, phh = Math.round(pw * H / W), pics = [], made = [];
    for (const k of ks) { const g = carry(holders[k].firstChild, W / (cx / 914400), 400); if (asPicture(g.left)) { pics.push(await pagePng(k, pw, phh)); made.push(null); } else { pics.push(null); made.push(g); } }
    const fill3 = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', ln3 = '<a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>', ef3 = '<a:effectStyle><a:effectLst/></a:effectStyle>';
    const theme = X + '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Template engine"><a:themeElements><a:clrScheme name="Template engine"><a:dk1><a:srgbClr val="171512"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="26221A"/></a:dk2><a:lt2><a:srgbClr val="FCFBF8"/></a:lt2>'
      + [state.c1, state.c2, '#06AEFE', '#D95926', '#199E70', '#C98500'].map((c, i) => '<a:accent' + (i + 1) + '><a:srgbClr val="' + c.slice(1).toUpperCase() + '"/></a:accent' + (i + 1) + '>').join('') + '<a:hlink><a:srgbClr val="06AEFE"/></a:hlink><a:folHlink><a:srgbClr val="058BCB"/></a:folHlink></a:clrScheme>'
      + '<a:fontScheme name="Template engine"><a:majorFont><a:latin typeface="Calibri Light"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme>'
      + '<a:fmtScheme name="Template engine"><a:fillStyleLst>' + fill3 + fill3 + fill3 + '</a:fillStyleLst><a:lnStyleLst>' + ln3 + ln3 + ln3 + '</a:lnStyleLst><a:effectStyleLst>' + ef3 + ef3 + ef3 + '</a:effectStyleLst><a:bgFillStyleLst>' + fill3 + fill3 + fill3 + '</a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>';
    const files = [['[Content_Types].xml', X + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="jpg" ContentType="image/jpeg"/><Default Extension="png" ContentType="image/png"/><Default Extension="gif" ContentType="image/gif"/><Default Extension="webp" ContentType="image/webp"/>'
        + '<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>'
        + ks.map((_, i) => '<Override PartName="/ppt/slides/slide' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>').join('') + '</Types>'],
      ['_rels/.rels', rels([['rId1', 'officeDocument', 'ppt/presentation.xml']])],
      ['ppt/presentation.xml', X + '<p:presentation ' + NSA + '><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>' + ks.map((_, i) => '<p:sldId id="' + (256 + i) + '" r:id="rId' + (i + 3) + '"/>').join('') + '</p:sldIdLst><p:sldSz cx="' + cx + '" cy="' + cy + '"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>'],
      ['ppt/_rels/presentation.xml.rels', rels([['rId1', 'slideMaster', 'slideMasters/slideMaster1.xml'], ['rId2', 'theme', 'theme/theme1.xml'], ['rIdE', 'customXml', '../customXml/item1.xml']].concat(ks.map((_, i) => ['rId' + (i + 3), 'slide', 'slides/slide' + (i + 1) + '.xml'])))],
      ['ppt/theme/theme1.xml', theme], ['customXml/item1.xml', X + '<engine xmlns="urn:template-engine-mock">' + esc(saidState()) + '</engine>'],   // how the deck was made, for the way back
      ['ppt/slideMasters/slideMaster1.xml', X + '<p:sldMaster ' + NSA + '><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="171512"/></a:solidFill><a:effectLst/></p:bgPr></p:bg><p:spTree>' + TREE0 + '</p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst></p:sldMaster>'],
      ['ppt/slideMasters/_rels/slideMaster1.xml.rels', rels([['rId1', 'slideLayout', '../slideLayouts/slideLayout1.xml'], ['rId2', 'theme', '../theme/theme1.xml']])],
      ['ppt/slideLayouts/slideLayout1.xml', X + '<p:sldLayout ' + NSA + ' type="blank" preserve="1"><p:cSld name="Blank"><p:spTree>' + TREE0 + '</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>'],
      ['ppt/slideLayouts/_rels/slideLayout1.xml.rels', rels([['rId1', 'slideMaster', '../slideMasters/slideMaster1.xml']])]];
    const bytes = (b64) => { const bin = atob(b64), out = new Uint8Array(bin.length); for (let j = 0; j < bin.length; j++) out[j] = bin.charCodeAt(j); return out; };
    ks.forEach((k, i) => { const n = i + 1, media = [], rel = [['rId1', 'slideLayout', '../slideLayouts/slideLayout1.xml']], says = altOf(k); let body, moves = '';
      const to = (page) => { const j = ks.indexOf(page), id = 'rIdJ' + (j + 1); if (j < 0) return ''; if (!rel.some((r) => r[0] === id)) rel.push([id, 'slide', 'slide' + (j + 1) + '.xml']); return id; };
      if (made[i]) { body = shapesXml(made[i].objs, media, says, to); if (isBuilt(k)) moves = buildXml(made[i].objs); media.forEach((m, j) => { const name = 'image' + n + '-' + (j + 1) + '.' + m.ext; rel.push(['rIdM' + (j + 1), 'image', '../media/' + name]); files.push(['ppt/media/' + name, bytes(m.b64)]); }); }
      else { body = '<p:pic><p:nvPicPr><p:cNvPr id="2" name="' + esc(PAGE[k]) + '" descr="' + esc(says) + '"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="rId2"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>';
        rel.push(['rId2', 'image', '../media/image' + n + '.jpg']); files.push(['ppt/media/image' + n + '.jpg', pics[i]]); }
      files.push(['ppt/slides/slide' + n + '.xml', X + '<p:sld ' + NSA + '><p:cSld><p:spTree>' + TREE0 + body + '</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>' + moves + '</p:sld>'], ['ppt/slides/_rels/slide' + n + '.xml.rels', rels(rel)]); });
    window.lastDeck = made.map((g, i) => ({ key: ks[i], n: g ? g.objs.length : 1, picture: g ? 0 : 1, items: g && isBuilt(ks[i]) ? new Set(g.objs.map((o) => o.item).filter((x) => x !== undefined)).size : 0, jumps: g ? new Set(g.objs.map((o) => o.go).filter(Boolean)).size : 0 }));
    rememberSaved(); await save('template-deck.pptx', zip(files), ''); const np = made.filter((g) => !g).length; if (np) $('dlsay').textContent += ' ' + np + (np === 1 ? ' page is a picture.' : ' pages are pictures.'); if (made.some((g) => g && g.left['the ground of dots, left out'])) $('dlsay').textContent += ' Without the ground of dots.';
  } catch (err) { $('dlsay').textContent = 'The presentation could not be drawn in this browser. The HTML page still can be saved.'; }
});

// ---- the presentation's own face, in one press: one template, two faces worked out from the same colours
$('pface').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && (b.dataset.v === 'dark') !== (E('light') < 50)) set({ light: flip(E('light')) }); });

// ---- a small window for what is read, not chosen
let infoDl = null;
function info(title, sub, html, dlWord, dlFn) { $('info-t').textContent = title; $('info-s').textContent = sub; $('info-b').innerHTML = html; infoDl = dlFn || null; $('info-dl').hidden = !dlFn; $('info-dl').textContent = dlWord || ''; $('info').hidden = false; $('info-no').focus(); }
$('info-no').addEventListener('click', () => { $('info').hidden = true; });
$('info-dl').addEventListener('click', () => { if (infoDl) infoDl(); });
$('info').addEventListener('click', (e) => { if (e.target === $('info')) $('info').hidden = true; });

// ---- Start: a deck from anything. Simple rules stand in for the model that would read it.
const DECKW = { sales: 'sales customer lead pipeline deal offer revenue', finance: 'finance budget cost profit cash spend margin', supply: 'supply chain stock warehouse delivery ship logistics', growth: 'growth grow scale market expand launch', metrics: 'kpi metric figure number result performance' };
function fromAnything(text) {
  const lines = text.split(/\n+|\.\s+/).map((x) => x.trim()).filter(Boolean); if (!lines.length) return 'Give me a few lines first.';
  const low = text.toLowerCase(), figs = [], pts = []; let title = '';
  lines.forEach((l) => { const m = /^[-*\u2022\s]*(.{2,30}?)\s*[:=,\t]\s*(-?[\d.]+)\s*%?$/.exec(l); if (m) figs.push([m[1], m[2]]); else if (!title) title = l.replace(/^#+\s*/, ''); else pts.push(l.replace(/^[-*\u2022\d.)\s]+/, '')); });
  const hits = (k) => DECKW[k].split(' ').filter((w) => low.indexOf(w) >= 0).length, best = Object.keys(DECKW).sort((a, b) => hits(b) - hits(a))[0], kind = hits(best) ? best : 'metrics', d = Object.assign({}, PRESETS.deckseg[kind]), pages = d.pages; delete d.pages;
  const short = pts.length >= 2 && pts.length <= NMAX && pts.every((x) => x.split(' ').length <= 3);
  Object.assign(d, { title: title.slice(0, 60), points: pts.slice(0, 48).join('\n'), heads: 1, stat: '' }, short ? { steps: pts.join(',') } : {}, figs.length >= 2 ? { nums: figs.slice(0, NMAX).map((f) => f[0] + ': ' + f[1]).join(', '), table: figs.slice(0, NMAX).map((f) => f[0] + ', ' + f[1]).join('\n') } : {});
  $('story').value = [d.title].concat(pts.slice(0, 48)).join('\n'); if (d.nums) { $('nums').value = d.nums; $('table').value = d.table; }
  setPages(pages, d);
  return 'Read: ' + (title ? 'a title, ' : '') + pts.length + ' points and ' + figs.length + ' figures. It reads like a ' + kind + ' deck, so those pages were chosen and the headlines written.';
}
$('anygo').addEventListener('click', () => { $('anytx').textContent = fromAnything($('any').value); });
$('anyfile').addEventListener('change', (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; const r = new FileReader(); r.onload = () => { $('any').value = String(r.result).slice(0, 4000); $('anydroptx').textContent = safe(f.name); $('anytx').textContent = fromAnything($('any').value); }; r.onerror = () => { $('anytx').textContent = 'This file could not be read.'; }; r.readAsText(f); });
$('speak').addEventListener('click', () => { const R = window.SpeechRecognition || window.webkitSpeechRecognition, say = (t) => { $('anytx').textContent = t; }; if (!R) { say('This browser cannot listen. Type or paste instead.'); return; }
  try { const r = new R(); r.lang = 'en-US'; r.onresult = (e) => { $('any').value = Array.from(e.results).map((x) => x[0].transcript).join('. ').replace(/,? (and )?then /g, '\n'); say(fromAnything($('any').value)); }; r.onerror = () => say('The microphone is not allowed in this view. Type or paste instead.'); r.start(); say('Listening\u2026 say your title, then your points.'); } catch (err) { say('The microphone is not allowed in this view. Type or paste instead.'); } });
const ORDERS = { problem: ['cover', 'menu', 'agenda', 'statement', 'swot', 'metrics', 'big', 'figures', 'then', 'finance', 'table', 'compare', 'process', 'roadmap', 'next', 'scan', 'closing', 'questions'], before: ['cover', 'menu', 'agenda', 'timeline', 'then', 'metrics', 'big', 'figures', 'journey', 'process', 'growth', 'roadmap', 'next', 'scan', 'closing', 'questions'],
  acts: ['cover', 'menu', 'agenda', 'statement', 'divider', 'process', 'timeline', 'big', 'figures', 'then', 'metrics', 'growth', 'compare', 'next', 'team', 'scan', 'closing', 'questions'] };
$('story3').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (keptOn()) { keptStory(b.dataset.v); return; } const o = ORDERS[b.dataset.v], l = deckOf(), at = (k) => { const i = o.indexOf(k); return i < 0 ? o.indexOf('next') - 0.5 : i; };
  if (b.dataset.v === 'problem' && l.indexOf('statement') < 0) l.push('statement'); setPages(l.map((k, i) => [k, at(k), i]).sort((x, y) => x[1] - y[1] || x[2] - y[2]).map((x) => x[0]).join(','));
  $('story3tx').textContent = { problem: 'The problem first, then the proof, then your answer and what happens next.', before: 'How it was, what changed, and where it leads.', acts: 'Set the scene, build the case, and close with what to do.' }[b.dataset.v]; });
function sheetChanged() { const base = state.nums.trim() ? state.nums : 'Revenue: 120, Customers: 340, Growth: 56, Orders: 88';
  const out = base.split(/[,;\n]+/).map((x) => { const m = /^\s*(?:(.*?)\s*[:=]\s*)?(-?[\d.]+)\s*%?\s*$/.exec(x); return m ? (m[1] ? m[1] + ': ' : '') + Math.max(1, Math.round(+m[2] * (0.85 + Math.random() * 0.4))) : x.trim(); }).join(', ');
  $('nums').value = out; set({ nums: out }); return out.split(',').length; }
$('sheetchg').addEventListener('click', () => { if (keptOn()) { if (!keptSheet()) $('sheettx').textContent = 'No figure found on your slides.'; return; } $('sheettx').textContent = 'The sheet changed: ' + sheetChanged() + ' figures were set anew on every page that shows them. (The mock made the new numbers up.)'; });
$('schednow').addEventListener('click', () => { if (keptOn()) { const k = keptSheet(); $('schedtx').textContent = k ? 'The next one is made: ' + many1(k, 'place') + ' with new figures, made up by the mock. The PowerPoint tile gives the copy; your own file stays as it is.' : 'No figure found on your slides: there is nothing to make anew.'; return; } const n = sheetChanged(); $('schedtx').textContent = 'The next deck is made: ' + n + ' figures are new, and the design and the pages are as you left them.'; });
$('ever').addEventListener('input', (e) => { const ws = e.target.value.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 2), seen = {}, out = [];
  const src = Object.keys(DECKS).filter((k) => k !== 'all').map((k) => [k[0].toUpperCase() + k.slice(1) + ' deck', DECKS[k][0]]).concat(Object.keys(PRESETS.kits).map((k) => [k[0].toUpperCase() + k.slice(1) + ' kit', PRESETS.kits[k].pages]), decks.map((d) => [d.name, d.pages]));
  src.forEach(([nm, pages]) => pages.split(',').forEach((k) => { if (seen[k] || !PAGE[k]) return; const hay = (PAGE[k] + ' ' + (NEED[k] || '')).toLowerCase(); if (ws.some((w) => hay.indexOf(w) >= 0)) { seen[k] = 1; out.push([k, nm]); } }));
  const inFile = keptFind(e.target.value); $('everres').innerHTML = inFile + (!ws.length || (inFile && !out.length) ? '' : out.length ? out.slice(0, 6).map(([k, nm]) => '<button type="button" class="at-press at-chip" data-add="' + k + '">' + PAGE[k] + ' \u00b7 in ' + safe(nm) + '</button>').join('') : '<span class="at-quiet">No page of yours fits these words.</span>'); });

// ---- Designs: packs for a season or an event
const PACKS = { newyear: { c1: '#f5c542', c2: '#7c4dff', light: 8, vivid: 80, pat: 'dots', look: 'glass', shape: 'circle', frame: 'orbit' }, spring: { c1: '#5bbf6a', c2: '#f59ac0', light: 93, vivid: 60, pat: 'waves', look: 'soft', shape: 'blob', frame: 'clean' },
  fair: { c1: '#ff6a3d', c2: '#1f6feb', light: 12, vivid: 90, pat: 'circuit', look: 'bold', shape: 'sharp', frame: 'band' }, yearend: { c1: '#c9a227', c2: '#8b1e3f', light: 10, vivid: 45, pat: 'map', look: 'glass', shape: 'round', frame: 'frame' } };
$('packs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const p = Object.assign({}, PACKS[b.dataset.v]); if (state.brandLock) { delete p.c1; delete p.c2; } set(p); });

// ---- Create: the icon library, and a picture drawn in the person's colours
let gridStyle = 'line';
function iconGrid() { gridStyle = state.icon; const q = $('icq').value.toLowerCase().trim(); $('icgrid').innerHTML = Object.keys(ICONS).filter((k) => k !== 'tick' && (!q || k.indexOf(q) >= 0 || (CALLS[k] || '').indexOf(q) >= 0)).map((k) => '<button type="button" class="icon-btn at-press" data-ic="' + k + '" title="' + k + '" aria-label="' + k + '">' + iconSvg(k, state.icon) + '</button>').join('') || '<span class="at-quiet">No icon for this word yet.</span>'; }
$('icq').addEventListener('input', iconGrid); iconGrid();
$('icgrid').addEventListener('click', (e) => { const b = e.target.closest('[data-ic]'); if (!b) return; const l = state.words.split(',').map((x) => x.trim()).filter(Boolean); l.push(b.dataset.ic); $('words').value = l.join(', '); set({ words: l.join(', ') }); });
$('drawpic').addEventListener('click', () => { const P = rule(state), f = P.set(5);
  photoUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><rect width="240" height="240" fill="' + P.gr1 + '"/><circle cx="80" cy="90" r="90" fill="' + f[0].a + '"/><circle cx="180" cy="170" r="80" fill="' + f[4].a + '" fill-opacity="0.85"/><circle cx="150" cy="70" r="44" fill="' + f[2].a + '" fill-opacity="0.9"/><path d="M0 200q60-50 120-10t120-20v70H0z" fill="#fff" fill-opacity="0.35"/></svg>');
  if (deckOf().indexOf('profile') < 0) addPage('profile'); else paint(); });

// ---- Coach: mend everything, a better page, notes, and the same content in other forms
$('mendall').addEventListener('click', () => { for (let i = 0; i < 8; i++) { const x = healthNow.find((h) => h[2] && (!keptOn() || h[2] === 'colours')); if (!x) break; MEND[x[2]](); } });
const SHAPES = ['ribbon', 'sharp', 'round', 'circle', 'hex', 'blob'], LOOKS = ['soft', 'bold', 'glass', 'neon'], nextOf = (l, v) => l[(l.indexOf(v) + 1) % l.length];
$('better').addEventListener('click', () => { if (keptOn() && (onSlide() >= 0 || !paged())) { keptBetter(); return; } const ks = deckOf().filter((k) => !/^[udb]\d+$/.test(k) && !locked(k)), k = ks.indexOf(state.sel) >= 0 ? state.sel : ks.find((x) => LAYS[x]) || ks[0]; if (!k) return;
  const lk = LAYS[k], cur = Object.assign({}, state, state.over[k] || {});
  wallList = [{ frame: 'frame', headS: 'centre' }, { shape: nextOf(SHAPES, cur.shape), frame: 'band', headS: 'bar' }, { look: nextOf(LOOKS, cur.look), shape: nextOf(SHAPES, nextOf(SHAPES, cur.shape)), frame: 'orbit', headS: 'left' }].map((v, i) => Object.assign({ page: k }, v, lk ? { lay: (state[lk] + i + 1) % LMAX[lk] } : {}));
  $('wall-t').textContent = 'Three stronger versions of "' + PAGE[k] + '"';
  $('wall-b').innerHTML = wallList.map((v, i) => { const s2 = Object.assign({}, cur, v, lk ? { [lk]: v.lay } : {}); return '<button type="button" class="at-box at-press wallpick" data-k="' + i + '"><svg viewBox="0 0 960 540" font-family="' + FONTS[state.font] + '" aria-label="Version ' + (i + 1) + '">' + slides(rule(s2), s2).pages[k][1] + '</svg></button>'; }).join('');
  $('wall').hidden = false; $('wall-no').focus(); });
const NOTE = { menu: [10, 'Ask where they want to begin, and press that tile. "Menu" on a page brings you back.'], scan: [15, 'Leave the code up until everybody has it.'], cover: [20, 'Open with the title, and say in one sentence why the people in the room should care.'], agenda: [25, 'Name the points. Do not explain them yet.'], closing: [20, 'Say the one thing to remember, then what you ask of them.'], questions: [120, 'Repeat each question before you answer it.'],
  Steps: [60, 'Walk through the steps in order. Stop at the one that matters most and say why.'], Numbers: [50, 'Say the biggest figure first, then what it means for the people in the room.'], Frameworks: [60, 'Explain how to read the picture before you say what it shows.'], People: [30, 'One sentence a person: what they bring.'], Approved: [20, 'Say it as it stands: the company approved these words.'], Explain: [40, 'Say the message of the page, then give one example.'] };
$('notes').addEventListener('click', () => { const ks = deckAll(); let tot = 0;
  const rows = ks.map((k, i) => { const x = noteOf(k); tot += x[0]; return '<div class="line"><span class="at-chip">' + (i + 1) + '</span><span class="grow"><b>' + esc(nameOf(k)) + '</b> \u00b7 ' + x[0] + ' seconds<br><span class="at-quiet">' + esc(x[1]) + '</span></span></div>'; }).join('');
  info('Speaker notes and a rehearsal', 'About ' + Math.max(1, Math.round(tot / 60)) + ' minutes for ' + ks.length + ' pages. Simple rules wrote these; a model would write them from your own words.', rows + '<p class="at-field-l">Questions you may be asked</p>' + ['What does it cost, and when does it pay back?', 'What happens if the first step slips?', 'Who owns each step?'].map((q) => '<p class="at-quiet">' + q + '</p>').join('')); });
const noteOf = (k) => (keptOn() && isUp(k) ? keptNote(+k.slice(1) - 1) : NOTE[baseOf(k)] || NOTE[groupOf(k)] || NOTE.Explain), nameOf = (k) => (keptOn() && isUp(k) ? slideName(+k.slice(1) - 1) : PAGE[k]);
let filmT = null;
function endFilm() { clearTimeout(filmT); $('filmv').hidden = true; }
function film(i) { const ks = deckAll(); if (i >= ks.length) { endFilm(); return; } const src = holders[ks[i]].firstChild, f = $('film-s'), v = $('filmv');
  f.setAttribute('viewBox', src.getAttribute('viewBox')); f.setAttribute('font-family', src.getAttribute('font-family') || ''); if (holders[ks[i]].dataset.up) f.setAttribute('style', upVars(ks[i])); else f.removeAttribute('style'); f.innerHTML = src.innerHTML;
  $('film-n').textContent = (i + 1) + ' / ' + ks.length + ' \u00b7 press anywhere to stop' + (keptOn() && isUp(ks[i]) ? ' \u00b7 the mock\u2019s own drawing' : ''); v.classList.remove('play'); void v.offsetWidth; if ((E('motion') || 'none') !== 'none') v.classList.add('play'); filmT = setTimeout(() => film(i + 1), 2800); }
$('film').addEventListener('click', () => { if (!deckOf().length) return; rest(); $('filmv').hidden = false; $('filmv').style.setProperty('--an', E('motion') === 'draw' ? 'fade' : E('motion') || 'none'); film(0); });
$('filmv').addEventListener('click', endFilm);
window.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!$('filmv').hidden) endFilm(); if (!$('info').hidden) $('info').hidden = true; });
$('poster').addEventListener('click', () => { if (keptOn()) { keptPoster(); return; } const ks = deckOf(), S = slides(rule(state), Object.assign({}, state, { _bare: 1, fmt: 'wide' })), pickOf = (g) => ks.find((k) => g.indexOf(groupOf(k)) >= 0 && S.pages[k]);
  const three = ['cover', pickOf(['Steps', 'Frameworks']), pickOf(['Numbers'])].filter((k) => k && S.pages[k]), H = three.length * 540;
  const make = (style) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 ' + H + '" font-family="' + FONTS[state.font] + '">' + style + '<defs>' + $('defs').innerHTML + '</defs><rect width="960" height="' + H + '" fill="url(#gbg)"/>' + three.map((k, i) => '<g transform="translate(0 ' + i * 540 + ')">' + S.deco + S.pages[k][1] + '</g>').join('') + '</svg>';
  info('A one-page summary', three.length + ' pages of your deck on one tall page, in the same design and colours.', make(''), 'Download it as a picture', () => save('template-summary.svg', make('<style>' + FONTCSS + '</style>'), 'image/svg+xml')); });
$('social').addEventListener('click', () => { if (keptOn()) { keptPosts(); return; } baseDeck = state.pages; set({ fmt: 'square', len: 'short', pages: byLen(state.pages, 'short') }); $('dlsay').textContent = 'Your deck is now five square pages for social media. Format and length are under Pages.'; });

// ---- in front of people: a menu, item by item, a code to scan, a handout, words for every picture
let drawnLast = null; const stepAt = {};   // how many items of a page are shown now; none: the page stands whole
const groupsOn = (k) => { const svg = holders[k].firstChild; if (!(keptOn() && isUp(k))) return itemsOn(svg).map((g) => [g]); const l = []; svg.querySelectorAll('g.mv[data-item]').forEach((g) => { (l[+g.dataset.item] = l[+g.dataset.item] || []).push(g); }); return l.filter(Boolean); };   // on a slide of his, the things of one item stand apart in the drawing
const ownBuild = (k) => { const w = KF.R[+k.slice(1) - 1]; return [dzOf(+k.slice(1) - 1).build, w && w.R]; }, canBuild = (k) => keptOn() && isUp(k) ? !(ownBuild(k)[1] && ownBuild(k)[1].moves) : k !== 'menu' && !(baseOf(k) !== k && ZOOM[baseOf(k)]) && !!holders[k] && itemsOn(holders[k].firstChild).length > 1;
const isBuilt = (k) => { if (keptOn() && isUp(k)) { const [on, R] = ownBuild(k); return !!on && !!R && R.items > 1; } const b = state.built[baseOf(k)]; return !!(b === undefined ? state.build : b) && canBuild(k); };
function applyBuild(k) { const h = holders[k], bar = h.querySelector('[data-bar]'), on = isBuilt(k), its = on ? groupsOn(k) : [], q = on ? Math.min(stepAt[k] || 0, its.length) : 0; bar.hidden = !on; if (!on) return;
  its.forEach((gs, i) => gs.forEach((g) => { g.classList.toggle('b-off', q > 0 && i >= q); g.classList.toggle('b-dim', q > 0 && i < q - 1 && !(keptOn() && isUp(k))); g.classList.toggle('b-on', i === q - 1); }));
  bar.querySelector('[data-bnext]').textContent = !q ? 'Play' : q < its.length ? 'Next' : 'Show all'; bar.querySelector('[data-bback]').hidden = !q; bar.querySelector('span').textContent = q ? q + ' of ' + its.length : its.length + ' items, one a press'; }
// every page whole again, before it is saved or played
function rest() { const ks = Object.keys(stepAt); if (!ks.length) return; ks.forEach((k) => delete stepAt[k]); paint(); }
$('build').addEventListener('click', () => { Object.keys(stepAt).forEach((k) => delete stepAt[k]); if (keptOn()) { set({ build: E('build') ? 0 : 1 }); return; } set({ build: state.build ? 0 : 1, built: {} }); });
$('link').addEventListener('input', (e) => { const first = !webOf(state.link).ok && webOf(e.target.value).ok; set({ link: e.target.value.slice(0, 300) }); if (first && deckOf().indexOf('scan') < 0) addPage('scan'); });
$('menuadd').addEventListener('click', () => { if (deckOf().indexOf('menu') < 0) addPage('menu'); holders.menu.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
function inFront(S) { drawnLast = S; const l = deckOf(), ends = l.filter((k) => k === 'closing' || k === 'questions').length; press($('build'), E('build')); $('y-build').textContent = allPages.filter(isBuilt).length ? allPages.filter(isBuilt).length + ' pages' : 'Off';
  if (document.activeElement !== $('link')) $('link').value = state.link;
  const short = 'Shorten the address: this one is too long for the code.', w = S.code === 'ok' ? 'Ready. ' + (state.linkAt && !ends ? 'Your deck has no closing page yet.' : state.linkAt && scanCode(webOf(state.link).full).v > 3 ? 'A shorter address reads better in the small code.' : '') : S.code === 'long' ? short : S.code === 'no' ? 'Not a web address yet.' : 'Type it, and the page is added.'; $('linktx').textContent = w; $('y-link').textContent = S.code === 'ok' ? 'On' : 'None';
  holders.scan.querySelector('[data-hint]').textContent = S.code === 'ok' ? '' : S.code === 'long' ? short : 'Type the address under Create.'; holders.scan.querySelector('[data-hint]').hidden = S.code === 'ok';
  holders.menu.querySelector('[data-hint]').textContent = 'Press a tile. HTML and PowerPoint keep the jumps, Madav Studio drops them.'; $('y-alt').textContent = state.alt ? 'Shown' : 'In the files'; }

// one sentence that says what a page shows, by rule: its kind and its words. 200 letters at most: what Madav Studio keeps.
function listed(l, most = 5) { const q = l.map((x) => cut(String(x).trim(), 40)), a = q.length > most ? q.slice(0, most - 1).concat([q.length - most + 1 + ' more']) : q; return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
function altOf(k, S0) { const S = S0 || drawnLast, s = state, b = baseOf(k), part = +k.split('~')[1] || 0, low = (i) => (NUMW[i] || String(i)).toLowerCase(), steps = stepList(s), pts = s.points.split('\n').map((x) => x.trim()).filter(Boolean), n = itemsOf(s), names = Array.from({ length: n }, (_, i) => (steps.length >= 2 ? steps[i] : pts[i]) || '').filter(Boolean);
  const of = names.length ? ': ' + listed(names) + '.' : ', still without names.', done = Array.from({ length: n }, (_, i) => s.stat[i]).filter((x) => x === '2').length, st = done ? ' ' + NUMW[done] + (done === 1 ? ' is' : ' are') + ' done.' : '', figs = figsIn(s.nums), rows = rowsIn(s.table), vr = vsRows(s.vs), lead = (l) => l.reduce((a, x) => (x[1] > a[1] ? x : a), l[0]);
  const fig = (l, most) => (l.length >= 2 ? ': ' + listed(l.slice(0, most).map((x) => (x[0] ? x[0] + ' ' : '') + x[1] + (x[2] || ''))) + '.' : ', with sample figures.'), ap = (x) => listed(apprWords(x).map((q) => q.replace(/[\[\]]/g, '')).slice(1, 4)), bo = bigList(s).find((o) => o[0] === s.big) || bigList(s)[0];
  const says = { cover: () => 'The cover of "' + (s.title.trim() || 'a deck still without a title') + '"' + (divOn(s) ? ', for ' + s.div : '') + '.', menu: () => { const t = menuTiles(s.pages); return 'A menu of ' + low(t.length) + ' tiles, each leading to its pages: ' + listed(t.map((x) => x.name), 9) + '.'; }, divider: () => 'The start of a new section, with its number and its title.',
    agenda: () => (part ? 'The agenda goes on. ' : '') + 'An agenda of ' + low(S.points.length) + ' points' + (S.points.some(Boolean) ? ': ' + listed(S.points.filter(Boolean)) + '.' : '.'), statement: () => 'One strong sentence in large letters, with the name of who said it.', plain: () => 'A heading, and ' + ['one room', 'two rooms', 'a side note and a room', 'nothing else'][s.pv] + (s.pv === 3 ? '.' : ' for words of your own.'), own: () => 'A page put together from ' + listed(s.blocks.split(',').filter((x) => x && x !== 'title')) + '.',
    process: () => (part ? 'Step ' + part + ' of ' + n + (names[part - 1] ? ', ' + names[part - 1] : '') + ', shown large beside the whole process.' : 'A process of ' + low(n) + ' steps drawn as ' + { 0: 'items side by side', 1: 'stairs', 2: 'a cycle', 3: 'a way up a mountain', 4: 'a road', 5: 'a funnel', 6: 'arrows' }[s.lp] + of + st), timeline: () => 'A timeline of ' + low(n) + ' milestones' + of + st, tabs: () => low(n).replace(/^./, (c) => c.toUpperCase()) + ' steps in a list, with one of them explained' + of, next: () => 'The next ' + low(n) + ' steps, each with who and when' + of + st,
    supply: () => 'A supply chain of five stages: source, make, store, ship and deliver.', scene: () => 'A scene with ' + low(n) + ' steps shown as ' + ['houses of a city', 'a network around a hub', 'the screen of a phone'][s.sc] + of, figures: () => 'Figures drawn as ' + (s.lf === 1 ? 'bars' : 'rings') + fig(figs, 12), metrics: () => 'Six key figures on cards' + fig(figs, 6), sales: () => 'A sales funnel of four stages beside three figures' + fig(figs, 3),
    big: () => (bo ? 'One big number: ' + bo[0] + ', ' + bo[1] + (bo[3] ? ', ' + rise(bo[3][0], bo[3][1]) + ' since last time' : '') + '.' : 'One big number, still to be filled in.'), then: () => (vr.length >= 2 ? low(vr.length).replace(/^./, (c) => c.toUpperCase()) + ' figures, then and now: ' + listed(vr.map((r) => r[0] + ' from ' + r[1] + r[3] + ' to ' + r[2] + r[3]), 4) + '.' : 'Figures then and now side by side, with sample figures.'), compare: () => 'Two options side by side, A and B, with three points each.',
    table: () => 'A table of ' + low(tableRows(s).length) + ' rows drawn as ' + ['bars', 'rings', 'rows of small pictures', 'a ranking', 'a line', 'a ring of shares', 'a radar', 'gauges', 'boxes by size', 'a funnel', 'a flow'][s.tv] + fig(rows, 12) + (rows.length > 2 ? ' ' + lead(rows)[0] + ' is the largest.' : ''), map: () => (part ? 'The region ' + (rows.length >= 2 ? rows[part - 1][0] + ', ' + rows[part - 1][1] + (rows[part - 1][2] || '') : part) + ', shown large beside the others.' : 'Regions as tiles, darker where the figure is larger' + fig(rows, 12)),
    finance: () => 'A bridge of five bars from the start amount to the end amount: two rises and one fall.', growth: () => 'A rising curve with ' + low(n) + ' milestones on it' + of, matrix: () => 'Four fields by effort and impact: do first, plan, delegate and drop.', swot: () => 'Four fields: strengths, weaknesses, opportunities and threats.', pyramid: () => 'A pyramid of ' + low(n) + ' levels, from the top' + of, flywheel: () => 'A wheel of ' + low(n) + ' parts, each driving the next' + of, journey: () => 'A customer journey of ' + low(n) + ' stages, with a line for how each one feels' + of,
    lanes: () => low(n).replace(/^./, (c) => c.toUpperCase()) + ' steps in three lanes, one for each who does them' + of, tree: () => 'A decision tree: one question, two that follow, four outcomes.', org: () => 'An organisation chart of ten people on three levels.', roadmap: () => 'A roadmap over four quarters with ' + low(n) + ' bars' + of, profile: () => 'One person with a photo, a role and three skills.', team: () => 'Four people of the team, each with a photo, a name and a role.', about: () => 'Who the company is: ' + ap('about') + '.', values: () => 'What the company stands for: ' + listed(apprWords('values').slice(1, 5).map((x) => x.split(',')[0].replace(/[\[\]]/g, ''))) + '.', legal: () => 'The legal line: ' + ap('legal').replace(/\.$/, '') + '.',
    scan: () => (S.code === 'ok' ? 'A code to scan that opens ' + webOf(s.link).shown + '.' : 'A place for a code to scan.'), closing: () => 'The closing page, with a last line and how to reach you' + (S.code === 'ok' && s.linkAt ? ', and a code that opens ' + webOf(s.link).shown : '') + '.', questions: () => 'A large question mark: time for questions' + (S.code === 'ok' && s.linkAt ? ', and a code that opens ' + webOf(s.link).shown : '') + '.' }[b];
  const own = () => { if (keptOn()) return keptAlt(+k.slice(1) - 1); const q = [...holders[k].firstChild.querySelectorAll('text, foreignObject div')].map((x) => x.textContent.trim()).filter(Boolean); return 'A slide from your own file' + (q.length ? ': ' + listed([...new Set(q)].slice(0, 3)) : '') + '.'; }; return cut((says || own)().replace(/\.\.$/, '.'), 200); }

// ---- a handout: each page with its notes beside it, three on a sheet of A4, in the light face to save ink
$('handout').addEventListener('click', () => { const ks = deckAll(); if (!ks.length) return; rest(); const was = keptOn() ? 90 : state.light; if (was < 50) { state.light = flip(was); paint(); }
  const [W, H] = sizeNow(), w = Math.min(104, 78 * W / H), pre = (t) => t.replace(/\bid="/g, 'id="H-').replace(/url\(#/g, 'url(#H-').replace(/href="#/g, 'href="#H-'), defs = '<svg width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true"><defs>' + pre($('defs').innerHTML) + '</defs></svg>';
  const rows = ks.map((k, i) => { const x = noteOf(k), svg = pageSvg(k, false); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', altOf(k)); return '<div class="ho-r"><div class="ho-p" style="width:' + w.toFixed(1) + 'mm">' + pre(svg.outerHTML) + '</div><div class="ho-n"><b>' + (i + 1) + '\u2002' + esc(nameOf(k)) + '</b><p>' + esc(x[1]) + '</p></div></div>'; }); if (was < 50) { state.light = was; paint(); }
  const sheets = []; for (let i = 0; i < rows.length; i += 3) sheets.push(rows.slice(i, i + 3).join('')); const name = esc(keptOn() ? KF.name.replace(/\.\w+$/, '') : state.title.trim() || 'Handout'), body = defs + sheets.map((q, i) => '<section class="ho-s"><header><span>' + name + '</span><span>' + (i + 1) + ' / ' + sheets.length + '</span></header>' + q + '</section>').join('');
  const css = '.ho-s{box-sizing:border-box;width:210mm;height:296mm;padding:14mm;background:#fff;color:#222;font:11pt/1.5 ' + FONTS[state.font] + ';overflow:hidden}.ho-s header{display:flex;justify-content:space-between;height:9mm;font-size:9pt;color:#555}.ho-r{display:grid;grid-template-columns:104mm 1fr;gap:8mm;height:84mm;align-items:start}.ho-p svg{display:block;width:100%;height:auto;border-radius:1.5mm}.ho-n p{margin:2mm 0 0}';
  info('A handout', ks.length + (ks.length === 1 ? ' page on ' : ' pages on ') + sheets.length + (sheets.length === 1 ? ' sheet' : ' sheets') + ' of A4' + (keptOn() ? '. Simple rules wrote the notes. ' + KDRAW : ', in the light face. Simple rules wrote the notes.'), '<style>' + css + '#info-b .ho-s{margin-bottom:8mm;border-radius:2mm}</style><div id="ho-view">' + body + '</div>', 'Download it to print',
    () => save('template-handout.html', '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + name + ', handout</title><style>' + FONTCSS + css + '@page{size:A4;margin:0}html,body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}.ho-s{break-after:page}.ho-s:last-of-type{break-after:auto}@media screen{body{background:#999;padding:24px;display:grid;gap:24px;justify-content:center}}#p{position:fixed;top:12px;right:12px;height:36px;padding:0 16px;border:1px solid #888;border-radius:9px;background:#fff;color:#222;font:500 14px system-ui,sans-serif;cursor:pointer}@media print{#p{display:none}}</style></head><body><button id="p" type="button" onclick="print()">Print</button>' + body + '</body></html>\n', 'text/html'));
  const v = $('ho-view'); v.style.zoom = Math.min(1, v.clientWidth / (210 * 96 / 25.4)); });
