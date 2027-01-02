// ---- the colour mock: one slide large, all slides small, and what plays with their colours. The rule that moves the colours is the
// baseline's (kept.js); here are only the ready colours, before and after, and one slide or all.
state.pages = INIT.pages = ''; state.tab = INIT.tab = 'look'; state.upKeep = INIT.upKeep = 1;
KWORK.push('Ready colours', 'Colour format', 'Colours from a logo or a picture', 'Each colour in your file');
const READY = [['Ocean', '#0e6ba8', '#17b8c4'], ['Forest', '#2f7d4f', '#b7c94a'], ['Sunset', '#e4572e', '#f2a93b'], ['Berry', '#a8326e', '#6b4bc2'], ['Night sky', '#3b4cca', '#9a6bff'], ['Coral reef', '#f26d6d', '#1fa59a'],
  ['Slate', '#47607a', '#8fa9bf'], ['Terracotta', '#b5532f', '#5f7f63'], ['Lagoon', '#0f8b8d', '#ec9a29'], ['Orchid', '#8e44ad', '#f07ba8'], ['Espresso', '#6b4a36', '#c99a5b'], ['Signal', '#d7263d', '#2b3a67']];
// a slide that takes every colour from its layout or its theme has none that can move alone
const ownColours = (k) => [...holders[k].firstChild.innerHTML.matchAll(/--u(\d+)/g)].some((m) => { const q = UP.made[+m[1]]; return q && q.from && !q.far; });
let baNow = 'after', readyNo = 0, readyKey = '';
const shownK = () => 'u' + (KF.look + 1), readyOn = (r) => (state.upOwn || onSlide() >= 0) && E('c1') === r[1] && E('c2') === r[2];
// the slide shown, in each of the ready colours, one after the other so that the page stays quick
function readyPaint() {
  const box = $('ready'), svg = holders[shownK()] && holders[shownK()].firstChild; if (!svg) return;
  if (!box.children.length) box.innerHTML = READY.map((r, j) => '<button type="button" class="at-box at-press dpick" data-j="' + j + '"><span class="small1" style="aspect-ratio:' + KF.W + ' / ' + KF.H + '"></span><span class="strip"><span style="background:' + r[1] + '"></span><span style="background:' + r[2] + '"></span></span><span>' + r[0] + '</span></button>').join('');
  [...box.children].forEach((b, j) => press(b, readyOn(READY[j])));
  const key = [KF.id, KF.look, E('light'), E('vivid'), svg.innerHTML.length, JSON.stringify(state.kf), onSlide()].join('|'); if (key === readyKey) return; readyKey = key; const no = ++readyNo, K = KF, i = KF.look;
  const one = (j) => { if (no !== readyNo || KF !== K || j >= READY.length) return; const v = Object.assign(setNow(), { c1: READY[j][1], c2: READY[j][2], light: E('light'), vivid: E('vivid'), on: true }), at = onSlide(), all = keptCalc(K, at < 0 ? v : setNow()), q = at < 0 ? all : keptCalc(K, v, K.slides[at], all); keptCalc(K, setNow());
    const el = box.children[j].firstChild; el.innerHTML = '<svg viewBox="' + svg.getAttribute('viewBox') + '" font-family="Inter, system-ui, sans-serif" aria-hidden="true">' + idsOf(svg.innerHTML, 'R' + j + '-') + '</svg>';
    UP.colours.forEach((c, n) => { const m = UP.made[n], V = m.far ? all.val : q.val; el.style.setProperty('--u' + n, m.from && V[m.from] ? bend(V[m.from].slice(1), m.mods).hex : c); }); setTimeout(() => one(j + 1), 0); };
  clearTimeout(readyPaint.t); readyPaint.t = setTimeout(() => one(0), 200);
}
// one colour of the file, given any colour: the baseline's Colours window, writing into the file's own list
let pick0 = null;
function pickOpen() { const s = KF.ent[KF.sel]; if (!s) return; if (state.scope === 'page') setBase({ scope: 'all', sel: '' }); pick0 = { key: s.key, had: kfOf('pick')[s.key], was: s.show, up: state.upOwn }; state.cpick = s.show; openColours('pick'); $('cw-line').textContent = 'In place of ' + s.hex.toUpperCase() + ', on every slide.'; }
const setBase = set; set = function (part) { if (!('cpick' in part)) return setBase(part); const l = Object.assign({}, kfOf('pick')), back = !pick0.had && part.cpick === pick0.was; if (back) delete l[pick0.key]; else l[pick0.key] = part.cpick; state.cpick = part.cpick; kfSet({ pick: l }); if (!state.upOwn) Object.assign(state, ownSliders()); state.upOwn = back ? pick0.up : 1; paint(); };
$('kmove').addEventListener('click', (e) => { if (e.target.closest('#swpick')) pickOpen(); });
function colourPaint() {
  if (!keptOn()) return; if (KF.seen1 === undefined) { KF.seen1 = 1; KF.look = theSlide(); $('dlsay').textContent = $('whosay').textContent = ''; keptPair(); wearKept(); }   // the slide with the most on it first, not a plain cover
  const k = shownK(); $('stage').style.setProperty('--ar', KF.W / KF.H); ['uptx', 'kleft'].forEach((id) => { $(id).textContent = $(id).textContent.replace('Colours, Readability', 'Readability'); });
  if (!$('kmove').hidden) $('kmove').insertAdjacentHTML('afterbegin', '<button type="button" class="at-press at-btn primary" id="swpick">Give it a new colour</button>');
  document.querySelectorAll('#slides figure').forEach((f) => f.classList.toggle('shown', f.dataset.k === k));
  document.body.classList.toggle('cbon', !!state.cb); $('kbefore').hidden = baNow !== 'before'; $('kafter').hidden = baNow === 'before';
  $('ba').querySelectorAll('button').forEach((b) => press(b, b.dataset.v === baNow)); $('who').querySelectorAll('button').forEach((b) => press(b, b.dataset.v === state.scope));
  $('updroptx').textContent = KF.name + ' \u00b7 choose another file'; readyPaint();
}
const paintBase = paint; paint = function () { paintBase(); colourPaint(); };
function who(k) { const can = !k || ownColours(k); $('whosay').textContent = can ? '' : 'Slide ' + k.slice(1) + ' takes its colours from the file\u2019s theme, so they move for all slides together.'; set(k && can ? { scope: 'page', sel: k } : { scope: 'all', sel: '' }); }
$('ready').addEventListener('click', (e) => { const b = e.target.closest('[data-j]'); if (!b) return; const r = READY[+b.dataset.j]; baNow = 'after'; set({ c1: r[1], c2: r[2] }); });
$('ba').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { baNow = b.dataset.v; colourPaint(); } });
$('who').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) who(b.dataset.v === 'page' ? shownK() : ''); });
$('slides').addEventListener('click', (e) => { const f = e.target.closest('figure[data-up]'); if (!f) return; if (state.scope === 'page') who(f.dataset.k); else { $('whosay').textContent = ''; colourPaint(); } });
$('props').addEventListener('input', () => { if (baNow === 'before') { baNow = 'after'; colourPaint(); } });
