const state = { c1: '#c56be0', c2: '#19b5c9', light: 22, vivid: 88, many: 0, look: 'soft', depth: 60, count: 5, shape: 'ribbon', pat: 'none', patS: 60, flow: 30,
  lp: 0, lt: 0, lf: 0, tv: 0, motion: 'rise', brandLock: 0, kCol: 0, kLook: 0, kShape: 0, kLay: 0, showLogo: 1, blocks: 'title,ribbons,ring', title: '', points: '', words: '', nums: '', table: '', as: 1, tab: 'pages',
  pages: 'cover,agenda,process,timeline,figures,compare,profile,closing', steps: '', stat: '', open: 0, few: 0, pageNo: 1, footer: 0, upOwn: 0, upKeep: 1, secCol: 0, where: 0, len: 'full', fmt: 'wide', cb: 0, safe: 0,
  logoAt: 'none', font: 'modern', margin: 0, face: 'dark',
  shade: 50, corner: 50, pad: 0, line: 50, type: 50, weight: 0, frame: 'panes', headS: 'left', pv: 0, sel: '', scope: 'all', over: {}, heads: 0, lang: 'en', pic: 'dots', sc: 0, sched: 'none',
  zoomP: 0, zoomM: 0, vs: '', vsl: '', lv: 0, big: '', tso: 0, call: {},
  mean: {}, icon: 'line', div: '', divC: '', home: {}, owner: 0,
  link: '', linkAt: 0, build: 0, built: {}, alt: 0,
  back: {}, taken: {}, dress: {}, places: 0, live: [], day: 0, kf: {} };   // kf: what was set for a file kept whole (kept.js, beside.js)
const NMAX = 12, NUMW = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
const stepList = (s) => s.steps.split(',').map((x) => x.trim()).filter(Boolean).slice(0, NMAX), itemsOf = (s) => { const k = stepList(s).length; return k >= 2 ? k : clamp(s.count, 2, NMAX); };
const TR = { es: { '[Your process]': 'Nuestro proceso', '[Your timeline]': 'Nuestra l\u00ednea de tiempo', '[Your figures]': 'Nuestras cifras', '[Your agenda]': 'Agenda', '[Your comparison]': 'Comparaci\u00f3n', '[Next steps]': 'Pr\u00f3ximos pasos', '[Your key figures]': 'Cifras clave', '[Your team]': 'Nuestro equipo', '[Where you are going]': 'Hacia d\u00f3nde vamos', '[From lead to customer]': 'Del contacto al cliente', '[From start to end]': 'Del inicio al final', '[From source to customer]': 'Del origen al cliente', '[Roadmap by quarter]': 'Hoja de ruta por trimestre', '[Your profile]': 'Perfil', '[Strengths and weaknesses]': 'Fortalezas y debilidades', '[Your own heading]': 'Su propio t\u00edtulo', '[Then and now]': 'Antes y ahora' },
  de: { '[Your process]': 'Unser Prozess', '[Your timeline]': 'Unser Zeitplan', '[Your figures]': 'Unsere Zahlen', '[Your agenda]': 'Agenda', '[Your comparison]': 'Vergleich', '[Next steps]': 'N\u00e4chste Schritte', '[Your key figures]': 'Kennzahlen', '[Your team]': 'Unser Team', '[Where you are going]': 'Wohin wir gehen', '[From lead to customer]': 'Vom Kontakt zum Kunden', '[From start to end]': 'Vom Anfang bis zum Ende', '[From source to customer]': 'Von der Quelle zum Kunden', '[Roadmap by quarter]': 'Fahrplan nach Quartal', '[Your profile]': 'Profil', '[Strengths and weaknesses]': 'St\u00e4rken und Schw\u00e4chen', '[Your own heading]': 'Ihre eigene \u00dcberschrift', '[Then and now]': 'Damals und heute' },
  hi: { '[Your process]': '\u0939\u092e\u093e\u0930\u0940 \u092a\u094d\u0930\u0915\u094d\u0930\u093f\u092f\u093e', '[Your timeline]': '\u0939\u092e\u093e\u0930\u0940 \u0938\u092e\u092f\u0930\u0947\u0916\u093e', '[Your figures]': '\u0939\u092e\u093e\u0930\u0947 \u0906\u0901\u0915\u0921\u093c\u0947', '[Your agenda]': '\u0915\u093e\u0930\u094d\u092f\u0938\u0942\u091a\u0940', '[Your comparison]': '\u0924\u0941\u0932\u0928\u093e', '[Next steps]': '\u0905\u0917\u0932\u0947 \u0915\u0926\u092e', '[Your key figures]': '\u092e\u0941\u0916\u094d\u092f \u0906\u0901\u0915\u0921\u093c\u0947', '[Your team]': '\u0939\u092e\u093e\u0930\u0940 \u091f\u0940\u092e', '[Your profile]': '\u092a\u0930\u093f\u091a\u092f', '[Then and now]': '\u0924\u092c \u0914\u0930 \u0905\u092c' } };
const PAGES = [['cover', 'Cover'], ['menu', 'Menu'], ['divider', 'Section divider'], ['agenda', 'Agenda'], ['statement', 'Statement'], ['plain', 'Plain page'], ['own', 'Your own slide'], ['process', 'Process'], ['timeline', 'Timeline'], ['tabs', 'Steps with detail'], ['next', 'Next steps'], ['supply', 'Supply chain'], ['scene', 'Scene'],
  ['figures', 'Figures'], ['big', 'One big number'], ['then', 'Then and now'], ['compare', 'Comparison'], ['table', 'Your table'], ['metrics', 'Metrics'], ['finance', 'Finance'], ['growth', 'Growth'], ['sales', 'Sales'], ['map', 'Regions map'],
  ['matrix', 'Two by two'], ['swot', 'Strengths and weaknesses'], ['pyramid', 'Pyramid'], ['flywheel', 'Flywheel'], ['journey', 'Customer journey'], ['lanes', 'Lanes'], ['tree', 'Decision tree'], ['org', 'Org chart'], ['roadmap', 'Roadmap'],
  ['profile', 'Profile'], ['team', 'Team'], ['about', 'About us'], ['values', 'What we stand for'], ['legal', 'Legal line'], ['scan', 'Scan code'], ['closing', 'Closing'], ['questions', 'Questions']];
const PAGE = Object.fromEntries(PAGES), LAYS = { process: 'lp', timeline: 'lt', figures: 'lf', table: 'tv', plain: 'pv', scene: 'sc', then: 'lv' }, LMAX = { lp: 7, lt: 2, lf: 2, tv: 11, pv: 4, sc: 3, lv: 2 };
const GROUPS = [['Start', ['cover', 'menu', 'divider']], ['Explain', ['agenda', 'statement', 'plain', 'own']], ['Steps', ['process', 'timeline', 'tabs', 'next', 'supply', 'scene']], ['Numbers', ['figures', 'big', 'then', 'compare', 'table', 'metrics', 'finance', 'growth', 'sales', 'map']],
  ['Frameworks', ['matrix', 'swot', 'pyramid', 'flywheel', 'journey', 'lanes', 'tree', 'org', 'roadmap']], ['People', ['profile', 'team']], ['Approved', ['about', 'values', 'legal']], ['Close', ['scan', 'closing', 'questions']]];
// a page the engine adds by itself stands after its own page: 'process~2' is the second step of 'process'
const baseOf = (k) => k.split('~')[0];
const groupOf = (k0) => { const k = baseOf(k0), g = GROUPS.find((x) => x[1].indexOf(k) >= 0); return g ? g[0] : 'Yours'; };
// the tiles of a menu page: one for each section of the deck, or one for each page where there are few; each leads to a page
function menuTiles(pages) { if (keptOn()) return keptTiles(pages); const ks = pages.split(',').filter((k) => PAGE[k] && k !== 'menu'), secs = []; ks.forEach((k) => { const g = groupOf(k), q = secs.find((x) => x[0] === g); if (q) q[1].push(k); else secs.push([g, [k]]); });
  return (ks.length <= 6 || secs.length < 3 ? ks.map((k) => ({ k, name: PAGE[k], sub: groupOf(k) })) : secs.map(([g, l]) => ({ k: l[0], name: g, sub: l.map((k) => PAGE[k]).join(', ') }))).slice(0, NMAX); }
// the things of a drawn page that come one at a time: its items, and the callout last
const itemsOn = (svg) => [...svg.querySelectorAll('g.mv')].filter((g) => !g.hasAttribute('data-legend') && !g.hasAttribute('data-div') && !g.hasAttribute('data-go'));

// ---- a code to scan, written from the public standard (ISO/IEC 18004): bytes, error level M, versions 1 to 4
const webOf = (x) => { const t = x.trim(), full = /^([a-z][a-z0-9+.-]*:\/\/|mailto:|tel:)/i.test(t) ? t : 'https://' + t, ok = !!t && !/\s/.test(t) && (/^tel:\+?\d/i.test(full) || /^mailto:[^@]+@[^@]+\.[^@.]+/i.test(full) || /^[a-z][a-z0-9+.-]*:\/\/[^/?#]+\.[^/?#.]{2,}/i.test(full)); return { ok, full, shown: full.replace(/^(https?:\/\/|mailto:|tel:)/i, '').replace(/\/$/, '') }; };
const scanCode = (() => { const EXP = [], LOG = []; for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x > 255) x ^= 0x11d; } const mul = (a, b) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);
  const SIZES = [null, [10, [16]], [16, [28]], [26, [44]], [18, [32, 32]]], seen = {};   // check bytes of a block, data bytes of each block
  const checks = (data, k) => { let g = [1]; for (let i = 0; i < k; i++) { const q = g.concat([0]); g.forEach((c, j) => { q[j + 1] ^= mul(c, EXP[i]); }); g = q; } const r = data.concat(Array(k).fill(0)); data.forEach((_, i) => { const f = r[i]; if (f) g.forEach((c, j) => { r[i + j] ^= mul(c, f); }); }); return r.slice(data.length); };
  const MASK = [(r, c) => (r + c) % 2 === 0, (r) => r % 2 === 0, (r, c) => c % 3 === 0, (r, c) => (r + c) % 3 === 0, (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0, (r, c) => (r * c) % 2 + (r * c) % 3 === 0, (r, c) => ((r * c) % 2 + (r * c) % 3) % 2 === 0, (r, c) => ((r + c) % 2 + (r * c) % 3) % 2 === 0];
  const penalty = (m) => { const n = m.length; let p = 0, dark = 0; const line = (get) => { for (let i = 0; i < n; i++) { let run = 1, s = ''; for (let j = 0; j < n; j++) { s += get(i, j); if (j && get(i, j) === get(i, j - 1)) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1; } for (let j = 0; j + 11 <= n; j++) { const q = s.slice(j, j + 11); if (q === '10111010000' || q === '00001011101') p += 40; } } };
    line((i, j) => m[i][j]); line((i, j) => m[j][i]); for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { dark += m[r][c]; if (r && c && m[r][c] === m[r - 1][c] && m[r][c] === m[r][c - 1] && m[r][c] === m[r - 1][c - 1]) p += 3; } return p + Math.floor(Math.abs(dark / n / n * 20 - 10)) * 10; };
  // the dark squares as row runs; equal runs under each other are one: [x, y, width, height]
  const runsOf = (m) => { const out = [], n = m.length; let above = {}; for (let r = 0; r < n; r++) { const now = {}; for (let c = 0; c < n; c++) { if (!m[r][c]) continue; let w = 1; while (c + w < n && m[r][c + w]) w++; const key = c + ':' + w; if (above[key]) { above[key][3]++; now[key] = above[key]; } else out.push(now[key] = [c, r, w, 1]); c += w; } above = now; } return out; };
  return (text) => { if (text in seen) return seen[text]; const b = [...new TextEncoder().encode(text)], sum = (v) => SIZES[v][1].reduce((x, y) => x + y, 0), v = [1, 2, 3, 4].find((q) => b.length <= sum(q) - 2); if (!v) return (seen[text] = null);
    const total = sum(v), bits = [0, 1, 0, 0].concat(...[b.length].concat(b).map((x) => [7, 6, 5, 4, 3, 2, 1, 0].map((i) => x >> i & 1)), [0, 0, 0, 0]), data = []; for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (let i = 0; data.length < total; i++) data.push(i % 2 ? 0x11 : 0xec);
    const [k, sizes] = SIZES[v], blocks = []; let at = 0; sizes.forEach((z) => { const d = data.slice(at, at + z); at += z; blocks.push([d, checks(d, k)]); }); const words = []; for (let i = 0; i < sizes[0]; i++) blocks.forEach((q) => words.push(q[0][i])); for (let i = 0; i < k; i++) blocks.forEach((q) => words.push(q[1][i]));
    const n = 17 + 4 * v, base = Array.from({ length: n }, () => Array(n).fill(-1)), put = (r, c, x) => { if (r >= 0 && c >= 0 && r < n && c < n) base[r][c] = x; };
    [[0, 0], [0, n - 7], [n - 7, 0]].forEach(([r0, c0]) => { for (let r = -1; r < 8; r++) for (let c = -1; c < 8; c++) { const d = Math.max(Math.abs(r - 3), Math.abs(c - 3)); put(r0 + r, c0 + c, d === 4 || d === 2 ? 0 : 1); } });
    if (v > 1) for (let r = -2; r < 3; r++) for (let c = -2; c < 3; c++) put(n - 7 + r, n - 7 + c, Math.max(Math.abs(r), Math.abs(c)) === 1 ? 0 : 1);
    for (let i = 8; i < n - 8; i++) base[6][i] = base[i][6] = i % 2 ? 0 : 1;
    // where the form of the code is written: twice, beside the large squares
    const F1 = [[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8], [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]], F2 = [1, 2, 3, 4, 5, 6, 7].map((i) => [n - i, 8]).concat([8, 7, 6, 5, 4, 3, 2, 1].map((i) => [8, n - i])); F1.concat(F2).forEach(([r, c]) => put(r, c, 0)); put(n - 8, 8, 1);
    const free = []; for (let c = n - 1, up = true; c > 0; c -= 2, up = !up) { if (c === 6) c--; for (let i = 0; i < n; i++) { const r = up ? n - 1 - i : i; [c, c - 1].forEach((q) => { if (base[r][q] < 0) free.push([r, q]); }); } }
    const drawn = MASK.map((f, j) => { const m = base.map((r) => r.slice()); free.forEach(([r, c], i) => { const bit = i >> 3 < words.length ? words[i >> 3] >> (7 - i % 8) & 1 : 0; m[r][c] = bit ^ (f(r, c) ? 1 : 0); }); let e = j << 10; for (let i = 14; i >= 10; i--) if (e >> i & 1) e ^= 0x537 << (i - 10); const form = (j << 10 | e) ^ 0x5412; [F1, F2].forEach((l) => l.forEach(([r, c], i) => { m[r][c] = form >> (14 - i) & 1; })); return { n, v, mask: j, p: penalty(m), runs: runsOf(m) }; });
    return (seen[text] = drawn.sort((x, y) => x.p - y.p).find((x) => x.runs.length <= 256) || null); }; })();   // a free form of Madav Studio takes 256 runs
const DECKS = { start: ['cover,closing'], sales: ['cover,statement,agenda,sales,process,figures,compare,next,closing', 'Lead,Qualify,Propose,Close', 6], metrics: ['cover,agenda,metrics,figures,then,growth,compare,next,closing'],
  finance: ['cover,agenda,finance,metrics,figures,growth,next,questions', 'Plan,Budget,Spend,Report', 0], supply: ['cover,agenda,supply,process,timeline,metrics,next,closing', 'Source,Make,Store,Ship,Deliver', 6],
  growth: ['cover,statement,growth,big,timeline,metrics,team,closing', 'Seed,Launch,Scale,Lead', 1], all: [PAGES.map((p) => p[0]).join(',')] };
const FMT = { wide: [960, 540], classic: [960, 720], square: [960, 960], upright: [540, 960], paper: [960, 679] };
const ROWRE = /^\s*(.+?)\s*[,;:\t]\s*(-?[\d.]+)\s*(%?)\s*$/, rowsIn = (x) => x.split('\n').map((l) => { const m = ROWRE.exec(l); return m && isFinite(+m[2]) ? [m[1], +m[2], m[3]] : null; }).filter(Boolean).slice(0, NMAX);
const tableRows = (s) => { const r = rowsIn(s.table); return r.length >= 2 ? r : [['', 40], ['', 65], ['', 90], ['', 55]]; };
// two sets of figures for the same names: a name, then, now
const vsRows = (x) => x.split('\n').map((l) => { const m = /^\s*(.+?)\s*[,;:\t]\s*(-?[\d.]+)\s*%?\s*[,;\t]\s*(-?[\d.]+)\s*(%?)\s*$/.exec(l); return m && isFinite(+m[2]) && isFinite(+m[3]) ? [m[1], +m[2], +m[3], m[4]] : null; }).filter(Boolean).slice(0, NMAX);
const figsIn = (x) => (/[,;\n:=]/.test(x) ? x.split(/[,;\n]+/) : x.split(/\s+/)).map((q) => { const m = /^\s*(?:(.*?)\s*[:=]\s*)?(-?[\d.]+)\s*%?\s*$/.exec(q); return m && isFinite(+m[2]) && +m[2] >= 0 ? [m[1] || '', +m[2]] : null; }).filter(Boolean).slice(0, NMAX);
const signed = (v) => (v > 0 ? '+' : v < 0 ? '\u2212' : '') + Math.abs(+v.toFixed(1)), rise = (a, b) => (a ? signed(Math.round((b - a) / Math.abs(a) * 100)) + '%' : signed(b - a));
// every figure a person has named, for the page that is one of them: [name, as shown, before, now]
const bigList = (s) => { const out = [], put = (n, shown, was, now) => { if (n && !out.some((o) => o[0].toLowerCase() === n.toLowerCase())) out.push([n, shown, was, now]); };
  vsRows(s.vs).forEach((r) => put(r[0], r[2] + r[3], r[1] + r[3], [r[1], r[2]])); const f = figsIn(s.nums), pc = f.length && Math.max.apply(null, f.map((x) => x[1])) <= 100; f.forEach((r) => put(r[0], r[1] + (pc ? '%' : ''), '', null)); rowsIn(s.table).forEach((r, i) => put(r[0], (s.figAs || [])[i] || r[1] + r[2], '', null)); return out; };
// Numbers pick their picture: a plain rule, no model. What the labels are, then what the values add up to.
const TIMEL = /^(?:(?:fy|cy)?\s*'?(?:19|20)\d\d(?:[-/.](?:0?[1-9]|1[0-2]|\d\d))?|(?:(?:19|20)\d\d\s*)?(?:q[1-4]|h[12])(?:[\s/'-]*(?:\d\d|(?:19|20)\d\d))?|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec|january|february|march|april|june|july|august|september|october|november|december)\.?(?:[\s/'-]*(?:\d\d|(?:19|20)\d\d))?|(?:week|month|year|quarter|day)\s*\d+|w\d+)$/i;
function pickPicture(rows) { if (rows.length < 2) return null; const sum = rows.reduce((a, r) => a + r[1], 0), pct = rows.every((r) => r[2] === '%'), plus = rows.every((r) => r[1] >= 0);
  if (rows.every((r) => TIMEL.test(r[0].trim()))) return { name: 'A line', part: { tv: 4, tso: 0 }, why: 'Your names are times, so a line shows the trend.' };
  if (plus && sum >= 97 && sum <= 103) return { name: 'A ring of shares', part: { tv: 5, tso: 0 }, why: 'They add up to ' + +sum.toFixed(1) + ', so they are shares of a whole.' };
  if (plus && pct && sum > 0 && sum < 97) return { name: 'A ring of shares', part: { tv: 5, tso: 0 }, why: 'They are marked %, so they are shares. The rest stays open.' };
  return { name: 'Bars, largest first', part: { tv: 0, tso: 1 }, why: pct && sum > 103 ? 'They add up to more than 100%, so they are ranked.' : 'They are amounts to compare, so they are ranked.' }; }
let sets = [], found = [], kept = [], decks = [], shared = [], logoUrl = '', photoUrl = '', logoAR = 3, guestUrl = '', guestAR = 3, guestCol = '', guestFound = [], divs = [], appr = {};
// pages a company has approved: a line each, the first is the heading; its owner can change them, nobody else
const APPR = { about: '[Who we are]\n[One approved sentence about the company]\n[What we do, and for whom]\n[Where we work]\n[Year], [Founded]\n[00], [People]\n[00], [Countries]',
  values: '[What we stand for]\n[First value], [One approved line about it]\n[Second value], [One approved line about it]\n[Third value], [One approved line about it]\n[Fourth value], [One approved line about it]',
  legal: '[Legal line]\n[Year, company name. All rights reserved.]\n[Registered office and number]\n[This presentation is for information only.]\n[Figures about the future are not a promise.]\n[Who to ask about this page]' };
const isAppr = (k) => !!APPR[k], locked = (k) => isAppr(k) && !state.owner, apprWords = (k) => (appr[k] || APPR[k]).split('\n').map((x) => x.trim()).filter(Boolean);
// one meaning, one colour: a name keeps its place among the colours the design works out, so it follows when they change
const MEANS = ['First', 'Between', 'Second', 'Near', 'Opposite', 'Triad'], meanKey = (x) => x.trim().toLowerCase();
const divOn = (s) => !!s.div && s.divC === s.c1 + s.c2;
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// how wide a text is, at a size of one: asked of the browser once for each text, weight and font
const measure = (() => { let cx = null, seen = {}; const f = (t, w, fam) => { const k = w + '|' + fam + '|' + t; if (k in seen) return seen[k]; if (!cx) cx = document.createElement('canvas').getContext('2d'); cx.font = w + ' 100px ' + fam; return (seen[k] = cx.measureText(t).width / 100); }; f.forget = () => { seen = {}; }; return f; })();
// Words that always fit: one line, a little smaller, then two lines, smaller again, and only then cut short. One size for the whole list.
// wide(text, size) says how wide; o: one (least size on one line), min (least size at all), lines (1 or 2)
function fitWords(list, size, maxW, wide, o) { const all = fitOne(list, size, maxW, wide, o); if (list.length < 4 || all.z > size * 0.9) return all;
  // one very long word does not make the whole list small: up to a fifth of the list keeps a size of its own
  const own = list.map((t) => fitOne([t], size, maxW, wide, o)), rank = own.map((f, i) => [f.how === 'cut short' ? 0 : f.z, i]).sort((a, b) => a[0] - b[0]), odd = rank.slice(0, Math.floor(list.length / 5) || 1).map((x) => x[1]), rest = fitOne(list.filter((_, i) => odd.indexOf(i) < 0), size, maxW, wide, o);
  if (rest.z < all.z + 0.4) return all; let q = 0; return { z: rest.z, how: all.how, L: list.map((_, i) => { if (odd.indexOf(i) < 0) return rest.L[q++]; const l = own[i].L[0]; l.z = Math.min(own[i].z, rest.z); return l; }) }; }
function fitOne(list, size, maxW, wide, o) { const one = o.one || size * 0.86, min = Math.min(o.min || size * 0.72, one), two = (o.lines || 2) > 1, st = Math.max(0.5, size / 40), down = (to, f) => { for (let z = size; z > to - 0.01; z -= st) if (f(z)) return z; return f(to) ? to : 0; };
  const half = (t, z) => { if (wide(t, z) <= maxW) return [t]; const ws = t.split(/\s+/); let best = null, bw = maxW + 0.01; for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), w = Math.max(wide(a, z), wide(b, z)); if (w < bw) { bw = w; best = [a, b]; } } return best; };
  let z = down(one, (q) => list.every((t) => wide(t, q) <= maxW)); if (z) return { z, L: list.map((t) => [t]), how: z < size - 0.01 ? 'smaller' : 'as it is' };
  if (two) { z = down(min, (q) => list.every((t) => half(t, q))); if (z) return { z, L: list.map((t) => half(t, z)), how: 'two lines' }; }
  z = down(min, (q) => list.every((t) => wide(t, q) <= maxW)); if (z) return { z, L: list.map((t) => [t]), how: 'smaller' };
  const short = (t) => { if (wide(t, min) <= maxW) return t; let a = t; while (a.length > 1 && wide(a + '\u2026', min) > maxW) a = a.slice(0, -1); return a.trimEnd() + '\u2026'; };
  return { z: min, how: 'cut short', L: list.map((t) => { const h = two ? half(t, min) : wide(t, min) <= maxW ? [t] : null; if (h) return h; if (!two) return [short(t)]; const ws = t.split(/\s+/); let a = ''; while (ws.length > 1 && wide((a + ' ' + ws[0]).trim(), min) <= maxW) a = (a + ' ' + ws.shift()).trim(); return a ? [a, short(ws.join(' '))] : [short(t)]; }) }; }
const cut = (t, n) => (t.length > n ? t.slice(0, n - 1).trimEnd() + '…' : t);

function rule(s) {
  const A = lch(s.c1), B = lch(s.c2), t = s.light / 100, V = s.vivid / 100, D = s.depth / 100;
  const gL = 0.13 + 0.85 * t, gC = (0.03 + 0.19 * V) * (0.3 + 0.55 * (1 - Math.abs(2 * t - 1)));
  const onDark = gL < 0.62, dh = ((B.H - A.H + 540) % 360) - 180;
  const at = (k) => ({ L: A.L + (B.L - A.L) * k, C: A.C + (B.C - A.C) * k, H: A.H + dh * k });
  const mid = at(0.5), gr0 = hex(gL, gC, A.H), gr1 = hex(gL * 0.8 + 0.02, gC, A.H + dh);
  const ink = onDark ? '#ffffff' : hex(0.24, 0.03, A.H);
  const item = (o) => {
    const sh = s.shade / 50, a = hex(o.L + 0.03 * sh, o.C, o.H), b = hex(o.L - 0.13 * sh, o.C, o.H + (s.many ? 24 : dh * 0.12) * Math.min(1, sh));
    const on = Math.min(contrast('#ffffff', a), contrast('#ffffff', b)) >= Math.min(contrast(DARK, a), contrast(DARK, b)) ? '#ffffff' : DARK;
    return { a, b, on, d: hex(onDark ? 0.8 : 0.5, Math.max(o.C, 0.08), o.H), lab: hex(onDark ? Math.max(o.L, 0.74) : Math.min(o.L, 0.5), o.C, o.H) };
  };
  const set = (n) => Array.from({ length: n }, (_, i) => { const o = s.many ? { L: A.L, C: Math.max(A.C, 0.1), H: A.H + i * 360 / n } : at(n > 1 ? i / (n - 1) : 0); return item({ L: o.L + (s.safe ? (i % 2 ? 0.09 : -0.09) : 0), C: o.C, H: o.H }); });
  const pL = clamp(A.L, 0.64, 0.8), pC = Math.max(A.C, 0.14);
  const slots = [at(0), at(0.5), at(1), { L: pL, C: pC, H: A.H + 35 }, { L: pL, C: pC, H: A.H + 180 }, { L: pL, C: pC, H: A.H + 120 }, { L: onDark ? 0.66 : 0.62, C: 0.02, H: A.H }];   // the last is the quiet one, for names with no meaning
  // the two darks a scan code is drawn in: his own colours, as dark as a reader needs on its light plate
  const plate = hex(0.985, 0.006, A.H), deep = (o) => { let L = 0.4; while (L > 0.1 && contrast(hex(L, Math.min(o.C, 0.14), o.H), plate) < 8) L -= 0.02; return hex(L, Math.min(o.C, 0.14), o.H); };
  return { A, plate, code: [deep(A), deep(B)], gr0, gr1, mean: slots.map((o, i) => Object.assign(item(o), { g: 'c' + i })), g0: s.c1, g1: hex(mid.L + 0.02, mid.C, mid.H), g2: s.c2, ink, onDark, look: s.look, D,
    disc: onDark ? hex(Math.min(0.3, gL + 0.1), gC * 0.5, A.H) : '#ffffff',
    glass: Math.min(0.6, (onDark ? 0.07 : 0.4) * (0.2 + 1.3 * D)), sh: 0.36 * D, hi: 0.14 * D, set,
    duo: [hex(0.26, Math.max(A.C, 0.12), A.H), hex(0.86, Math.max(B.C, 0.12), B.H)],
    combos: [['Near', hex(pL, pC, A.H + 35)], ['Opposite', hex(pL, pC, A.H + 180)], ['Triad', hex(pL, pC, A.H + 120)], ['Split', hex(pL, pC, A.H + 150)], ['Tone', hex(A.L > 0.6 ? A.L - 0.25 : A.L + 0.28, A.C * 0.8, A.H + 10)]],
    calm: hex(0.7, 0.03, A.H) };
}

function guard(P, its) {
  const onGround = Math.min(contrast(P.ink, P.gr0), contrast(P.ink, P.gr1));
  const seen = Math.min(contrast(state.c1, P.gr0), contrast(state.c2, P.gr1), contrast(state.c1, P.gr1), contrast(state.c2, P.gr0));
  const turned = its.filter((i) => i.on === DARK).length;
  if (onGround < 4.5) return { tone: 'warn', words: 'The words are hard to read on this ground. The middle of dark to light is the weak spot.', mend: true };
  if (seen < 1.45) return { tone: 'warn', words: 'One of your colours is close to the ground and fades into it.', mend: true };
  if (turned && (P.look === 'soft' || P.look === 'bold')) return { tone: 'ok', words: 'Readable. The rule turned the words dark on ' + turned + ' light ' + (turned === 1 ? 'item' : 'items') + '.' };
  return { tone: 'ok', words: 'Readable everywhere: the words keep their contrast on every ground.' };
}

// ---- line icons, drawn for this mock, and the words that call them
const ICONS = {
  idea: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  target: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0M11 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0',
  search: 'M4 11a7 7 0 1 0 14 0a7 7 0 1 0-14 0M20 20l-4-4',
  chart: 'M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6',
  rocket: 'M12 3c3 2 4.5 5.5 4.5 9l-2 3h-5l-2-3C7.5 8.5 9 5 12 3zM9.5 15l-2 4 3-1.5M14.5 15l2 4-3-1.5M10.5 9a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0',
  flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
  people: 'M6 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M17 5a3 3 0 0 1 0 6M18 14c2 .8 3 2.8 3 6',
  gear: 'M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1',
  money: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M15 9c-.5-1-1.5-1.5-3-1.5-1.7 0-3 .8-3 2.2 0 3 6 1.5 6 4.6 0 1.400-1.3 2.2-3 2.2-1.5 0-2.5-.5-3-1.5M12 6v1.5M12 16.500V18',
  time: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 7v5l3 2',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  cloud: 'M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9.5 4.300 4.300 0 0 1 17.500 18z',
  lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',
  star: 'M12 3l2.7 5.6 6.1.8-4.500 4.300 1.100 6.100L12 16.900 6.600 19.800l1.100-6.100L3.200 9.400l6.100-.8z',
  heart: 'M12 20s-7-4.400-7-9.500A4 4 0 0 1 12 8a4 4 0 0 1 7 2.500C19 15.600 12 20 12 20z',
  check: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M8 12.500l2.800 2.800L16 9.500',
  globe: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  home: 'M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6',
  book: 'M5 4h9a4 4 0 0 1 4 4v12H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10',
  cart: 'M3 4h3l2.500 11h9.500l2-8H7M8.500 19.500a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0-3 0M15.500 19.500a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0-3 0',
  leaf: 'M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c3-5 7-8 11-10',
  bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
  shield: 'M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z',
  phone: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',
  tick: 'M5 12.5l4.5 4.5L19 7.5'
};
// the same shapes, closed, for the solid and the two-tone form: [what is filled, what is cut out of it in the solid form].
// A line drawn twice has no inside: only its line is seen.
const twice = (d) => d + d, O9 = 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0Z';
const SOLID = {
  idea: ['M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z', ''], target: [O9 + 'M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0ZM11 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0Z', ''],
  search: ['M4 11a7 7 0 1 0 14 0a7 7 0 1 0-14 0ZM20 20l-4-4', 'M7.5 11a3.5 3.5 0 0 1 3.5-3.5'], chart: ['M4 20V4M4 20h16M7.6 16.5v-4h.8v4zM11.6 16.5V8h.8v8.5zM15.6 16.5v-6h.8v6z', ''],
  rocket: ['M12 3c3 2 4.5 5.5 4.5 9l-2 3h-5l-2-3C7.5 8.5 9 5 12 3zM9.5 15l-2 4 3-1.5zM14.5 15l2 4-3-1.5z', 'M10.5 9a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0'], flag: ['M5 21V4M5 4h11l-2 4 2 4H5z', ''],
  people: ['M6 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0ZM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6zM17 5a3 3 0 0 1 0 6zM18 14c2 .8 3 2.8 3 6h-2.5z', ''],
  gear: ['M6.500 12a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0ZM9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0ZM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1', ''],
  money: [O9, 'M15 9c-.5-1-1.5-1.5-3-1.5-1.7 0-3 .8-3 2.2 0 3 6 1.5 6 4.6 0 1.400-1.3 2.2-3 2.2-1.5 0-2.5-.5-3-1.5M12 6v1.5M12 16.500V18'], time: [O9, 'M12 7v5l3 2'], mail: ['M3 6h18v12H3z', 'M3 7l9 6 9-6'], cloud: ['M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9.5 4.300 4.300 0 0 1 17.500 18z', ''],
  lock: ['M6 11h12v9H6z' + twice('M8.500 11V8a3.500 3.500 0 0 1 7 0v3'), 'M11.400 15.500a0.600 0.600 0 1 0 1.200 0a0.600 0.600 0 1 0 -1.200 0Z'], star: ['M12 3l2.7 5.6 6.1.8-4.500 4.300 1.100 6.100L12 16.900 6.600 19.800l1.100-6.100L3.200 9.400l6.100-.8z', ''], heart: ['M12 20s-7-4.400-7-9.500A4 4 0 0 1 12 8a4 4 0 0 1 7 2.500C19 15.600 12 20 12 20z', ''],
  check: [O9, 'M8 12.500l2.800 2.800L16 9.500'], globe: [O9, 'M3.900 12h16.200M12 3.900c2.700 2.800 2.700 13.400 0 16.200M12 3.900c-2.700 2.800-2.700 13.400 0 16.200'], home: ['M4 11l8-7 8 7zM6 11.010h12V20H6z', 'M10 19.100V14h4v5.100'], book: ['M5 4h9a4 4 0 0 1 4 4v12H8a3 3 0 0 1-3-3z', 'M5.900 16.100a3 3 0 0 1 2.100-1h9.100'],
  cart: [twice('M3 4h3l.7 3') + 'M6.700 7H20l-2 8H8.500zM8.500 19.500a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0-3 0ZM15.500 19.500a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0-3 0Z', ''], leaf: ['M5 19c0-9 5-14 15-14 0 10-5 15-14 15z', 'M6.500 17c2.500-3.800 5.800-6.300 9.500-8'], bolt: ['M13 3L5 14h6l-1 7 8-11h-6z', ''],
  shield: ['M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z', ''], phone: ['M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z', 'M11 17.900h2v.2h-2z'] };
// an icon's drawing in the style chosen; `under` is the colour it stands on
const iconMarks = (key, style, colour, under) => { const q = SOLID[key]; if (style === 'solid' && q) return '<path d="' + q[0] + '" fill="' + colour + '" fill-rule="evenodd"/>' + (q[1] ? '<path d="' + q[1] + '" stroke="' + under + '"/>' : '');
  if (style === 'two' && q) return '<path d="' + q[0] + '" fill="' + colour + '" fill-opacity="0.38" stroke="none" fill-rule="evenodd"/><path d="' + ICONS[key] + '"/>'; return '<path d="' + ICONS[key] + '"' + (style === 'solid' ? ' stroke-width="3"' : '') + '/>'; };
const CALLS = { idea: 'idea ideas think bulb innovate innovation concept vision', target: 'goal goals target aim focus objective strategy', search: 'search find research discover explore analyse analyze study',
  chart: 'chart data grow growth report results measure numbers stats sales scale', rocket: 'launch rocket start ship release go live', flag: 'flag milestone finish win done end plan',
  people: 'team people customer customers users user community hire partner', gear: 'build make work process settings engine develop design', money: 'money price cost revenue profit budget pay invest fund',
  time: 'time clock schedule date deadline fast speed', mail: 'mail email message contact send', cloud: 'cloud online web save', lock: 'lock secure security safe private privacy',
  star: 'star best quality top favourite favorite review', heart: 'love care health heart like', check: 'check test approve verify ok yes ready', globe: 'global world globe market international language',
  home: 'home house base office', book: 'learn book read teach train knowledge docs', cart: 'shop buy cart order sell store', leaf: 'green nature leaf eco sustain environment', bolt: 'power energy bolt quick electric',
  shield: 'protect shield trust guard risk', phone: 'phone mobile app call device' };
const iconFor = (w) => { w = w.toLowerCase().trim(); if (!w) return ''; if (ICONS[w]) return w; for (const k in CALLS) if (CALLS[k].split(' ').some((c) => w === c || w === c + 's' || (w.length > 3 && c.indexOf(w) === 0))) return k; return ''; };

// ---- the slides: shapes and roles, never a fixed colour. s is the state a version is drawn from.
function slides(P, s) {
  const stepsIn = stepList(s), pts = s.points.split('\n').map((x) => x.trim()).filter(Boolean), title = s.title.trim();
  const n = itemsOf(s), many12 = n > 6, F = s.shape, its = P.set(n), five = P.set(5), glow = P.look === 'neon' && P.onDark ? ' filter="url(#glow)"' : '';
  const nameOf = (i) => (stepsIn.length >= 2 ? stepsIn[i] : pts[i]) || '';
  const stat = (i) => +(s.stat[i] || 0), anyStat = /[12]/.test(s.stat.slice(0, n)), doneN = Array.from({ length: n }, (_, i) => stat(i)).filter((v) => v === 2).length;
  const icons = s.words.split(',').map(iconFor);
  const figs = figsIn(s.nums), p2 = (i) => (i < 9 ? '0' : '') + (i + 1), MARKS = 'ABCDEFGHIJKL';
  const useF = figs.length >= 2 ? figs : figs.length === 1 && s.live && s.live.length ? figs.concat([['', 75], ['', 50]]) : [25, 50, 75, 90, 60, 40, 85, 30, 70, 55, 95, 45].slice(0, n).map((v) => ['', v]), vals = useF.map((f) => f[1]), top = Math.max.apply(null, useF.map((f) => f[1])) || 1;
  const pcts = vals.map((v) => (top <= 100 ? v : v / top * 100)), show1 = (v) => (top <= 100 ? v + '%' : String(v)), own1 = s.figAs || [], shown = vals.map((v, i) => own1[i] ? esc(own1[i]) : show1(v)), allShown = shown;   // figAs: a figure as he wrote it, € and all
  const fname = (k, ph) => (useF[k % useF.length][0] ? esc(cut(useF[k % useF.length][0], 16)).toUpperCase() : ph), fnames = useF.map((f) => (f[0] ? f[0].toUpperCase() : '[FIGURE]'));
  const bigI = useF.reduce((b, f, i) => (f[1] > useF[b][1] ? i : b), 0), bigN = useF[bigI][0] || 'Our best figure', VS = vsRows(s.vs).length >= 2 ? vsRows(s.vs) : [['', 62, 80, ''], ['', 45, 40, ''], ['', 30, 66, ''], ['', 50, 57, '']], best = VS.reduce((b, r, i) => { const g = r[1] ? (r[2] - r[1]) / Math.abs(r[1]) : 0; return g > b[1] ? [i, g] : b; }, [-1, 0])[0], firstN = esc(nameOf(0) || 'the first step'), lastN = esc(nameOf(n - 1) || 'the last');
  const HL = { '[Your process]': NUMW[n] + ' steps take us from ' + firstN + ' to ' + lastN, '[Your timeline]': 'From ' + firstN + ' to ' + lastN + ', in ' + n + ' milestones', '[Your figures]': esc(bigN) + ' leads at ' + show1(useF[bigI][1]), '[Your key figures]': 'Where we stand, in six figures', '[Next steps]': NUMW[n] + ' things we do next',
    '[Your agenda]': 'What we cover today', '[Your comparison]': 'Two options, one choice', '[Where you are going]': 'We grow through ' + n + ' milestones', '[From lead to customer]': 'From lead to customer in four stages', '[From start to end]': 'How we get from start to end', '[From source to customer]': 'Five stages from source to customer',
    '[Roadmap by quarter]': 'What we deliver, quarter by quarter', '[Two by two]': 'What we do first, and what we drop', '[Your pyramid]': 'What everything else stands on', '[Your flywheel]': 'Each step speeds up the next', '[The customer journey]': 'Where customers smile, and where they struggle', '[Lanes]': 'Who does what, and when',
    '[A decision tree]': 'How we decide', '[Steps with detail]': 'Each step, one at a time', '[Strengths and weaknesses]': 'Where we are strong, and where we are not', '[Your team]': 'The people behind it', '[Then and now]': best < 0 ? 'Nothing grew since last time' : esc(VS[best][0] || 'One figure') + ' grew most: ' + rise(VS[best][1], VS[best][2]) };
  const said = (t) => (s.says && t in s.says ? s.says[t] || ' ' : '') || (TR[s.lang] && TR[s.lang][t]) || (s.heads && s.lang === 'en' && HL[t]) || t;
  const TS = 0.88 + 0.24 * s.type / 100, WADD = [0, 100, 300][s.weight] || 0, LW = 0.5 + s.line / 100, CM = s.corner / 50, FR = s.frame, HS = s.headS;
  let fixed = false;   // an approved page keeps all its words, also where the deck uses few
  const T = (x, y, size, txt, o = {}) => (s.few && !fixed && o.o && o.o <= 0.85 && size <= 14) ? '' : '<text x="' + x + '" y="' + y + '" font-size="' + +(size * TS).toFixed(1) + '"' + (o.w || WADD ? ' font-weight="' + ((o.w || 400) + WADD) + '"' : '') + (o.a ? ' text-anchor="' + o.a + '"' : '') + (o.ls ? ' letter-spacing="' + o.ls + '"' : '') + ' fill="' + (o.f || P.ink) + '"' + (o.o ? ' fill-opacity="' + o.o + '"' : '') + '>' + txt + '</text>';
  // the measured words of this page: FIT(list, size, room) gives one size and the lines of each
  const FAM = FONTS[s.font], wide1 = (o) => (x, z) => measure(x, (o.w || 400) + WADD, FAM) * z * TS + x.length * (o.ls || 0), FIT = (list, size, room, o = {}) => { const f = fitWords(list, size, room, wide1(o), o); return { z: f.z, how: f.how, L: f.L.map((l) => { const e = l.map(esc); if (l.z) e.z = l.z; return e; }) }; };
  const T1 = (x, y, size, txt, room, o = {}) => { const f = FIT([txt], size, room, Object.assign({ lines: 1, min: size * 0.7 }, o)); return T(x, y, f.z, f.L[0][0], o); };
  const unesc = (x) => x.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  const fill = (k, i, it) => P.look === 'soft' ? ' fill="url(#g' + (it.g || k + i) + ')"' : P.look === 'bold' ? ' fill="' + it.a + '"' : P.look === 'glass' ? ' fill="' + it.a + '" fill-opacity="0.26" stroke="' + it.a + '" stroke-width="1.5"' : ' fill="' + it.a + '" fill-opacity="0.1" stroke="' + it.a + '" stroke-width="2.5"' + glow;
  const stroke = (k, i, it, w) => ' fill="none" stroke-width="' + (P.look === 'bold' ? w * 1.25 : P.look === 'neon' ? w * 0.45 : w) * LW + '"' + (P.look === 'soft' ? ' stroke="url(#g' + (it.g || k + i) + ')"' : ' stroke="' + it.a + '"' + (P.look === 'glass' ? ' stroke-opacity="0.75"' : '') + glow);
  const main = (w) => ' fill="none" stroke="url(#gm)" stroke-width="' + (P.look === 'bold' ? w * 1.25 : P.look === 'neon' ? w * 0.4 : w) * LW + '"' + (P.look === 'glass' ? ' stroke-opacity="0.8"' : '') + glow;
  // colour by meaning: a page that shows a named thing draws it in its own colour and the others quietly; byMean(names)(name, its colour otherwise)
  const has = (x) => !!x && s.mean[meanKey(x)] !== undefined, byMean = (names) => { const on = names.some(has); return (x, it) => (!on ? it : P.mean[has(x) ? s.mean[meanKey(x)] : 6]); };
  const SW = s.font === 'modern' ? 1 : 1.16;   // small letters of the two serif fonts run wider than the measure says
  const RX = s.logoAt === 'tr' && s.secCol ? 826 : 888;   // where the small marks at the top right end
  const legend = (names) => { const e = []; names.filter(has).forEach((x) => { const j = s.mean[meanKey(x)], q = e.find((y) => y[0] === j); if (!q) e.push([j, [x]]); else if (q[1].indexOf(x) < 0) q[1].push(x); }); if (!e.length) return '';
    const slim = names.length > 8;   // a full page: each entry is one thing, so that it stays within 80
    const f = FIT(e.map((q) => (slim ? '\u25cf ' : '') + q[1].join(', ')), 11, (HS === 'centre' ? 300 : 540) / e.length - 24, { lines: 1, min: 8.5 }); let x = RX, o = '';
    for (let j = e.length - 1; j >= 0; j--) { o += T(x, 47, f.z, f.L[j][0], slim ? { a: 'end', f: P.mean[e[j][0]].lab } : { a: 'end' }); x -= wide1({})(unesc(f.L[j][0]), f.z) * SW + (slim ? 14 : 10); if (slim) continue; o += '<circle cx="' + x.toFixed(1) + '" cy="43.5" r="4.5" fill="' + P.mean[e[j][0]].a + '"/>'; x -= 20; } return '<g class="mv" data-legend="1" style="--i:0">' + o + '</g>'; };
  // one small thing on each page wears the guest's colour: the line under the heading
  const gO = guestCol ? lch(guestCol) : null, UL = gO ? hex(P.onDark ? Math.max(gO.L, 0.66) : Math.min(gO.L, 0.56), gO.C, gO.H) : 'url(#gm)';
  const onIt = (it) => P.look === 'soft' || P.look === 'bold' ? it.on : P.ink;
  const G = (i, inner) => '<g class="mv" style="--i:' + i + '">' + inner + '</g>';
  const GS = (i, inner) => '<g class="mv" data-step="' + i + '" style="--i:' + i + '"' + (anyStat && stat(i) === 0 ? ' opacity="0.38"' : '') + '>' + inner + '</g>';
  // the family's own shapes: a box with its corners, and a token
  const arc = (r, x, y) => (r ? 'A' + r + ' ' + r + ' 0 0 1 ' + x + ' ' + y : '');
  const rr = (x, y, w, h, v) => { const [a, b, c, d] = v.map((q) => Math.min(q, w / 2, h / 2)); return 'M' + (x + a) + ' ' + y + 'H' + (x + w - b) + arc(b, x + w, y + b) + 'V' + (y + h - c) + arc(c, x + w - c, y + h) + 'H' + (x + d) + arc(d, x, y + h - d) + 'V' + (y + a) + arc(a, x + a, y) + 'Z'; };
  const ch = (x, y, w, h, v) => { const [a, b, c, d] = v.map((q) => Math.min(q, w / 2, h / 2)); return 'M' + (x + a) + ' ' + y + 'H' + (x + w - b) + 'L' + (x + w) + ' ' + (y + b) + 'V' + (y + h - c) + 'L' + (x + w - c) + ' ' + (y + h) + 'H' + (x + d) + 'L' + x + ' ' + (y + h - d) + 'V' + (y + a) + 'Z'; };
  const boxD = (x, y, w, h, onlyTop) => { const m = Math.min(w, h); let v, cutc = false;
    if (F === 'sharp') { cutc = true; const c = Math.min(26, m * 0.24); v = [0, c, 0, c]; } else if (F === 'round') v = [20, 20, 20, 20]; else if (F === 'circle') { const c = Math.min(44, m / 2); v = [c, c, c, c]; }
    else if (F === 'hex') { cutc = true; const c = Math.min(18, m * 0.2); v = [c, c, c, c]; } else if (F === 'blob') v = [Math.min(44, m * 0.4), 14, Math.min(38, m * 0.35), 18]; else v = [4, 4, 4, 4];
    v = v.map((q) => q * CM); if (onlyTop) v = [v[0], v[1], 0, 0]; return (cutc ? ch : rr)(x, y, w, h, v); };
  const tokD = (cx, cy, r) => { if (F === 'sharp') { const q = r * 1.18; return 'M' + cx + ' ' + (cy - q) + 'L' + (cx + q) + ' ' + cy + 'L' + cx + ' ' + (cy + q) + 'L' + (cx - q) + ' ' + cy + 'Z'; }
    if (F === 'hex') { const q = r * 1.1; return 'M' + [0, 1, 2, 3, 4, 5].map((k) => (cx + q * Math.cos((k * 60 - 90) * Math.PI / 180)).toFixed(1) + ' ' + (cy + q * Math.sin((k * 60 - 90) * Math.PI / 180)).toFixed(1)).join('L') + 'Z'; }
    if (F === 'blob') return 'M' + cx + ' ' + (cy - r) + 'C' + (cx + r * 0.75) + ' ' + (cy - r * 1.1) + ' ' + (cx + r * 1.2) + ' ' + (cy - r * 0.35) + ' ' + (cx + r * 1.05) + ' ' + (cy + r * 0.2) + 'C' + (cx + r * 0.9) + ' ' + (cy + r * 0.85) + ' ' + (cx + r * 0.3) + ' ' + (cy + r * 1.12) + ' ' + (cx - r * 0.25) + ' ' + (cy + r) + 'C' + (cx - r * 0.95) + ' ' + (cy + r * 0.85) + ' ' + (cx - r * 1.15) + ' ' + (cy + r * 0.2) + ' ' + (cx - r) + ' ' + (cy - r * 0.3) + 'C' + (cx - r * 0.85) + ' ' + (cy - r * 0.8) + ' ' + (cx - r * 0.5) + ' ' + (cy - r * 0.95) + ' ' + cx + ' ' + (cy - r) + 'Z';
    return 'M' + (cx - r) + ' ' + cy + 'a' + r + ' ' + r + ' 0 1 1 ' + (2 * r) + ' 0a' + r + ' ' + r + ' 0 1 1 ' + (-2 * r) + ' 0Z'; };
  const disc = (cx, cy, r) => (P.sh > 0.01 ? '<path d="' + tokD(cx, cy + 5, r + 2) + '" fill="#000" fill-opacity="' + P.sh.toFixed(3) + '"/>' : '') + '<path d="' + tokD(cx, cy, r) + '" fill="' + P.disc + '"/>';
  const ring = (cx, cy, r, attrs) => '<path d="' + tokD(cx, cy, r) + '" pathLength="100"' + attrs + '/>';
  const glyph = (key, cx, cy, size, colour, under) => '<g transform="translate(' + (cx - size / 2) + ' ' + (cy - size / 2) + ') scale(' + size / 24 + ')" fill="none" stroke="' + colour + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + iconMarks(key, s.icon, colour, under || P.disc) + '</g>';
  // a token of item i: its number, or the icon its word calls
  const tok = (i, it, cx, cy, r, mark) => (anyStat && stat(i) === 1 ? '<path d="' + tokD(cx, cy, r + 7) + '" fill="none" stroke="' + P.ink + '" stroke-width="2" stroke-dasharray="3 5"/>' : '') + (anyStat && n > 5 ? '<path d="' + tokD(cx, cy, r) + '" fill="' + P.disc + '"/>' : disc(cx, cy, r)) + (anyStat && stat(i) === 2 ? glyph('tick', cx, cy, r * 1.1, it.d) : icons[i] ? glyph(icons[i], cx, cy, r * 1.15, it.d) : T(cx, cy + r * 0.25, r * 0.68, mark, { a: 'middle', w: 300, f: it.d }));
  const pane = (p) => FR === 'panes' && P.glass > 0.005 ? '<polygon points="' + p + '" fill="#fff" fill-opacity="' + P.glass.toFixed(3) + '"/>' : '';
  const deco = FR === 'band' ? '<rect width="26" height="540" fill="url(#gmv)"/><rect x="34" width="3" height="540" fill="url(#gmv)" fill-opacity="0.5"/>'
    : FR === 'frame' ? '<rect x="22" y="22" width="916" height="496" rx="' + 14 * CM + '" fill="none" stroke="url(#gm)" stroke-width="' + 2 * LW + '" stroke-opacity="0.75"/><rect x="22" y="22" width="70" height="5" fill="url(#gm)"/><rect x="868" y="513" width="70" height="5" fill="url(#gm)"/>'
    : FR === 'orbit' ? '<circle cx="915" cy="565" r="250" fill="none" stroke="url(#gm)" stroke-width="' + 44 * LW + '" stroke-opacity="0.2"/><circle cx="915" cy="565" r="305" fill="none" stroke="' + P.ink + '" stroke-opacity="0.14" stroke-width="1.5"/><circle cx="60" cy="-20" r="110" fill="none" stroke="url(#gm)" stroke-width="' + 18 * LW + '" stroke-opacity="0.16"/>' : '';
  const bg = s._bare ? '' : '<rect width="960" height="540" fill="url(#gbg)"/><use href="#ground"/>' + deco;
  const prog = anyStat ? T(888, 58, 11, doneN + ' OF ' + n + ' DONE', { a: 'end', ls: 2 }) + '<rect x="708" y="70" width="180" height="4" rx="2" fill="' + P.ink + '" fill-opacity="0.18"/><rect x="708" y="70" width="' + (180 * doneN / n).toFixed(1) + '" height="4" rx="2" fill="url(#gm)"/>' : '';
  // a heading: shrinks, then stands on two lines; where the progress stands beside it there is less room
  const head = (kick, ttl, plus) => { const f = FIT([unesc(said(ttl)) + (plus || '')], 30, HS === 'centre' ? (anyStat ? 440 : 800) : anyStat ? 610 : 816, { w: 300, one: 24, min: 16 }), l = f.L[0], up = l.length > 1 ? f.z + 2 : 0, y = (HS === 'bar' ? 96 : 92) + (up ? 4 : 0), ky = up ? 46 : 52;
    const ls = (x, o) => l.map((q, j) => T(x, y - (l.length - 1 - j) * up, f.z, q, o)).join('');
    return HS === 'centre' ? T(480, ky, 11, kick, { a: 'middle', ls: 5, o: 0.65 }) + ls(480, { a: 'middle', w: 300 }) + '<rect x="420" y="108" width="120" height="5" rx="2.5" fill="' + UL + '"/>'
      : HS === 'bar' ? '<rect x="-120" y="-80" width="1200" height="204" fill="url(#gm)" fill-opacity="0.24"/><rect x="-120" y="122" width="1200" height="3" fill="' + UL + '"/>' + T(72, ky, 11, kick, { ls: 5, o: 0.65 }) + ls(72, { w: 300 })
      : T(72, ky, 11, kick, { ls: 5, o: 0.65 }) + ls(72, { w: 300 }) + '<rect x="72" y="108" width="120" height="5" rx="2.5" fill="' + UL + '"/>'; };
  const wide = '600,0 960,0 960,540 380,540';
  const card = (x, y, w, h) => '<path d="' + boxD(x, y, w, h) + '" fill="#fff" fill-opacity="' + (P.onDark ? 0.07 : 0.5) + '" stroke="#fff" stroke-opacity="0.2"/>';
  const NAMES = NUMW.slice(1).map((x) => x.toUpperCase());
  // an item where many stand on a page: its disc and its mark, no shadow and no ring, so that a page of twelve stays within 80 things
  const tokL = (i, it, cx, cy, r, mark) => '<path d="' + tokD(cx, cy, r) + '" fill="' + P.disc + '" stroke="' + (anyStat && stat(i) === 1 ? P.ink : it.a) + '" stroke-width="2"' + (anyStat && stat(i) === 1 ? ' stroke-dasharray="3 4"' : '') + '/>' + (anyStat && stat(i) === 2 ? glyph('tick', cx, cy, r * 1.1, it.d) : icons[i] ? glyph(icons[i], cx, cy, r * 1.15, it.d) : T(cx, cy + r * 0.28, r * 0.8, mark, { a: 'middle', f: it.d }));
  // point at it: one thing of a chart carries a callout, the rest of the chart steps back
  const callOf = (pg, max) => { const c = s.call && s.call[pg]; return c && c.i >= 0 && c.i < max ? c : null; }, far = (c) => (c ? ' opacity="0.28"' : '');
  const GP = (pg, c, i, inner, o) => '<g class="mv" data-point="' + pg + ':' + i + '" style="--i:' + i + ';cursor:pointer"' + (c && c.i !== i ? ' opacity="0.28"' : o || '') + '>' + inner + '</g>';
  const callout = (c, it, q) => { const f = FIT([c.t || '[So what]'], 15, 190, { min: 10 }), l = f.L[0], w = 218, h = l.length * (f.z + 3) + 20; let x = clamp(q.x - w / 2, 60, 900 - w), y, tip;
    if (q.low && q.down + 10 + h <= q.low) q.up = -99;
    if (q.up - 10 - h >= 130 && !q.side) { y = q.up - 10 - h; tip = (q.x - 9) + ',' + (y + h - 1) + ' ' + (q.x + 9) + ',' + (y + h - 1) + ' ' + q.x + ',' + (y + h + 9); }
    else if (q.right) { const left = q.right + 12 + w > 915; x = left ? q.left - 12 - w : q.right + 12; y = clamp(q.mid - h / 2, 130, 480 - h); const e = left ? x + w - 1 : x + 1; tip = e + ',' + (q.mid - 8) + ' ' + e + ',' + (q.mid + 8) + ' ' + (left ? e + 10 : e - 10) + ',' + q.mid; }
    else { y = q.down + 10; tip = (q.x - 9) + ',' + (y + 1) + ' ' + (q.x + 9) + ',' + (y + 1) + ' ' + q.x + ',' + (y - 9); }
    return '<g class="mv" data-callout="1" style="--i:6"><rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w + '" height="' + h.toFixed(1) + '" rx="' + (4 + 6 * CM).toFixed(1) + '" fill="' + P.disc + '" stroke="' + it.a + '" stroke-width="2"/><polygon points="' + tip + '" fill="' + it.a + '"/>' + TL(x + w / 2, y + 10 + f.z * 0.95, f.z, l, { a: 'middle' }) + '</g>'; };
  const wrap2 = (x, q) => { const ws = x.split(/\s+/).filter(Boolean); let a = ''; while (ws.length && (a + ' ' + ws[0]).trim().length <= q) a = (a + ' ' + ws.shift()).trim(); if (!a) a = cut(ws.shift(), q); const b = ws.join(' '); return (b ? [a, cut(b, q)] : [a]).map(esc); };
  const TL = (x, y, size0, lines, o, up, size = lines.z || size0) => lines.map((l, j) => T(x, y + (up ? j - (lines.length - 1) : j) * (size + 2), size, l, o)).join('');
  const logo = (x, y, w, h, side) => (logoUrl && s.showLogo ? '<image href="' + logoUrl + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" preserveAspectRatio="' + side + ' meet"/>' : '');
  // his own logo, or his company's name; beside it, where there is one, the guest's logo behind a thin line
  const logos = (x, y, w, h, side, name) => { if (!guestUrl) return logo(x, y, w, h, side) || name; const own = !!(logoUrl && s.showLogo), no = { ls: 6 }, ow = own ? Math.min(w, h * logoAR) : wide1(no)('[YOUR COMPANY]', 12) * SW, gw = Math.min(150, 52 * guestAR), gh = gw / guestAR, x0 = /xMid/.test(side) ? x + w / 2 - (ow + 36 + gw) / 2 : x, my = y + h / 2, n1 = (v) => +v.toFixed(1);
    return (own ? logo(n1(x0), y, n1(ow), h, 'xMinYMid') : T(n1(x0), my + 4, 12, '[YOUR COMPANY]', no)) + '<rect x="' + n1(x0 + ow + 17) + '" y="' + (my - 22) + '" width="1.5" height="44" fill="' + P.ink + '" fill-opacity="0.45"/><image href="' + guestUrl + '" x="' + n1(x0 + ow + 36) + '" y="' + n1(my - gh / 2) + '" width="' + n1(gw) + '" height="' + n1(gh) + '" preserveAspectRatio="xMidYMid meet"/>'; };
  // which division this deck is for
  const divMark = (x, y, mid) => { if (!divOn(s)) return ''; const q = cut(s.div, 22).toUpperCase(), w = wide1({ ls: 2, w: 500 })(q, 11) * SW + 26, l = mid ? x - w / 2 : x; return '<g class="mv" data-div="1" style="--i:0"><rect x="' + l.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="24" rx="' + (12 * Math.min(1, CM)).toFixed(1) + '" fill="' + five[0].a + '"/>' + T(+(l + w / 2 + 1).toFixed(1), y + 16, 11, esc(q), { a: 'middle', ls: 2, w: 500, f: five[0].on }) + '</g>'; };

  const fT = FIT([title || '[Your title]'], 58, 440, { w: 200, one: 40, min: 24 }), ttl = fT.L[0], two = ttl.length > 1, tsz = fT.z, upT = two ? Math.min(0, Math.round(72 - 1.75 * tsz)) : 0;   // above a large title of two lines the company stands a little higher
  const cover = bg + pane('500,0 740,0 500,540 260,540') + pane('700,0 960,0 960,300 640,540 460,540')
    + ring(735, 270, 168, main(36) + ' class="dr"') + '<circle cx="735" cy="270" r="206" fill="none" stroke="' + P.ink + '" stroke-opacity="0.16" stroke-width="1.5"/>'
    + disc(735, 270, 118) + '<path d="' + tokD(735, 270, 118) + '" fill="url(#gm)" fill-opacity="0.16"/>'
    + '<circle cx="589" cy="124" r="11" fill="' + five[0].a + '"/><circle cx="881" cy="124" r="8" fill="' + five[2].a + '"/><circle cx="881" cy="416" r="11" fill="' + five[4].a + '"/>'
    + T(735, 262, 13, '[YEAR]', { a: 'middle', ls: 5, o: 0.7 }) + T(735, 296, 26, '[Your mark]', { a: 'middle', w: 300 })
    + divMark(72, 84) + logos(72, 128 + upT, 170, 60, 'xMinYMid', T(72, 196 + upT, 12, '[YOUR COMPANY]', { ls: 6, o: 0.7 })) + TL(72, two ? 276 - tsz : 262, tsz, ttl, { w: 200 })
    + '<rect x="72" y="' + (two ? 302 : 290) + '" width="190" height="6" rx="3" fill="' + UL + '"/>' + T(72, two ? 348 : 336, 17, '[One line that says what this is about]', { w: 300, o: 0.85 });

  const auto = s.pages.split(',').filter((k) => PAGE[k] && !/^u\d+$/.test(k) && ['cover', 'agenda', 'closing', 'divider', 'questions', 'legal', 'menu', 'scan'].indexOf(k) < 0).map((k) => PAGE[k]).slice(0, NMAX);
  // the agenda: one column while it fits, then two; a list with more points than fit goes on, on a second page that says so
  const rowsA = pts.length ? pts.slice(0, 48) : auto.length >= 2 ? auto.concat(Array.from({ length: Math.max(0, s.count - auto.length) }, () => '')) : Array.from({ length: n }, () => ''), nA = rowsA.length;
  const small = (x) => (x ? x : '[Agenda point]'), fits2 = nA > 6 && FIT(rowsA.map(small), 16, 326, { w: 300, min: 12.5 }).how !== 'cut short', capA = nA <= 6 ? 6 : fits2 ? 12 : 6, agN = Math.ceil(nA / capA), agenda = [];
  for (let pg = 0; pg < agN; pg++) { const some = rowsA.slice(pg * capA, (pg + 1) * capA), m0 = some.length, itsA = P.set(nA), cols = fits2 && nA > 6 && m0 > 6 ? 2 : 1, per = cols === 2 ? Math.ceil(m0 / 2) : m0, rh = agN > 1 ? 330 / (cols === 2 ? 6 : Math.max(6, per)) : 330 / per, room = cols === 2 ? 326 : 410, fA = FIT(some.map(small), cols === 2 ? 16 : 18, room, { w: 300, one: 15, min: 12.5 });
    let a = bg + pane(wide) + head(pg ? '[CONTENTS] \u00b7 CONTINUED, ' + (pg + 1) + ' OF ' + agN : '[CONTENTS]', '[Your agenda]', pg ? ', continued' : '') + '<rect x="72" y="160" width="6" height="' + (cols === 2 || agN > 1 ? (rh * per).toFixed(0) : 330) + '" rx="3" fill="url(#gmv)"/>'
      + (cols === 2 ? '' : ring(800, 330, 118, main(26) + ' class="dr"') + disc(800, 330, 78) + T(800, 338, 22, '[Mark]', { a: 'middle', w: 300, o: 0.85 }));
    some.forEach((r, k) => { const i = pg * capA + k, it = itsA[i], c = cols === 2 && k >= per ? 1 : 0, x = c ? 498 : 112, y = 160 + (k - c * per) * rh, l = fA.L[k], dx = cols === 2 ? 62 : 84, mid = y + rh * 0.5;
      a += G(k, T(x, mid + 12, Math.min(38, rh * 0.62), p2(i), { w: 200, f: it.lab }) + TL(x + dx, mid + (l.length > 1 ? -1 : cols === 2 ? 7 : 2), fA.z, l, { w: 300 }) + (cols === 2 || l.length > 1 ? '' : T(196, mid + 22, 11, '[One line about it]', { o: 0.7 }))
        + (cols === 1 && k < m0 - 1 ? '<rect x="196" y="' + (y + rh - 1) + '" width="400" height="1" fill="' + P.ink + '" fill-opacity="0.15"/>' : '')); });
    if (pg < agN - 1) a += T(cols === 2 ? 134 : 196, 510, 11, 'Continues on the next page', { o: 0.86 });
    agenda.push(a); }

  // the process, defined by selection: its kind, its steps, and where you are
  const labR = Array.from({ length: n }, (_, i) => (nameOf(i) ? nameOf(i).toUpperCase() : '[STEP ' + NAMES[i] + ']'));
  // focus: one step stays lit, the others step back and the small words go: the page that enlarges it says them large
  const procDraw = (focus) => { const zoom = focus >= 0, T0 = T, tok0 = tok, tokL0 = tokL; let proc = '', lit = '';
  { const large = (f) => (i, it, cx, cy, r, mark) => f(i, it, cx, cy, i === focus ? r * (r < 18 ? 2.2 : 1.35) : r, mark), tok = zoom ? large(tok0) : tok0, tokL = zoom ? large(tokL0) : tokL0;
  const T = zoom ? () => '' : T0, TL = (x, y, size0, lines, o, up, size = lines.z || size0) => lines.map((l, j) => T(x, y + (up ? j - (lines.length - 1) : j) * (size + 2), size, l, o)).join(''), G = zoom ? (i, inner) => { const g = '<g class="mv" data-step="' + i + '" style="--i:' + i + '"'; if (i === focus) { lit = g + '>' + inner + '</g>'; return ''; } return g + ' opacity="0.34">' + inner + '</g>'; } : GS;
  const gap = n > 5 ? 18 : 30, w = (760 - (n - 1) * gap) / n;
  if (many12) proc += manyProc(T, TL, T0, G, tokL);
  else if (s.lp === 1) { const F1 = FIT(labR, w < 110 ? 11 : 12, w - 14, { ls: w < 110 ? 1 : 2, min: 8 });
    proc += '<rect x="80" y="450" width="800" height="3" fill="' + P.ink + '" fill-opacity="0.2"/>';
    its.forEach((it, i) => { const x = 100 + i * (w + gap), cx = x + w / 2, ty = 400 - (i + 1) * (230 / n), r = Math.min(28, w * 0.26), f = onIt(it);
      proc += G(i, '<path d="' + boxD(x, ty, w, 450 - ty) + '"' + fill('n', i, it) + '/>' + tok(i, it, cx, ty, r, p2(i)) + TL(cx, ty + r + 28, F1.z, F1.L[i], { a: 'middle', ls: w < 110 ? 1 : 2, f })
        + (450 - ty > 130 ? T(cx, ty + r + 36 + F1.L[i].length * 14, 11, '[What happens]', { a: 'middle', f, o: 0.85 }) : '')); });
    proc += T(480, 490, 12, '[Each step stands on the one before]', { a: 'middle', o: 0.7 });
  } else if (s.lp === 2) { const F2 = FIT(labR, 12, 190, { ls: 2, min: 9 });
    proc += '<circle cx="480" cy="322" r="132" fill="none" stroke="' + P.ink + '" stroke-opacity="0.2" stroke-width="2" stroke-dasharray="4 8"/>' + ring(480, 322, 62, main(12) + ' class="dr"') + disc(480, 322, 50) + T(480, 327, 14, '[Goal]', { a: 'middle', o: 0.9 });
    its.forEach((it, i) => { const a = (-90 + i * 360 / n) * Math.PI / 180, cx = 480 + 132 * Math.cos(a), cy = 322 + 132 * Math.sin(a), co = Math.cos(a), si = Math.sin(a);
      proc += G(i, ring(cx, cy, 40, stroke('n', i, it, 8)) + tok(i, it, cx, cy, 31, p2(i))
        + TL(cx + (co > 0.3 ? 52 : co < -0.3 ? -52 : 0), cy + (Math.abs(co) > 0.3 ? 4 - (F2.L[i].length - 1) * 7 : si < 0 ? -52 : 62), F2.z, F2.L[i], { a: co > 0.3 ? 'start' : co < -0.3 ? 'end' : 'middle', ls: 2 }, Math.abs(co) <= 0.3 && si < 0)); });
  } else if (s.lp === 3) { const F3 = FIT(labR, 12, n > 5 ? 102 : 104, { ls: 2, min: 8.5 });
    proc += '<polygon points="480,480 730,250 930,480" fill="' + P.ink + '" fill-opacity="0.1"/><polygon points="40,480 520,165 760,480" fill="url(#gm)" fill-opacity="' + (P.look === 'neon' ? 0.16 : P.look === 'glass' ? 0.36 : 0.9) + '"' + (P.look === 'neon' || P.look === 'glass' ? ' stroke="' + P.g1 + '" stroke-width="2"' + glow : '') + '/>'
      + '<polygon points="520,165 566,226 540,214 520,236 498,212 476,224" fill="#fff" fill-opacity="0.85"/><rect x="519" y="118" width="2.500" height="48" fill="' + P.ink + '"/><polygon points="521,118 560,131 521,144" fill="' + P.g2 + '"/>';
    its.forEach((it, i) => { const k = (i + 0.5) / n, cx = 120 + 380 * k, cy = 428 - 250 * k, r = n > 5 ? 21 : 25;
      proc += G(i, tok(i, it, cx, cy, r, p2(i)) + TL(cx - r - 12, cy + 4 - (F3.L[i].length - 1) * 7, F3.z, F3.L[i], { a: 'end', ls: 2 })); });
    proc += T(820, 210, 12, '[THE GOAL]', { a: 'middle', ls: 3 }) + T(820, 232, 11, '[What waits at the top]', { a: 'middle', o: 0.7 });
  } else if (s.lp === 4) {
    const F4 = FIT(labR, 12, 800 / n - 12, { ls: 2, min: 8.5 }), ry = (x) => 320 + 78 * Math.sin((x - 80) / 800 * Math.PI * 2.4), road = []; for (let x = 40; x <= 920; x += 20) road.push(x + ',' + ry(x).toFixed(1));
    proc += '<polyline points="' + road.join(' ') + '" fill="none" stroke="' + P.ink + '" stroke-opacity="0.16" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/><polyline points="' + road.join(' ') + '" fill="none" stroke="url(#gm)" stroke-width="3" stroke-dasharray="14 12"' + glow + '/>';
    its.forEach((it, i) => { const cx = 80 + 800 * (i + 0.5) / n, cy = ry(cx), up = cy < 320, q = F4.L[i].length;
      proc += G(i, ring(cx, cy, 33, stroke('n', i, it, 7)) + tok(i, it, cx, cy, 25, p2(i)) + TL(cx, up ? cy - 48 : cy + 60, F4.z, F4.L[i], { a: 'middle', ls: 2 }, up) + T(cx, up ? cy - 52 - q * 14 : cy + 64 + q * 14, 11, '[What happens]', { a: 'middle', o: 0.7 })); });
  } else if (s.lp === 5) {
    const fh = 290 / n, F5 = FIT(labR, n > 5 ? 11 : 12, 196, { ls: 2, min: 8.5 });
    its.forEach((it, i) => { const wt = 520 - i * (340 / n), wb = 520 - (i + 1) * (340 / n), y = 150 + i * fh, f = onIt(it), ym = y + fh / 2 - 3, ex = 330 + (wt + wb) / 4 + 8;
      proc += G(i, '<polygon points="' + (330 - wt / 2) + ',' + y + ' ' + (330 + wt / 2) + ',' + y + ' ' + (330 + wb / 2) + ',' + (y + fh - 6) + ' ' + (330 - wb / 2) + ',' + (y + fh - 6) + '"' + fill('n', i, it) + '/>'
        + TL(330, ym + 5 - (F5.L[i].length - 1) * 6, F5.z, F5.L[i], { a: 'middle', ls: 2, f })
        + '<rect x="' + ex + '" y="' + ym + '" width="' + (640 - ex) + '" height="1.5" fill="' + P.ink + '" fill-opacity="0.25"/>'
        + tok(i, it, 664, ym, Math.min(20, fh * 0.32), p2(i)) + T(698, ym + 2, 13, '[What happens here]', { w: 300 }) + T(698, ym + 19, 11, '[How many go on]', { o: 0.7 })); });
  } else if (s.lp === 6) {
    const aw = (800 - (n - 1) * 8) / n, F6 = FIT(labR, aw < 140 ? 10 : 12, aw - 48, { ls: aw < 140 ? 1 : 2, min: 7.5 });
    its.forEach((it, i) => { const x = 80 + i * (aw + 8), cx = x + aw / 2, f = onIt(it), tip = 22;
      proc += G(i, '<polygon points="' + x + ',236 ' + (x + aw - tip) + ',236 ' + (x + aw) + ',296 ' + (x + aw - tip) + ',356 ' + x + ',356 ' + (x + tip) + ',296"' + fill('n', i, it) + '/>'
        + TL(cx + 4, 300 - (F6.L[i].length - 1) * 6, F6.z, F6.L[i], { a: 'middle', ls: aw < 140 ? 1 : 2, f })
        + tok(i, it, cx, 196, 22, p2(i)) + T(cx, 392, 11, '[What happens]', { a: 'middle', o: 0.7 }) + T(cx, 410, 11, '[Who does it]', { a: 'middle', o: 0.7 })); });
  } else { const ls0 = w < 110 ? 1.5 : 2.5, F0 = FIT(labR, w < 110 ? 11 : 12, w - 12, { ls: ls0, min: 8 });
    its.forEach((it, i) => { const x = 100 + i * (w + gap), cx = x + w / 2, f = onIt(it), r = Math.min(36, w * 0.3);
      proc += G(i, (F === 'ribbon' ? '<rect x="' + x + '" y="200" width="' + w + '" height="180"' + fill('n', i, it) + '/><polygon points="' + x + ',380 ' + (x + w) + ',380 ' + cx + ',424"' + (P.look === 'soft' || P.look === 'bold' ? ' fill="' + it.b + '"' : fill('n', i, it)) + '/>'
          + (P.hi > 0.005 ? '<polygon points="' + x + ',200 ' + (x + w) + ',200 ' + x + ',330" fill="#fff" fill-opacity="' + P.hi.toFixed(3) + '"/>' : '')
          : '<path d="' + boxD(x, 200, w, 224) + '"' + fill('n', i, it) + '/>')
        + tok(i, it, cx, 200, r, p2(i))
        + TL(cx, 280, F0.z, F0.L[i], { a: 'middle', ls: ls0, f }) + T(cx, 308 + (F0.L[i].length - 1) * 12, 11, '[What happens', { a: 'middle', f, o: 0.85 }) + T(cx, 325 + (F0.L[i].length - 1) * 12, 11, 'in this step]', { a: 'middle', f, o: 0.85 })
        + '<circle cx="' + cx + '" cy="452" r="5" fill="' + it.a + '"/>' + T(cx, 482, 12, '[Result]', { a: 'middle', o: 0.8 })); });
  }

  } return proc + lit; };
  // seven to twelve steps: two rows, a grid, a wheel or finer levels, and fewer things for each step
  function manyProc(T, TL, T0, G, tokL) { let o = ''; const half = Math.ceil(n / 2), num = (i, x, y, z, a, f) => (anyStat && stat(i) === 2 ? glyph('tick', x + (a === 'end' ? -z / 2 : a ? 0 : z / 2), y - z * 0.35, z * 1.2, f) : T0(x, y, z, p2(i), { a, f }));
    if (s.lp === 1) { const sh = 330 / n, dx = Math.min(46, 520 / n), L = FIT(labR, Math.min(13, sh * 0.5), 760 - dx * n, { ls: 1.5, lines: 1, min: 9 });
      its.forEach((it, i) => { const x = 80 + i * dx, y = 480 - (i + 1) * sh, f = onIt(it); o += G(i, '<path d="' + boxD(x, y, 800 - i * dx, sh - 4) + '"' + fill('n', i, it) + '/>' + num(i, x + 14, y + sh / 2 + 2, Math.min(14, sh * 0.55), '', f) + TL(x + 46, y + sh / 2 + 2, L.z, L.L[i], { ls: 1.5, f })); }); }
    else if (s.lp === 2) { const R0 = 138, r = n > 9 ? 23 : 27, L = FIT(labR, 12, 215, { ls: 1.5, lines: 1, min: 9 });
      o += '<circle cx="480" cy="326" r="' + R0 + '" fill="none" stroke="' + P.ink + '" stroke-opacity="0.2" stroke-width="2" stroke-dasharray="4 8"/>' + ring(480, 326, 62, main(12) + ' class="dr"') + disc(480, 326, 50) + T(480, 331, 14, '[Goal]', { a: 'middle', o: 0.9 });
      its.forEach((it, i) => { const a = (-90 + i * 360 / n) * Math.PI / 180, co = Math.cos(a), si = Math.sin(a), mid = Math.abs(co) < 0.15, cx = 480 + R0 * co, cy = 326 + R0 * si; o += G(i, tokL(i, it, cx, cy, r, p2(i)) + TL(cx + (mid ? 0 : co > 0 ? r + 12 : -r - 12), cy + (mid ? (si < 0 ? -r - 9 : r + 18) : 4), L.z, L.L[i], { a: mid ? 'middle' : co > 0 ? 'start' : 'end', ls: 1.5 })); }); }
    else if (s.lp === 3) { const L = FIT(labR, 11, 104, { ls: 0.5, lines: 1, min: 8 });
      o += '<polygon points="480,480 730,250 930,480" fill="' + P.ink + '" fill-opacity="0.1"/><polygon points="40,480 520,165 760,480" fill="url(#gm)" fill-opacity="' + (P.look === 'neon' ? 0.16 : P.look === 'glass' ? 0.36 : 0.9) + '"/><polygon points="520,165 566,226 540,214 520,236 498,212 476,224" fill="#fff" fill-opacity="0.85"/><rect x="519" y="118" width="2.500" height="48" fill="' + P.ink + '"/><polygon points="521,118 560,131 521,144" fill="' + P.g2 + '"/>';
      its.forEach((it, i) => { const k = i / (n - 1), cx = 150 + 336 * k, cy = 480 - (cx - 40) * 0.656 + 3, r = 13; o += G(i, tokL(i, it, cx, cy, r, p2(i)) + TL(cx - r - 8, cy + 1, L.z, L.L[i], { a: 'end', ls: 0.5 })); });
      o += T(820, 210, 12, '[THE GOAL]', { a: 'middle', ls: 3 }) + T(820, 232, 11, '[What waits at the top]', { a: 'middle', o: 0.7 }); }
    else if (s.lp === 4) { const st = 770 / half, L = FIT(labR, 12, st - 14, { ls: 1.5, min: 8.5 }), d = 'M40 218H850A86 86 0 0 1 850 390H40';
      o += '<path d="' + d + '" fill="none" stroke="' + P.ink + '" stroke-opacity="0.16" stroke-width="40"/><path d="' + d + '" fill="none" stroke="url(#gm)" stroke-width="3" stroke-dasharray="14 12"' + glow + '/>';
      its.forEach((it, i) => { const low = i >= half, k = low ? i - half : i, cx = low ? 850 - (k + 0.5) * st : 72 + (k + 0.5) * st, cy = low ? 390 : 218; o += G(i, tokL(i, it, cx, cy, 25, p2(i)) + TL(cx, cy + 46, L.z, L.L[i], { a: 'middle', ls: 1.5 })); }); }
    else if (s.lp === 5) { const fh = 330 / n, L = FIT(labR, Math.min(12, fh * 0.48), 200, { ls: 1.5, lines: 1, min: 8.5 });
      its.forEach((it, i) => { const wt = 560 - i * (330 / n), wb = 560 - (i + 1) * (330 / n), y = 150 + i * fh, f = onIt(it); o += G(i, '<polygon points="' + (430 - wt / 2) + ',' + y + ' ' + (430 + wt / 2) + ',' + y + ' ' + (430 + wb / 2) + ',' + (y + fh - 4) + ' ' + (430 - wb / 2) + ',' + (y + fh - 4) + '"' + fill('n', i, it) + '/>' + TL(430, y + fh / 2 + 2, L.z, L.L[i], { a: 'middle', ls: 1.5, f }) + num(i, 764, y + fh / 2 + 3, Math.min(17, fh * 0.6), '', it.lab)); }); }
    else if (s.lp === 6) { const aw = (816 - (half - 1) * 6) / half, L = FIT(labR, 12, aw - 46, { ls: 1, min: 8 }), tip = 18;
      its.forEach((it, i) => { const low = i >= half, x = 72 + (low ? i - half : i) * (aw + 6), y = low ? 330 : 170, cx = x + aw / 2 + 4, f = onIt(it); o += G(i, '<polygon points="' + [[x, y], [x + aw - tip, y], [x + aw, y + 60], [x + aw - tip, y + 120], [x, y + 120], [x + tip, y + 60]].map((q) => q.map((v) => +v.toFixed(1)).join(',')).join(' ') + '"' + fill('n', i, it) + '/>' + num(i, cx, y + 42, 20, 'middle', f) + TL(cx, y + 70, L.z, L.L[i], { a: 'middle', ls: 1, f })); }); }
    else { const cols = n <= 8 ? 4 : n <= 10 ? 5 : 4, rows = Math.ceil(n / cols), cw = (816 - (cols - 1) * 14) / cols, chh = (334 - (rows - 1) * 16) / rows, flat = rows > 2, L = FIT(labR, 13, flat ? cw - 74 : cw - 20, { ls: 1.5, min: 8.5 });
      its.forEach((it, i) => { const x = 72 + (i % cols) * (cw + 14), y = 150 + Math.floor(i / cols) * (chh + 16), f = onIt(it), cx = x + cw / 2, l = L.L[i]; o += G(i, '<path d="' + boxD(x, y, cw, chh) + '"' + fill('n', i, it) + '/>' + (flat ? tokL(i, it, x + 34, y + chh / 2, 22, p2(i)) + TL(x + 66, y + chh / 2 + 4 - (l.length - 1) * 7, L.z, l, { ls: 1.5, f }) : tokL(i, it, cx, y + 48, 27, p2(i)) + TL(cx, y + 106, L.z, l, { a: 'middle', ls: 1.5, f }))); }); }
    return o; }
  // the large half of a page that enlarges one part of the page before it
  const beside = (x, big, kick, name, lines, it) => { const w = 888 - x, f = FIT([name], 30, w, { w: 300, one: 24, min: 15 }), l = f.L[0], y = 300 + (l.length - 1) * (f.z + 2); return G(0, T1(x, 232, 84, big, w, { w: 200, f: it.lab }) + T(x, 262, 11, kick, { ls: 4 }) + TL(x, 300, f.z, l, { w: 300 }) + '<rect x="' + x + '" y="' + (y + 16) + '" width="90" height="5" rx="2.5" fill="' + it.a + '"/>' + lines.map((q, j) => T1(x, y + 54 + j * 26, 14, q, w, { w: 300, o: 0.9 })).join('')); };
  const proc = bg + pane(wide) + head('[SECTION]', '[Your process]') + prog + procDraw(-1);
  const procZ = s.zoomP && s._bare ? its.map((it, i) => bg + pane(wide) + head('[SECTION]', '[Your process]') + '<g transform="' + (s.lp === 2 ? 'translate(-126 22) scale(0.94)' : s.lp === 3 || s.lp === 4 ? 'translate(30 126) scale(0.6)' : 'translate(32 118) scale(0.63)') + '">' + procDraw(i) + '</g>' + beside(620, p2(i), 'STEP ' + (i + 1) + ' OF ' + n + (anyStat ? ' \u00b7 ' + ['TO DO', 'DOING', 'DONE'][stat(i)] : ''), nameOf(i) || '[Step title]', ['[What happens in this step]', '[Who does it, and what they need]', '[How you know it is done]'], it)) : [];

  let tl = bg + pane(wide) + head('[SECTION]', '[Your timeline]') + prog;
  const R = n > 5 ? 44 : s.lt === 1 ? 48 : 58, mileR = labR.map((x, i) => (nameOf(i) ? x : '[MILESTONE]')), MF = FIT(mileR, n > 5 ? 11 : 12, 800 / n - 14, { ls: n > 5 ? 1 : 2, min: 8 }), mile = (i) => MF.L[i], whole = F === 'sharp' || F === 'hex' || F === 'blob';
  if (many12) { const per = Math.ceil(n / 2), st = 800 / per, L = FIT(mileR, 12, st - 14, { ls: 1.5, min: 8.5 });   // two rows, each read from left to right
    [[0, per, 208], [per, n, 376]].forEach(([from, to, y], row) => { const end = row ? 80 + (to - from) * st : 872, wy = (x) => y + (s.lt === 1 ? 13 * Math.sin((x - 80) / st * Math.PI) : 0), ln = []; for (let x = 80; x <= end; x += s.lt === 1 ? 8 : end - 80) ln.push(x.toFixed(1) + ',' + wy(x).toFixed(1));
      tl += '<polyline points="' + ln.join(' ') + '" fill="none" stroke="' + P.ink + '" stroke-opacity="0.22" stroke-width="5"/>' + (row ? '' : '<polygon points="870,' + (wy(872) - 9).toFixed(1) + ' 888,' + wy(872).toFixed(1) + ' 870,' + (wy(872) + 9).toFixed(1) + '" fill="' + P.ink + '" fill-opacity="0.5"/>');
      for (let i = from; i < to; i++) { const it = its[i], cx = 80 + (i - from + 0.5) * st, cy = wy(cx); tl += GS(i, tokL(i, it, cx, cy, 27, MARKS[i]) + TL(cx, y + 58, L.z, L.L[i], { a: 'middle', ls: 1.5 }) + T(cx, y + 62 + L.L[i].length * 15, 11, '[Date]', { a: 'middle', o: 0.7 })); } });
  } else if (s.lt === 1) {
    const wy = (x) => 300 + 26 * Math.sin((x - 80) / 800 * Math.PI * n), wave = []; for (let x = 80; x <= 880; x += 16) wave.push(x + ',' + wy(x).toFixed(1));
    tl += '<polyline points="' + wave.join(' ') + '" fill="none" stroke="' + P.ink + '" stroke-opacity="0.2" stroke-width="6" stroke-linecap="round"/>';
    its.forEach((it, i) => { const cx = 80 + 800 * (i + 0.5) / n, up = i % 2 === 0, cy = up ? 222 : 386, by = wy(cx);
      tl += GS(i, '<rect x="' + (cx - 1) + '" y="' + Math.min(cy, by) + '" width="2" height="' + Math.abs(by - cy) + '" fill="' + it.a + '"/><circle cx="' + cx + '" cy="' + by + '" r="7" fill="' + it.a + '"/>'
        + ring(cx, cy, R, stroke('n', i, it, 12)) + tok(i, it, cx, cy, R - 14, MARKS[i]) + TL(cx, up ? cy - R - 30 : cy + R + 26, MF.z, mile(i), { a: 'middle', ls: n > 5 ? 1 : 2 }, up) + T(cx, up ? cy - R - 14 : cy + R + 30 + mile(i).length * 14, 11, '[Date]', { a: 'middle', o: 0.7 })); });
  } else {
    tl += '<rect x="80" y="357" width="800" height="6" rx="3" fill="' + P.ink + '" fill-opacity="0.18"/>';
    its.forEach((it, i) => { const cx = 80 + 800 * (i + 0.5) / n;
      tl += GS(i, '<path d="' + tokD(cx, 236, R) + '" pathLength="100"' + stroke('n', i, it, 16) + (whole ? '' : ' stroke-dasharray="75 25" transform="rotate(' + (i % 2 ? 225 : 45) + ' ' + cx + ' 236)"') + '/>'
        + tok(i, it, cx, 236, R - 16, MARKS[i])
        + '<rect x="' + (cx - 1) + '" y="' + (236 + R) + '" width="2" height="' + (118 - R) + '" fill="' + it.a + '"/><circle cx="' + cx + '" cy="360" r="8" fill="' + it.a + '"/><circle cx="' + cx + '" cy="360" r="3" fill="' + P.disc + '"/>'
        + TL(cx, 400, MF.z, mile(i), { a: 'middle', ls: n > 5 ? 1 : 2 }) + T(cx, 408 + mile(i).length * 14, 11, '[Date]', { a: 'middle', o: 0.7 })); });
  }

  const fN = useF.map((f) => f[0]), MF1 = byMean(fN);
  let fig = bg + pane(wide) + head('[SECTION]', '[Your figures]') + legend(fN);
  const m = vals.length, pick = (k) => Math.round(k * 4 / Math.max(1, m - 1)), wide12 = P.set(NMAX), hue = (k, of) => Math.round(k * (NMAX - 1) / Math.max(1, of - 1));
  // five of a row at most; then two rows of rings
  const rings = (names, parts, words) => { const mi = byMean(names), q = names.length, two = q > 5, cols = two ? Math.ceil(q / 2) : q, gap = 14, cw = Math.min(192, (816 - (cols - 1) * gap) / cols), chh = two ? 160 : 310, x0 = (960 - cols * cw - (cols - 1) * gap) / 2, r = two ? 40 : Math.min(54, cw * 0.33), L = FIT(names, two ? 11 : 12, cw - 14, { ls: 1, min: 8 });
    return names.map((_, k) => { const ii = hue(k, q), it = mi(names[k], wide12[ii]), x = x0 + (k % cols) * (cw + gap), y = 150 + Math.floor(k / cols) * (chh + 12), cx = x + cw / 2, cy = y + (two ? 62 : 104), C = 2 * Math.PI * r, sw = two ? 9 : 11;
      return G(k, card(x, y, cw, chh) + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + P.ink + '" stroke-opacity="0.15" stroke-width="' + sw + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + stroke('h', ii, it, sw) + ' stroke-linecap="round" stroke-dasharray="' + (C * Math.min(1, Math.max(0, parts[k]))).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>'
        + T1(cx, cy + 7, two ? 19 : 24, words[k], r * 1.5, { a: 'middle', w: 300 }) + TL(cx, y + (two ? 126 : 206), L.z, L.L[k], { a: 'middle', ls: 1 })); }).join(''); };
  if (s.lf === 1 && m > 6) { const rh = 330 / m, L = FIT(fnames, Math.min(13, rh * 0.5), 184, { ls: 1, lines: 1, min: 8.5 });   // many bars lie down, so that each keeps its name
    vals.forEach((v, k) => { const ii = hue(k, m), y = 150 + k * rh, bw = Math.max(6, 530 * pcts[k] / 100); const it = MF1(fN[k], wide12[ii]); fig += G(k, TL(262, y + rh / 2 + 4, L.z, L.L[k], { a: 'end', ls: 1 }) + '<path d="' + boxD(280, y + 3, bw, rh - 6) + '"' + fill('h', ii, it) + '/>' + T(292 + bw, y + rh / 2 + 5, Math.min(16, rh * 0.6), shown[k], { w: 300 })); });
  } else if (s.lf === 0 && m > 4) fig += rings(fnames, pcts.map((v) => v / 100), shown);
  else if (s.lf === 1) {
    const bw = m > 5 ? 96 : 120, gp = m > 4 ? 36 : 60, bx = (960 - (m * bw + (m - 1) * gp)) / 2, FB = FIT(fnames, 12, bw + gp - 10, { ls: 2, min: 8 });
    fig += '<rect x="100" y="440" width="760" height="3" fill="' + P.ink + '" fill-opacity="0.2"/>';
    vals.forEach((v, k) => { const i = pick(k), it = MF1(fN[k], five[i]), x = bx + k * (bw + gp), h = Math.max(10, 250 * pcts[k] / 100);
      fig += G(k, '<path d="' + boxD(x, 440 - h, bw, h) + '"' + fill('f', i, it) + '/>' + T(x + bw / 2, 440 - h - 14, 26, shown[k], { a: 'middle', w: 300 }) + TL(x + bw / 2, 466, FB.z, FB.L[k], { a: 'middle', ls: 2 }) + (FB.L[k].length > 1 || m > 4 ? '' : T(x + bw / 2, 490, 11, '[What it measures]', { a: 'middle', o: 0.7 }))); });
  } else {
    const fx = (960 - (m * 192 + (m - 1) * 16)) / 2, FR4 = FIT(fnames, 12, 172, { ls: 2, min: 8.5 });
    vals.forEach((v, k) => { const i = pick(k), it = MF1(fN[k], five[i]), x = fx + k * 208, cx = x + 96;
      fig += G(k, card(x, 150, 192, 310) + '<circle cx="' + cx + '" cy="254" r="54" fill="none" stroke="' + P.ink + '" stroke-opacity="0.15" stroke-width="12"/>'
        + '<circle cx="' + cx + '" cy="254" r="54"' + stroke('f', i, it, 12) + ' stroke-linecap="round" stroke-dasharray="' + (339.3 * Math.min(100, pcts[k]) / 100).toFixed(1) + ' 339.3" transform="rotate(-90 ' + cx + ' 254)"/>'
        + T(cx, 264, shown[k].length > 4 ? 20 : 27, shown[k], { a: 'middle', w: 300 }) + TL(cx, 352, FR4.z, FR4.L[k], { a: 'middle', ls: 2 }) + T(cx, 384, 11, '[What it measures]', { a: 'middle', o: 0.7 })
        + '<rect x="' + (x + 40) + '" y="416" width="112" height="5" rx="2.5" fill="' + it.a + '"/>'); });
  }

  if (s.heads && s.lang === 'en') fig += T(480, 506, 13, 'So what: ' + esc(bigN) + ' is our strongest figure.', { a: 'middle' });
  let cmp = bg + pane(wide) + head('[SECTION]', '[Your comparison]');
  [[72, 0, 'A'], [496, 4, 'B']].forEach(([x, i, l], k) => { const it = five[i]; let inner = card(x, 150, 392, 330) + '<path d="' + boxD(x, 150, 392, 64, true) + '"' + fill('f', i, it) + '/>' + T(x + 28, 190, 15, '[OPTION ' + l + ']', { ls: 3, f: onIt(it) });
    for (let j = 0; j < 3; j++) { const y = 262 + j * 66; inner += '<circle cx="' + (x + 36) + '" cy="' + (y - 5) + '" r="6" fill="' + it.a + '"/>' + T(x + 58, y, 15, '[A point for this side]', { w: 300 }) + T(x + 58, y + 19, 11, '[One line more]', { o: 0.7 }); }
    cmp += G(k, inner); });
  cmp += disc(480, 315, 30) + T(480, 320, 14, 'vs', { a: 'middle', o: 0.85 });

  let prof = bg + pane(wide) + head('[TEAM]', '[Your profile]') + ring(250, 318, 132, main(14) + ' class="dr"') + disc(250, 318, 112)
    + (photoUrl ? '<clipPath id="pc"><path d="' + tokD(250, 318, 112) + '"/></clipPath><image href="' + photoUrl + '" x="130" y="198" width="240" height="240" preserveAspectRatio="xMidYMid slice" clip-path="url(#pc)" filter="url(#duo)"/>'
      : '<path d="' + tokD(250, 318, 112) + '" fill="url(#gm)" fill-opacity="0.16"/>' + T(250, 323, 14, '[Photo]', { a: 'middle', o: 0.7 }))
    + T(450, 226, 11, '[ROLE]', { ls: 5, o: 0.7 }) + T(450, 272, 40, '[Name]', { w: 200 }) + '<rect x="450" y="290" width="120" height="5" rx="2.5" fill="url(#gm)"/>' + T(450, 326, 14, '[One line about this person]', { w: 300, o: 0.85 });
  [[0, 0.8], [2, 0.65], [4, 0.9]].forEach(([i, v], j) => { const y = 378 + j * 44;
    prof += G(j, T(450, y, 12, '[SKILL]', { ls: 2 }) + '<rect x="560" y="' + (y - 9) + '" width="320" height="8" rx="4" fill="' + P.ink + '" fill-opacity="0.15"/><rect x="560" y="' + (y - 9) + '" width="' + 320 * v + '" height="8" rx="4" fill="' + five[i].a + '"' + glow + '/>'); });

  // his web address as a code to scan: the plate, and all its dark squares as one thing
  const web = webOf(s.link), code = web.ok ? scanCode(web.full) : null, codeAt = (x, y, w, plateD) => { const u = w / (code.n + 8), q = (v) => +v.toFixed(2); return '<path d="' + plateD + '" fill="' + P.plate + '"/><path data-code="1" d="' + code.runs.map((r) => 'M' + q(x + (r[0] + 4) * u) + ' ' + q(y + (r[1] + 4) * u) + 'h' + q(r[2] * u) + 'v' + q(r[3] * u) + 'h' + q(-r[2] * u) + 'Z').join('') + '" fill="url(#gq)"/>'; };
  // an address is never cut short: smaller, then on more lines
  const webLines = (size, min, room, most) => { const w1 = wide1({ w: 300 }), lay = (z) => { const out = ['']; (web.shown.match(/[^/.?&=_-]+[/.?&=_-]*|[/.?&=_-]+/g) || []).forEach((q) => { for (const part of w1(q, z) > room ? q.split('') : [q]) { if (w1(out[out.length - 1] + part, z) > room && out[out.length - 1]) out.push(''); out[out.length - 1] += part; } }); return out; };
    let z = size; while (z > min && lay(z).length > most) z -= 1; const l = lay(z).map(esc); l.z = z; return l; };
  const corner = code && s.linkAt ? codeAt(748, 314, 140, boxD(748, 314, 140, 140)) + TL(888, 472, 11, webLines(11, 7, 380, 1), { a: 'end' }) : '';
  const close = bg + pane('560,0 800,0 560,540 320,540') + pane('760,0 960,0 960,540 520,540') + ring(130, 270, 210, main(40) + ' class="dr"') + '<circle cx="130" cy="270" r="250" fill="none" stroke="' + P.ink + '" stroke-opacity="0.16" stroke-width="1.5"/>'
    + divMark(640, 92, true) + logos(565, 140, 150, 56, 'xMidYMid', T(640, 200, 12, '[YOUR COMPANY]', { a: 'middle', ls: 6, o: 0.7 })) + T(640, 268, 46, '[Your closing line]', { a: 'middle', w: 200 }) + '<rect x="560" y="294" width="160" height="6" rx="3" fill="' + UL + '"/>'
    + T(640, 342, 16, '[How to reach you]', { a: 'middle', w: 300, o: 0.85 }) + five.map((it, i) => '<circle cx="' + (600 + i * 20) + '" cy="386" r="5" fill="' + it.a + '"/>').join('') + corner;

  // your own slide: the blocks switched on, placed and styled by the family's rules
  const bl = s.blocks.split(',').filter(Boolean), hasT = bl.indexOf('title') >= 0, parts = bl.filter((b) => b !== 'title').slice(0, 4);
  let own = bg + pane(wide) + (hasT ? head('[YOUR OWN]', '[Your own slide]') : '');
  const y0 = hasT ? 150 : 60, H = 490 - y0, cols = parts.length > 3 ? 2 : parts.length, rows = parts.length > 3 ? 2 : 1;
  parts.forEach((b, k) => { const cw = (816 - (cols - 1) * 24) / (cols || 1), chh = (H - (rows - 1) * 24) / rows, x = 72 + (k % cols) * (cw + 24), y = y0 + Math.floor(k / cols) * (chh + 24), cx = x + cw / 2, cy = y + chh / 2, it = five[(k * 2) % 5], ii = (k * 2) % 5; let d = '';
    if (b === 'ribbons') { const q = Math.min(4, n), iw = (cw - (q - 1) * 12) / q; for (let j = 0; j < q; j++) { const jt = five[Math.round(j * 4 / Math.max(1, q - 1))], jx = x + j * (iw + 12); d += '<path d="' + boxD(jx, y + 24, iw, chh - 24) + '"' + fill('f', Math.round(j * 4 / Math.max(1, q - 1)), jt) + '/>' + disc(jx + iw / 2, y + 24, Math.min(20, iw * 0.3)) + T(jx + iw / 2, y + 30, Math.min(14, iw * 0.2), '0' + (j + 1), { a: 'middle', f: jt.d }); } }
    else if (b === 'ring') { const r = Math.min(cw, chh) * 0.4; d = ring(cx, cy, r, main(r * 0.22)) + disc(cx, cy, r * 0.68) + T(cx, cy + 6, Math.max(12, r * 0.18), '[Mark]', { a: 'middle', o: 0.85 }); }
    else if (b === 'cards') { const hh = (chh - 16) / 2; for (let j = 0; j < 2; j++) d += card(x, y + j * (hh + 16), cw, hh) + '<circle cx="' + (x + 28) + '" cy="' + (y + j * (hh + 16) + hh / 2) + '" r="7" fill="' + five[j * 4].a + '"/>' + T(x + 48, y + j * (hh + 16) + hh / 2 + 5, 14, '[A card]', { w: 300 }); }
    else if (b === 'figures') { const q = cw > 360 ? 3 : 2, r = Math.min(cw / q * 0.34, chh * 0.32), len = 2 * Math.PI * r; for (let j = 0; j < q; j++) { const fxx = x + cw * (j + 0.5) / q, jj = Math.round(j * 4 / Math.max(1, q - 1)); d += '<circle cx="' + fxx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + P.ink + '" stroke-opacity="0.15" stroke-width="10"/><circle cx="' + fxx + '" cy="' + cy + '" r="' + r + '"' + stroke('f', jj, five[jj], 10) + ' stroke-linecap="round" stroke-dasharray="' + (len * pcts[j % pcts.length] / 100).toFixed(1) + ' ' + len.toFixed(1) + '" transform="rotate(-90 ' + fxx + ' ' + cy + ')"/>' + T(fxx, cy + 7, Math.max(12, r * 0.42), shown[j % shown.length], { a: 'middle', w: 300 }); } }
    else if (b === 'picture') d = '<path d="' + boxD(x, y, cw, chh) + '"' + fill('f', ii, it) + '/><path d="' + boxD(x + 10, y + 10, cw - 20, chh - 20) + '" fill="' + P.disc + '"/>' + T(cx, cy + 5, 14, '[Picture]', { a: 'middle', o: 0.7 });
    else if (b === 'words') { d = T(x, y + 30, 20, '[A heading]', { w: 300 }) + '<rect x="' + x + '" y="' + (y + 44) + '" width="70" height="4" rx="2" fill="url(#gm)"/>'; for (let j = 0; j < 4; j++) d += T(x, y + 80 + j * 26, 13, '[A line of what you want to say]', { o: 0.8 }); }
    own += G(k, d); });
  if (!parts.length) own += T(480, 300, 16, 'Switch a block on under Create.', { a: 'middle', o: 0.7 });

  // more kinds of page: a divider, a statement, a team, next steps, questions
  const divider = bg + pane('500,0 740,0 500,540 260,540') + pane(wide) + '<text x="72" y="360" font-size="260" font-weight="200" fill="url(#gm)"' + glow + '>01</text><rect x="470" y="196" width="3" height="170" fill="' + (gO ? UL : P.ink + '" fill-opacity="0.3') + '"/>'
    + T(510, 236, 12, '[SECTION ONE]', { ls: 6, o: 0.7 }) + T(510, 292, 44, '[Section title]', { w: 200 }) + T(510, 336, 16, '[What this part is about]', { w: 300, o: 0.85 });
  const statement = bg + pane(wide) + '<text x="64" y="250" font-size="240" font-weight="500" font-family="Georgia, serif" fill="url(#gm)"' + glow + '>\u201c</text>'
    + T(150, 250, 36, '[One strong sentence', { w: 200 }) + T(150, 300, 36, 'that people remember]', { w: 200 }) + '<rect x="150" y="332" width="120" height="5" rx="2.5" fill="' + UL + '"/>' + T(150, 376, 15, '[Who said it]', { o: 0.9 }) + T(150, 398, 11, '[ROLE]', { ls: 4, o: 0.7 })
    + ring(800, 400, 90, main(18) + ' class="dr"');
  let team = bg + pane(wide) + head('[TEAM]', '[Your team]');
  [0, 1, 3, 4].forEach((i, k) => { const cx = 150 + k * 220, it = five[i];
    team += G(k, ring(cx, 280, 74, stroke('f', i, it, 10)) + disc(cx, 280, 60) + T(cx, 285, 12, '[Photo]', { a: 'middle', o: 0.7 }) + T(cx, 392, 18, '[Name]', { a: 'middle', w: 300 }) + T(cx, 416, 11, '[ROLE]', { a: 'middle', ls: 3, o: 0.7 }) + '<rect x="' + (cx - 30) + '" y="432" width="60" height="4" rx="2" fill="' + it.a + '"/>'); });
  let nextp = bg + pane(wide) + head('[WHAT NOW]', '[Next steps]') + prog;
  const rn = 320 / n;
  if (many12) { const per = Math.ceil(n / 2), rq2 = 330 / per, L = FIT(labR.map((_, i) => nameOf(i) || '[What happens next]'), 15, 240, { w: 300, min: 10.5 });
    its.forEach((it, i) => { const x = i >= per ? 488 : 72, y = 150 + (i % per) * rq2, cy = y + rq2 / 2, l = L.L[i]; nextp += GS(i, '<path d="' + boxD(x, y + 3, 400, rq2 - 8) + '" fill="#fff" fill-opacity="' + (P.onDark ? 0.06 : 0.45) + '"/>' + (anyStat && stat(i) === 2 ? glyph('tick', x + 32, cy - 1, 20, it.d) : T(x + 32, cy + 5, 17, p2(i), { a: 'middle', f: it.lab })) + TL(x + 62, cy + 4 - (l.length - 1) * 7, L.z, l, { w: 300 }) + T(x + 384, cy + 4, 11, '[WHEN]', { a: 'end', ls: 2, f: it.lab })); }); }
  else its.forEach((it, i) => { const y = 150 + i * rn, cy = y + rn / 2;
    nextp += GS(i, '<path d="' + boxD(72, y + 4, 816, rn - 8) + '" fill="#fff" fill-opacity="' + (P.onDark ? 0.06 : 0.45) + '"/>' + disc(112, cy, Math.min(20, rn * 0.32)) + (anyStat ? (stat(i) === 2 ? glyph('tick', 112, cy, Math.min(22, rn * 0.36), it.d) : stat(i) === 1 ? '<circle cx="112" cy="' + cy + '" r="5" fill="' + it.d + '"/>' : '') : glyph('check', 112, cy, Math.min(22, rn * 0.36), it.d))
      + T1(150, cy + 5, 16, nameOf(i) || '[What happens next]', 470, { w: 300 }) + T(640, cy + 4, 11, '[WHO]', { ls: 3, o: 0.7 }) + '<path d="' + boxD(740, cy - 13, 124, 26) + '"' + fill('n', i, it) + '/>' + T(802, cy + 4, 11, '[WHEN]', { a: 'middle', ls: 2, f: onIt(it) })); });
  const questions = bg + pane('500,0 740,0 500,540 260,540') + pane(wide) + ring(250, 280, 150, main(30) + ' class="dr"') + disc(250, 280, 108) + '<text x="250" y="334" font-size="150" font-weight="200" text-anchor="middle" fill="url(#gm)">?</text>'
    + T(480, 250, 12, '[OVER TO YOU]', { ls: 6, o: 0.7 }) + T(480, 306, 50, '[Questions]', { w: 200 }) + '<rect x="480" y="330" width="160" height="6" rx="3" fill="' + UL + '"/>' + T(480, 374, 16, '[How to reach you]', { w: 300, o: 0.85 }) + corner;

  // pages for a subject: metrics, finance, growth, sales, supply chain
  let metrics = bg + pane(wide) + head('[METRICS]', '[Your key figures]') + legend(fN.slice(0, 6));
  for (let k = 0; k < 6; k++) { const x = 72 + (k % 3) * 280, y = 146 + Math.floor(k / 3) * 176, it = byMean(fN.slice(0, 6))(fN[k % fN.length], five[k % 5]), sp = [];
    for (let j = 0; j < 8; j++) sp.push((x + 132 + j * 14) + ',' + (y + 118 - 40 * (0.5 + 0.5 * Math.sin(j * 0.9 + k * 1.7)) * (0.4 + j / 10)).toFixed(1));
    metrics += G(k, card(x, y, 256, 158) + T(x + 22, y + 34, 11, fname(k, '[METRIC]'), { ls: 3, o: 0.7 }) + T(x + 22, y + 90, allShown[k % allShown.length].length > 3 ? 30 : 40, allShown[k % allShown.length], { w: 200 }) + T(x + 22, y + 126, 11, '[Against last time]', { f: it.lab })
      + '<polyline points="' + sp.join(' ') + '" fill="none" stroke="' + it.a + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"' + glow + '/>'); }
  let finance = bg + pane(wide) + head('[FINANCE]', '[From start to end]') + '<rect x="100" y="440" width="760" height="3" fill="' + P.ink + '" fill-opacity="0.2"/>';
  const br = [[0, 150, 'START'], [150, 60, 'MORE'], [210, 45, 'MORE'], [255, -60, 'LESS'], [0, 195, 'END']];
  const cF = callOf('finance', 5);
  br.forEach(([from, by, nm], k) => { const x = 120 + k * 150, it = five[k], up = by >= 0, yTop = 440 - (up ? from + by : from), level = 440 - (from + by);
    finance += GP('finance', cF, k, '<path d="' + boxD(x, yTop, 110, Math.abs(by)) + '"' + (up ? fill('f', k, it) : ' fill="' + P.ink + '" fill-opacity="0.14" stroke="' + it.a + '" stroke-width="2" stroke-dasharray="6 5"') + '/>'
      + T(x + 55, yTop - 12, 14, (k === 0 || k === 4 ? '' : up ? '+ ' : '\u2212 ') + '[Amount]', { a: 'middle', w: 300 }) + T(x + 55, 468, 12, '[' + nm + ']', { a: 'middle', ls: 2 }) + T(x + 55, 488, 11, '[What it is]', { a: 'middle', o: 0.7 })
      + (k < 4 ? '<rect x="' + (x + 110) + '" y="' + level + '" width="40" height="1.5" fill="' + P.ink + '" fill-opacity="0.4"/>' : '')); });
  if (cF) { const k = cF.i, [from, by] = br[k], yT = 440 - (by >= 0 ? from + by : from), x = 120 + k * 150; finance += callout(cF, five[k], { x: x + 55, up: yT - 30, right: x + 110, left: x, mid: yT + 8 }); }
  const gy = (x) => 430 - 250 * Math.pow((x - 100) / 760, 2.2), gp = []; for (let x = 100; x <= 860; x += 20) gp.push(x + ',' + gy(x).toFixed(1));
  const cG = callOf('growth', n);
  let growth = bg + pane(wide) + head('[GROWTH]', '[Where you are going]') + '<g' + far(cG) + '><rect x="100" y="432" width="780" height="2" fill="' + P.ink + '" fill-opacity="0.25"/>'
    + '<polygon points="100,432 ' + gp.join(' ') + ' 860,432" fill="url(#gm)" fill-opacity="' + (P.look === 'neon' ? 0.1 : 0.26) + '"/><polyline points="' + gp.join(' ') + '" fill="none" stroke="url(#gm)" stroke-width="' + (P.look === 'bold' ? 8 : 5) + '" stroke-linecap="round"' + glow + '/>'
    + '<polygon points="880,156 850,166 870,192" fill="' + P.g2 + '"/></g>';
  const GG = FIT(mileR, n > 5 ? 11 : 12, 760 / n - 30, { ls: n > 5 ? 1 : 2, min: 8 }), GN = many12 ? FIT(mileR, 13, 190, { ls: 1, lines: 1, min: 9 }) : null, perG = Math.ceil(n / 2);
  if (many12) its.forEach((it, i) => { const cx = 100 + 760 * (i + 0.6) / n, cy = gy(cx), lx = i >= perG ? 318 : 86, ly = 156 + (i % perG) * 27;   // many points keep their numbers; their names stand in the open corner
    growth += GP('growth', cG, i, '<rect x="' + (cx - 1) + '" y="' + cy.toFixed(1) + '" width="2" height="' + (432 - cy).toFixed(1) + '" fill="' + it.a + '" fill-opacity="0.6"/>' + tokL(i, it, cx, cy, 17, p2(i)) + (s.icon !== 'line' && icons.filter(Boolean).length > 8 ? T(lx, ly, GN.z, p2(i) + '  ' + GN.L[i][0], { ls: 1 }) : T(lx, ly, 12, p2(i), { f: it.lab }) + T(lx + 24, ly, GN.z, GN.L[i][0], { ls: 1 })), anyStat && stat(i) === 0 ? ' opacity="0.38"' : ''); });
  else its.forEach((it, i) => { const cx = 100 + 760 * (i + 0.6) / n, cy = gy(cx);
    growth += GP('growth', cG, i, '<rect x="' + (cx - 1) + '" y="' + cy.toFixed(1) + '" width="2" height="' + (432 - cy).toFixed(1) + '" fill="' + it.a + '" fill-opacity="0.6"/>' + tok(i, it, cx, cy, 22, p2(i)) + TL(cx - 6, cy - 36, GG.z, GG.L[i], { a: 'end', ls: n > 5 ? 1 : 2 }, true) + T(cx, 456, 11, '[Date]', { a: 'middle', o: 0.7 }), anyStat && stat(i) === 0 ? ' opacity="0.38"' : ''); });
  if (cG) { const cx = 100 + 760 * (cG.i + 0.6) / n, cy = gy(cx); growth += callout(cG, its[cG.i], { x: cx, up: many12 ? cy - 20 : cy - 40 - GG.L[cG.i].length * 14, down: cy + (many12 ? 17 : 24), low: 436 }); }
  let sales = bg + pane(wide) + head('[SALES]', '[From lead to customer]') + legend(fN.slice(0, 3));
  [0, 1, 3, 4].forEach((i, k) => { const it = five[i], wt = 400 - k * 80, wb = 400 - (k + 1) * 80, y = 150 + k * 78;
    sales += G(k, '<polygon points="' + (290 - wt / 2) + ',' + y + ' ' + (290 + wt / 2) + ',' + y + ' ' + (290 + wb / 2) + ',' + (y + 70) + ' ' + (290 - wb / 2) + ',' + (y + 70) + '"' + fill('f', i, it) + '/>' + T(290, y + 40, 12, '[STAGE ' + NAMES[k] + ']', { a: 'middle', ls: 2, f: onIt(it) })); });
  vals.slice(0, 3).forEach((v, k) => { const y = 150 + k * 106, it = byMean(fN.slice(0, 3))(fN[k], five[[0, 2, 4][k]]);
    sales += G(k + 4, card(560, y, 328, 92) + '<rect x="560" y="' + (y + 18) + '" width="5" height="56" rx="2.5" fill="' + it.a + '"/>' + T(590, y + 58, shown[k].length > 3 ? 28 : 36, shown[k], { w: 200 }) + T(720, y + 42, 12, fname(k, '[FIGURE]'), { ls: 2 }) + T(720, y + 62, 11, '[What it measures]', { o: 0.7 })); });
  let supply = bg + pane(wide) + head('[SUPPLY CHAIN]', '[From source to customer]') + '<rect x="140" y="248" width="680" height="4" rx="2" fill="url(#gm)" fill-opacity="0.5"/>';
  [['globe', 'SOURCE'], ['gear', 'MAKE'], ['home', 'STORE'], ['rocket', 'SHIP'], ['people', 'DELIVER']].forEach(([ic, nm], i) => { const cx = 140 + i * 170, it = five[i];
    supply += G(i, ring(cx, 250, 52, stroke('f', i, it, 8)) + disc(cx, 250, 42) + glyph(ic, cx, 250, 40, it.d) + T(cx, 334, 12, '[' + nm + ']', { a: 'middle', ls: 3 })
      + card(cx - 70, 356, 140, 84) + T(cx, 394, 20, '[00]', { a: 'middle', w: 300 }) + T(cx, 418, 11, '[Days or stock]', { a: 'middle', o: 0.7 })
      + (i < 4 ? '<path d="M' + (cx + 78) + ' 240l10 10-10 10" fill="none" stroke="' + P.ink + '" stroke-opacity="0.6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' : '')); });

  // a cover arranged anew for a square or an upright page
  const FW = FMT[s.fmt] || FMT.wide, tall = !!s._bare && (s.fmt === 'square' || s.fmt === 'upright');
  let coverTall = '';
  if (tall) { const W = FW[0], H = FW[1], r = Math.min(W * 0.27, H * 0.2, guestUrl || (logoUrl && s.showLogo) ? H * 0.155 : H), cy = H * 0.29, ty = H * 0.68, z = W / 960 < 0.7 ? 0.72 : 1;
    coverTall = pane((W * 0.5) + ',0 ' + W + ',0 ' + W + ',' + (H * 0.5) + ' ' + (W * 0.2) + ',' + H + ' 0,' + H + ' 0,' + (H * 0.6)) + ring(W / 2, cy, r, main(r * 0.2) + ' class="dr"') + disc(W / 2, cy, r * 0.7) + '<path d="' + tokD(W / 2, cy, r * 0.7) + '" fill="url(#gm)" fill-opacity="0.16"/>'
      + T(W / 2, cy - 8, 13 * z, '[YEAR]', { a: 'middle', ls: 5, o: 0.7 }) + T(W / 2, cy + 24, 26 * z, '[Your mark]', { a: 'middle', w: 300 })
      + logos(W / 2 - 85, H * 0.04, 170, 56, 'xMidYMid', T(W / 2, ty - 64 * z, 12, '[YOUR COMPANY]', { a: 'middle', ls: 6, o: 0.7 })) + divMark(W / 2, H * 0.9, true) + TL(W / 2, ty, tsz * z, ttl, { a: 'middle', w: 200 })
      + '<rect x="' + (W / 2 - 95) + '" y="' + (ty + (two ? tsz * z + 24 : 26)) + '" width="190" height="6" rx="3" fill="' + UL + '"/>' + T(W / 2, ty + (two ? tsz * z + 70 : 72), 16 * z, '[One line that says what this is about]', { a: 'middle', w: 300, o: 0.85 }); }

  // a shelf of business frameworks; each uses the steps named once
  let matrix = bg + pane(wide) + head('[PRIORITIES]', '[Two by two]') + '<rect x="148" y="150" width="2" height="322" fill="' + P.ink + '" fill-opacity="0.4"/><rect x="148" y="470" width="730" height="2" fill="' + P.ink + '" fill-opacity="0.4"/>'
    + '<text x="128" y="312" font-size="11" letter-spacing="3" text-anchor="middle" fill="' + P.ink + '" fill-opacity="0.7" transform="rotate(-90 128 312)">[IMPACT]</text>' + T(514, 498, 11, '[EFFORT]', { a: 'middle', ls: 3, o: 0.7 });
  [['DO FIRST', 0], ['PLAN', 1], ['DELEGATE', 3], ['DROP', 4]].forEach(([nm, i], k) => { const x = 170 + (k % 2) * 358, y = 150 + Math.floor(k / 2) * 158, it = five[i];
    matrix += G(k, '<path d="' + boxD(x, y, 342, 146) + '"' + fill('f', i, it) + '/>' + T(x + 24, y + 40, 14, '[' + nm + ']', { ls: 3, f: onIt(it) }) + T(x + 24, y + 70, 12, '[What belongs here]', { f: onIt(it), o: 0.85 }) + T(x + 24, y + 92, 12, '[And one more]', { f: onIt(it), o: 0.85 })); });
  let swot = bg + pane(wide) + head('[WHERE WE STAND]', '[Strengths and weaknesses]');
  [['S', 'STRENGTHS', 0], ['W', 'WEAKNESSES', 1], ['O', 'OPPORTUNITIES', 3], ['T', 'THREATS', 4]].forEach(([l, nm, i], k) => { const x = 72 + (k % 2) * 416, y = 140 + Math.floor(k / 2) * 176, it = five[i];
    swot += G(k, card(x, y, 400, 162) + '<path d="' + boxD(x, y, 84, 162) + '"' + fill('f', i, it) + '/>' + T(x + 42, y + 102, 56, l, { a: 'middle', w: 200, f: onIt(it) }) + T(x + 108, y + 40, 13, nm, { ls: 3 }) + T(x + 108, y + 74, 13, '[A point]', { w: 300, o: 0.85 }) + T(x + 108, y + 100, 13, '[A point]', { w: 300, o: 0.85 }) + T(x + 108, y + 126, 13, '[A point]', { w: 300, o: 0.85 })); });
  let pyramid = bg + pane(wide) + head('[LEVELS]', '[Your pyramid]') + prog;
  const ph = 330 / n, LP = FIT(labR, 13, 200, { ls: 2, lines: ph < 40 ? 1 : 2, min: 9 }), LW3 = FIT(labR, 12, 196, { ls: 2, lines: many12 ? 1 : 2, min: 9 }), LJ = FIT(labR, n > 5 ? 11 : 12, many12 ? 1520 / n - 20 : 760 / n - 12, { ls: n > 5 ? 1 : 2, lines: many12 ? 1 : 2, min: 8 });
  its.forEach((it, i) => { const y = 140 + i * ph, wt = 500 * i / n, wb = 500 * (i + 1) / n, ym = y + ph / 2, ex = 330 + (wt + wb) / 4 + 10;
    pyramid += GS(i, '<polygon points="' + (330 - wt / 2) + ',' + y + ' ' + (330 + wt / 2) + ',' + y + ' ' + (330 + wb / 2) + ',' + (y + ph - 6) + ' ' + (330 - wb / 2) + ',' + (y + ph - 6) + '"' + fill('n', i, it) + '/>'
      + '<rect x="' + ex + '" y="' + ym + '" width="' + Math.max(0, 630 - ex) + '" height="1.5" fill="' + P.ink + '" fill-opacity="0.25"/>' + (many12 ? T(652, ym + 5, 15, p2(i), { a: 'middle', f: it.lab }) : tok(i, it, 652, ym, Math.min(20, ph * 0.32), p2(i))) + TL(686, ym + 4 - (LP.L[i].length - 1) * 7, LP.z, LP.L[i], { ls: 2 })); });
  let fly = bg + pane(wide) + head('[MOMENTUM]', '[Your flywheel]') + prog + disc(480, 318, 62) + T(480, 323, 14, '[Growth]', { a: 'middle', o: 0.9 });
  its.forEach((it, i) => { const seg = 360 / n, a0 = (-90 + i * seg + (many12 ? 2 : 6)) * Math.PI / 180, a1 = (-90 + (i + 1) * seg - (many12 ? 11 : 12)) * Math.PI / 180, am = (a0 + a1) / 2, Rr = 128, px = (a, q) => (480 + q * Math.cos(a)).toFixed(1) + (q === Rr ? ' ' : ',') + (318 + q * Math.sin(a)).toFixed(1), co = Math.cos(am);
    fly += GS(i, '<path d="M' + px(a0, Rr) + 'A' + Rr + ' ' + Rr + ' 0 0 1 ' + px(a1, Rr) + '"' + stroke('n', i, it, 30) + '/><polygon points="' + px(a1, Rr - 24.01) + ' ' + px(a1, Rr + 24.01) + ' ' + (480 + Rr * Math.cos(a1 + 0.17)).toFixed(1) + ',' + (318 + Rr * Math.sin(a1 + 0.17)).toFixed(1) + '" fill="' + it.b + '"/>'
      + TL(480 + (Rr + (many12 ? 42 : 56)) * co, 318 + (Rr + (many12 ? 42 : 56)) * Math.sin(am) + 4, LW3.z, LW3.L[i], { a: co > (many12 ? 0.1 : 0.3) ? 'start' : co < -(many12 ? 0.1 : 0.3) ? 'end' : 'middle', ls: 2 })); });
  let journey = bg + pane(wide) + head('[EXPERIENCE]', '[The customer journey]') + prog;
  const mood = [0.35, 0.7, 0.25, 0.6, 0.9, 0.55, 0.3, 0.65, 0.45, 0.8, 0.6, 0.95], jx = (i) => 100 + 760 * (i + 0.5) / n, jy = (i) => 440 - 150 * mood[i];
  journey += '<rect x="80" y="252" width="800" height="1" fill="' + P.ink + '" fill-opacity="0.2"/><polyline points="' + its.map((_, i) => jx(i).toFixed(1) + ',' + jy(i).toFixed(1)).join(' ') + '" fill="none" stroke="url(#gm)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"' + glow + '/>' + T(80, 478, 10, '[FEELS WORSE]', { ls: 2, o: 0.6 }) + T(80, 276, 10, '[FEELS BETTER]', { ls: 2, o: 0.6 });
  if (many12) its.forEach((it, i) => { const y = i % 2 ? 222 : 186; journey += GS(i, TL(clamp(jx(i), 72 + 1520 / n / 2, 888 - 1520 / n / 2), y, LJ.z, LJ.L[i], { a: 'middle', ls: 1 }) + '<rect x="' + (jx(i) - 0.5).toFixed(1) + '" y="' + (y + 8) + '" width="1" height="' + (jy(i) - y - 22).toFixed(1) + '" fill="' + it.a + '" fill-opacity="0.5"/>' + tokL(i, it, jx(i), jy(i), 16, p2(i))); });
  else its.forEach((it, i) => { journey += GS(i, tok(i, it, jx(i), 206, 24, p2(i)) + TL(jx(i), 162, LJ.z, LJ.L[i], { a: 'middle', ls: n > 5 ? 1 : 2 }, true) + '<rect x="' + (jx(i) - 0.5).toFixed(1) + '" y="232" width="1" height="' + (jy(i) - 232).toFixed(1) + '" fill="' + it.a + '" fill-opacity="0.5"/><circle cx="' + jx(i) + '" cy="' + jy(i) + '" r="9" fill="' + it.a + '"/><circle cx="' + jx(i) + '" cy="' + jy(i) + '" r="4" fill="' + P.disc + '"/>' + T(jx(i), jy(i) + 28, 11, '[How it feels]', { a: 'middle', o: 0.7 })); });
  let lanes = bg + pane(wide) + head('[WHO DOES WHAT]', '[Lanes]') + prog;
  [0, 1, 2].forEach((l) => { lanes += '<path d="' + boxD(72, 150 + l * 112, 816, 100) + '" fill="#fff" fill-opacity="' + (P.onDark ? 0.05 : 0.4) + '"/><path d="' + boxD(72, 150 + l * 112, 92, 100) + '" fill="' + P.ink + '" fill-opacity="0.1"/>' + T(118, 204 + l * 112, 11, '[WHO]', { a: 'middle', ls: 3 }); });
  const LN = FIT(labR, 11, many12 ? 1.7 * 680 / (n + 0.7) - 14 : Math.min(104, 680 / n - 16) - 8, { ls: 1, min: 7.5 });
  if (many12) { const st = 680 / (n + 0.7), bw = 1.7 * st, of = (i) => [0, 1, 2, 1][i % 4], x0 = (i) => 184 + i * st, y0 = (i) => 150 + of(i) * 112 + 22;   // the boxes overlap sideways, each in its own lane, and a straight line joins them
    its.forEach((it, i) => { if (i < n - 1) { const x = x0(i + 1) + 0.35 * st, a = Math.min(y0(i), y0(i + 1)) + 56; lanes += '<rect x="' + (x - 1).toFixed(1) + '" y="' + a + '" width="2" height="56" fill="' + P.ink + '" fill-opacity="0.5"/>'; }
      lanes += GS(i, '<path d="' + boxD(x0(i), y0(i), bw, 56) + '"' + fill('n', i, it) + '/>' + TL(x0(i) + bw / 2, y0(i) + 32 - (LN.L[i].length - 1) * 6, LN.z, LN.L[i], { a: 'middle', ls: 1, f: onIt(it) })); }); }
  const lane = [0, 1, 1, 2, 0, 2], lw = Math.min(104, 680 / n - 16), lx = (i) => 190 + (680 / n) * i + (680 / n - lw) / 2, ly = (i) => 150 + lane[i] * 112 + 23;
  if (!many12) its.forEach((it, i) => { if (i < n - 1) { const x1 = lx(i) + lw, y1 = ly(i) + 27, x2 = lx(i + 1), y2 = ly(i + 1) + 27, mx = (x1 + x2) / 2; lanes += '<path d="M' + x1 + ' ' + y1 + 'H' + mx + 'V' + y2 + 'H' + x2 + '" fill="none" stroke="' + P.ink + '" stroke-opacity="0.5" stroke-width="1.5"/>'; }
    lanes += GS(i, '<path d="' + boxD(lx(i), ly(i), lw, 54) + '"' + fill('n', i, it) + '/>' + TL(lx(i) + lw / 2, ly(i) + 31 - (LN.L[i].length - 1) * 6, LN.z, LN.L[i], { a: 'middle', ls: 1, f: onIt(it) })); });
  const node = (x, y, w, i, txt) => '<path d="' + boxD(x - w / 2, y - 24, w, 48) + '"' + fill('f', i, five[i]) + '/>' + T(x, y + 5, 13, txt, { a: 'middle', f: onIt(five[i]) });
  const link = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'V' + ((y1 + y2) / 2) + 'H' + x2 + 'V' + y2 + '" fill="none" stroke="' + P.ink + '" stroke-opacity="0.45" stroke-width="1.5"/>';
  const tree = bg + pane(wide) + head('[DECIDE]', '[A decision tree]') + link(480, 194, 270, 276) + link(480, 194, 690, 276) + [160, 380, 580, 800].map((x, k) => link(k < 2 ? 270 : 690, 324, x, 396)).join('')
    + G(0, node(480, 170, 240, 0, '[A question]')) + T(350, 228, 11, 'YES', { a: 'middle', ls: 3 }) + T(610, 228, 11, 'NO', { a: 'middle', ls: 3 }) + G(1, node(270, 300, 200, 1, '[Then ask this]')) + G(2, node(690, 300, 200, 3, '[Or ask that]'))
    + [160, 380, 580, 800].map((x, k) => G(3 + k, card(x - 90, 396, 180, 64) + '<rect x="' + (x - 90) + '" y="408" width="5" height="40" rx="2.5" fill="' + five[[0, 1, 3, 4][k]].a + '"/>' + T(x, 424, 13, '[Outcome]', { a: 'middle', w: 300 }) + T(x, 444, 10, '[What follows]', { a: 'middle', o: 0.7 }))).join('');
  const person = (x, y, r, i, big) => ring(x, y, r + 8, stroke('f', i, five[i], 6)) + disc(x, y, r) + T(x, y + r + 26, big ? 14 : 12, '[Name]', { a: 'middle', w: 300 }) + (big ? T(x, y + r + 44, 10, '[ROLE]', { a: 'middle', ls: 3, o: 0.7 }) : '');
  const org = bg + pane(wide) + head('[PEOPLE]', '[Who leads what]') + [240, 480, 720].map((x) => link(480, 258, x, 270)).join('') + [240, 480, 720].map((x) => link(x, 378, x - 60, 418) + link(x, 378, x + 60, 418)).join('')
    + G(0, person(480, 178, 30, 2, true)) + [240, 480, 720].map((x, k) => G(1 + k, person(x, 302, 24, [0, 2, 4][k], true))).join('') + [240, 480, 720].map((x, k) => G(4 + k, person(x - 60, 442, 16, [0, 2, 4][k]) + person(x + 60, 442, 16, [0, 2, 4][k]))).join('');
  let road = bg + pane(wide) + head('[PLAN]', '[Roadmap by quarter]') + prog;
  ['Q1', 'Q2', 'Q3', 'Q4'].forEach((q, k) => { road += '<rect x="' + (170 + k * 180) + '" y="140" width="1" height="340" fill="' + P.ink + '" fill-opacity="0.18"/>' + T(260 + k * 180, 162, 12, q, { a: 'middle', ls: 3 }); });
  road += '<rect x="890" y="140" width="1" height="340" fill="' + P.ink + '" fill-opacity="0.18"/>';
  const rq = 290 / n, RB = FIT(labR, 11, many12 ? 260 : 720 * 1.6 / (n + 0.6) - 28, { ls: 1, lines: many12 ? 1 : 2, min: 8 });
  its.forEach((it, i) => { const x0 = 170 + 720 * i / (n + 0.6), bw = Math.min(720 * 1.6 / (n + 0.6), 890 - x0), y = 184 + i * rq, bh = Math.min(36, rq - (many12 ? 6 : 10));
    road += GS(i, T(150, y + bh / 2 + 4, 11, p2(i), { a: 'end', f: it.lab }) + '<path d="' + boxD(x0, y, bw, bh) + '"' + fill('n', i, it) + '/>' + (many12 ? TL(i < n / 2 ? x0 + bw + 10 : x0 - 10, y + bh / 2 + 4, RB.z, RB.L[i], { ls: 1, a: i < n / 2 ? 'start' : 'end' }) : TL(x0 + 14, y + bh / 2 + 4 - (RB.L[i].length - 1) * 6, RB.z, RB.L[i], { ls: 1, f: onIt(it) }))); });

  // steps with detail: a press on a step shows its detail
  const op = Math.min(n - 1, Math.max(0, s.open)), tg = many12 ? 4 : 8, th = (330 - (n - 1) * tg) / n, TB = FIT(labR, 13, 196, { ls: 1, lines: 1, min: 8.5 });
  let tabs = bg + pane(wide) + head('[STEP BY STEP]', '[Steps with detail]') + prog;
  its.forEach((it, i) => { const y = 150 + i * (th + tg), on = i === op;
    tabs += '<g class="mv" data-open="' + i + '" style="--i:' + i + ';cursor:pointer">' + (on ? '<path d="' + boxD(72, y, 260, th) + '"' + fill('n', i, it) + '/>' : card(72, y, 260, th) + '<rect x="72" y="' + (y + th * 0.2) + '" width="5" height="' + th * 0.6 + '" rx="2.5" fill="' + it.a + '"/>')
      + T(96, y + th / 2 + 4, TB.z, p2(i) + '  ' + TB.L[i][0], { ls: 1, f: on ? onIt(it) : P.ink }) + '</g>'; });
  tabs += card(352, 150, 536, 330) + T(384, 204, 11, '[STEP ' + NAMES[op] + ']', { ls: 5, f: its[op].lab }) + T1(384, 250, 30, nameOf(op) || '[Step title]', 480, { w: 300, min: 15 }) + '<rect x="384" y="270" width="90" height="5" rx="2.5" fill="' + its[op].a + '"/>'
    + T(384, 316, 15, '[What happens in this step, in one sentence]', { w: 300, o: 0.9 }) + T(384, 344, 15, '[Who does it, and what they need]', { w: 300, o: 0.9 }) + T(384, 372, 15, '[How you know it is done]', { w: 300, o: 0.9 })
    + ring(812, 412, 40, stroke('n', op, its[op], 8)) + disc(812, 412, 30) + T(812, 418, 14, p2(op), { a: 'middle', f: its[op].d }) + T(384, 452, 11, 'Press a step to see its detail.', { o: 0.6 });

  // a small table, shown four ways
  const pic = (x, y, r, a) => s.pic === 'people' ? '<path d="M' + (x - r * 0.45) + ' ' + (y - r * 0.55) + 'a' + r * 0.45 + ' ' + r * 0.45 + ' 0 1 1 ' + r * 0.9 + ' 0a' + r * 0.45 + ' ' + r * 0.45 + ' 0 1 1 ' + -r * 0.9 + ' 0ZM' + (x - r * 0.8) + ' ' + (y + r) + 'v' + -r * 0.5 + 'a' + r * 0.8 + ' ' + r * 0.7 + ' 0 0 1 ' + r * 1.6 + ' 0v' + r * 0.5 + 'Z"' + a + '/>'
    : s.pic === 'houses' ? '<path d="M' + (x - r) + ' ' + (y + r) + 'V' + (y - r * 0.1) + 'L' + x + ' ' + (y - r) + 'L' + (x + r) + ' ' + (y - r * 0.1) + 'V' + (y + r) + 'Z"' + a + '/>'
    : s.pic === 'coins' ? '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + r * 0.8 + '"' + a + '/><ellipse cx="' + x + '" cy="' + y + '" rx="' + r * 0.55 + '" ry="' + r * 0.42 + '" fill="none" stroke="' + P.disc + '" stroke-opacity="0.6" stroke-width="1.5"/>'
    : '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"' + a + '/>';
  const picD = (x, y, r) => s.pic === 'people' || s.pic === 'houses' ? / d="([^"]+)"/.exec(pic(x, y, r, ''))[1] : 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + (s.pic === 'coins' ? r * 0.8 : r) + ' 0 1 1 ' + 2 * r + ' 0a' + r + ' ' + (s.pic === 'coins' ? r * 0.8 : r) + ' 0 1 1 ' + -2 * r + ' 0Z';
  const tb = tableRows(s).map((r, i) => (own1[i] ? [r[0], r[1], r[2], own1[i]] : r)), tmax = Math.max.apply(null, tb.map((r) => r[1])) || 1, tn = tb.length, big6 = tn > 6, tk = big6 ? 'h' : 't', tid = (k) => (big6 ? hue(k, tn) : k), tits = big6 ? tb.map((_, k) => wide12[hue(k, tn)]) : P.set(6), tnames = tb.map((r) => r[0] || '[Item]'), tname = (k) => (tb[k][0] ? esc(cut(tb[k][0], 18)) : '[Item]'), rh2 = 320 / tn, val = (r) => (r[3] ? esc(r[3]) : String(r[1]) + (r[2] || '')), TN = FIT(tnames, 14, 184, { w: 300, lines: rh2 > 44 ? 2 : 1, min: 9 }), tnm = (x, y, k, o) => TL(x, y - (TN.L[k].length - 1) * 7, TN.z, TN.L[k], Object.assign({ w: 300 }, o));
  const tN = tb.map((r) => r[0]), MT = byMean(tN), tit = (k, k0) => MT(tN[k0 === undefined ? k : k0], tits[k]);   // k: its place on the page, k0: its line in the table
  const cT = s.tv === 0 || s.tv === 4 ? callOf('table', tn) : null, order = tb.map((r, k) => [r, k]); if (s.tso) order.sort((a, b) => b[0][1] - a[0][1]);
  let table = bg + pane(wide) + head('[YOUR TABLE]', [s.tso ? '[Bars, largest first]' : '[As bars]', '[As rings]', '[As rows of figures]', '[As a ranking]', '[As a line]', '[As shares]', '[As a radar]', '[As gauges]', '[As boxes by size]', '[As a funnel]', '[As a flow]'][s.tv]) + legend(tN);
  if (s.tv === 1 && tn > 4) table += rings(tnames, tb.map((r) => r[1] / tmax), tb.map(val));
  else if (s.tv === 1) { const q = Math.min(4, tn), fx2 = (960 - (q * 192 + (q - 1) * 16)) / 2; for (let k = 0; k < q; k++) { const x = fx2 + k * 208, cx = x + 96, it = tit(k);
    table += G(k, card(x, 150, 192, 310) + '<circle cx="' + cx + '" cy="254" r="54" fill="none" stroke="' + P.ink + '" stroke-opacity="0.15" stroke-width="12"/><circle cx="' + cx + '" cy="254" r="54"' + stroke('t', k, it, 12) + ' stroke-linecap="round" stroke-dasharray="' + (339.3 * tb[k][1] / tmax).toFixed(1) + ' 339.3" transform="rotate(-90 ' + cx + ' 254)"/>' + T1(cx, 264, 26, val(tb[k]), 84, { a: 'middle', w: 300 }) + T1(cx, 360, 13, tnames[k], 172, { a: 'middle' })); } }
  else if (s.tv === 2) tb.forEach((r, k) => { const y = 150 + k * rh2 + rh2 / 2, it = tit(k), full = Math.round(r[1] / tmax * 10); let dots = ''; if (big6) { const a = [[], []]; for (let q = 0; q < 10; q++) a[q < full ? 0 : 1].push(picD(330 + q * 46, y, Math.min(15, rh2 * 0.36))); dots = (a[0].length ? '<path d="' + a[0].join('') + '" fill="' + it.a + '"/>' : '') + (a[1].length ? '<path d="' + a[1].join('') + '" fill="' + P.ink + '" fill-opacity="0.14"/>' : ''); } else for (let q = 0; q < 10; q++) dots += pic(330 + q * 46, y, Math.min(15, rh2 * 0.3), ' fill="' + (q < full ? it.a : P.ink) + '"' + (q < full ? '' : ' fill-opacity="0.14"'));
    table += G(k, tnm(72, y + 5, k) + dots + T(888, y + 6, big6 ? 15 : 18, val(r), { a: 'end', w: 300 })); });
  else if (s.tv === 3) tb.map((r, k) => [r, k]).sort((a, b) => b[0][1] - a[0][1]).forEach(([r, k0], k) => { const y = 150 + k * rh2, it = tit(k, k0);
    table += G(k, T(108, y + rh2 / 2 + (big6 ? 7 : 12), Math.min(40, rh2 * 0.7), String(k + 1), { a: 'end', w: 200, f: it.lab }) + T1(136, y + rh2 / 2 + 2, big6 ? 13 : 16, tnames[k0], 600, { w: 300 }) + '<rect x="136" y="' + (y + rh2 / 2 + (big6 ? 6 : 14)) + '" width="' + (600 * r[1] / tmax).toFixed(1) + '" height="' + (big6 ? 3 : 5) + '" rx="' + (big6 ? 1.5 : 2.5) + '" fill="' + it.a + '"/>' + T(888, y + rh2 / 2 + 6, big6 ? 15 : 20, val(r), { a: 'end', w: 300 })); });
  else if (s.tv === 4) { const px = (k) => 110 + 740 * k / Math.max(1, tn - 1), py = (k) => 430 - 240 * tb[k][1] / tmax, pts4 = tb.map((_, k) => px(k).toFixed(1) + ',' + py(k).toFixed(1)).join(' ');
    const TX = FIT(tnames, 12, 740 / Math.max(1, tn - 1) - 8, { min: 8 });
    table += '<g' + far(cT) + '><polygon points="110,430 ' + pts4 + ' 850,430" fill="url(#gm)" fill-opacity="0.2"/><polyline points="' + pts4 + '" fill="none" stroke="url(#gm)" stroke-width="' + 5 * LW + '" stroke-linecap="round" stroke-linejoin="round"' + glow + '/><rect x="100" y="430" width="760" height="2" fill="' + P.ink + '" fill-opacity="0.25"/></g>'
      + tb.map((r, k) => GP('table', cT, k, '<circle cx="' + px(k) + '" cy="' + py(k) + '" r="8" fill="' + tit(k).a + '"/><circle cx="' + px(k) + '" cy="' + py(k) + '" r="3.5" fill="' + P.disc + '"/>' + T1(px(k), py(k) - 18, 16, val(r), 740 / Math.max(1, tn - 1) - 6, { a: 'middle', w: 300 }) + TL(px(k), 456, TX.z, TX.L[k], { a: 'middle' }))).join('');
    if (cT) table += callout(cT, tit(cT.i), { x: px(cT.i), up: py(cT.i) - 36, down: py(cT.i) + 12 }); }
  else if (s.tv === 5) { const sum5 = tb.reduce((a, r) => a + r[1], 0) || 1, pct5 = tb.every((r) => r[2] === '%'), open5 = pct5 && sum5 < 97, tot = open5 ? 100 : sum5, C5 = 2 * Math.PI * 110, st5 = Math.min(46, 330 / tn), y5 = 315 - st5 * tn / 2 + st5 / 2; let acc = 0;
    if (open5) table += '<circle cx="290" cy="315" r="110" fill="none" stroke="' + P.ink + '" stroke-opacity="0.12" stroke-width="' + 48 * LW + '"/>';
    tb.forEach((r, k) => { const fr = r[1] / tot; table += G(k, '<circle cx="290" cy="315" r="110" fill="none" stroke="' + tit(k).a + '" stroke-width="' + 48 * LW + '" stroke-dasharray="' + Math.max(0, fr * C5 - 3).toFixed(1) + ' ' + C5.toFixed(1) + '" transform="rotate(' + (acc * 360 - 90).toFixed(1) + ' 290 315)"/><rect x="520" y="' + (y5 + k * st5 - 9).toFixed(1) + '" width="18" height="18" rx="4" fill="' + tit(k).a + '"/>' + T1(552, +(y5 + k * st5 + 5).toFixed(1), 15, tnames[k], 260, { w: 300 }) + T(888, +(y5 + k * st5 + 6).toFixed(1), 17, (pct5 ? r[1] : Math.round(fr * 100)) + '%', { a: 'end', w: 300 })); acc += fr; });
    table += T(290, 322, 24, +sum5.toFixed(1) + (pct5 ? '%' : ''), { a: 'middle', w: 300 }) + T(290, 344, 10, open5 ? 'OF THE WHOLE' : '[TOTAL]', { a: 'middle', ls: 3, o: 0.7 }); }
  else if (s.tv === 6) { const m6 = Math.max(3, tn), at6 = (k, q) => (480 + q * Math.cos((k * 360 / m6 - 90) * Math.PI / 180)).toFixed(1) + ',' + (318 + q * Math.sin((k * 360 / m6 - 90) * Math.PI / 180)).toFixed(1), ring6 = (q) => Array.from({ length: m6 }, (_, k) => at6(k, q)).join(' ');
    table += [150, 100, 50].map((q) => '<polygon points="' + ring6(q) + '" fill="none" stroke="' + P.ink + '" stroke-opacity="0.2"/>').join('') + '<polygon points="' + Array.from({ length: m6 }, (_, k) => at6(k, 150 * (tb[k % tn][1] / tmax))).join(' ') + '" fill="url(#gm)" fill-opacity="0.35" stroke="url(#gm)" stroke-width="' + 3 * LW + '"' + glow + '/>'
      + Array.from({ length: m6 }, (_, k) => { const c6 = at6(k, 176).split(','), co = +c6[0] - 480; return G(k, T(+c6[0], +c6[1] + 4, 12, tname(k % tn) + ' \u00b7 ' + tb[k % tn][1], { f: has(tN[k % tn]) ? tit(k % tn).lab : P.ink, a: co > 20 ? 'start' : co < -20 ? 'end' : 'middle' })); }).join(''); }
  else if (s.tv === 7) { const q7 = Math.min(3, tn), C7 = Math.PI * 96;
    for (let k = 0; k < q7; k++) { const cx = 480 + (k - (q7 - 1) / 2) * 280, arc7 = 'M' + (cx - 96) + ' 360a96 96 0 0 1 192 0';
      table += G(k, '<path d="' + arc7 + '" fill="none" stroke="' + P.ink + '" stroke-opacity="0.15" stroke-width="22" stroke-linecap="round"/><path d="' + arc7 + '"' + stroke('t', k, tit(k), 22) + ' stroke-linecap="round" stroke-dasharray="' + (C7 * tb[k][1] / tmax).toFixed(1) + ' ' + (C7 + 40).toFixed(1) + '"/>' + T(cx, 356, 34, String(tb[k][1]), { a: 'middle', w: 200 }) + T1(cx, 400, 13, tnames[k], 250, { a: 'middle' }) + T(cx, 420, 10, 'of ' + tmax, { a: 'middle', o: 0.7 })); } }
  else if (s.tv === 8) { const so = tb.map((r, k) => [r, k]).sort((a, b) => b[0][1] - a[0][1]), tot = so.reduce((a, x) => a + x[0][1], 0) || 1, w0 = Math.max(160, 816 * so[0][0][1] / tot), rest = tot - so[0][0][1] || 1; let y8 = 150;
    table += G(0, '<path d="' + boxD(72, 150, w0 - 8, 330) + '"' + fill(tk, tid(0), tit(0, so[0][1])) + '/>' + T(96, 196, 16, tname(so[0][1]), { f: onIt(tit(0, so[0][1])) }) + T(96, 240, 34, String(so[0][0][1]), { w: 200, f: onIt(tit(0, so[0][1])) }));
    so.slice(1).forEach(([r, k0], k) => { const h8 = 330 * r[1] / rest; table += G(k + 1, '<path d="' + boxD(72 + w0, y8, 816 - w0, Math.max(8, h8 - 8)) + '"' + fill(tk, tid(k + 1), tit(k + 1, k0)) + '/>' + (h8 > 18 ? T(92 + w0, y8 + Math.min(32, h8 / 2 + (h8 > 34 ? 4 : 0)), h8 > 34 ? 14 : 10, tname(k0) + ' \u00b7 ' + r[1], { f: onIt(tit(k + 1, k0)) }) : '')); y8 += h8; }); }
  else if (s.tv === 9) { const so = tb.map((r, k) => [r, k]).sort((a, b) => b[0][1] - a[0][1]), fh9 = 320 / tn;
    so.forEach(([r, k0], k) => { const wt = 520 * r[1] / tmax, wb = so[k + 1] ? 520 * so[k + 1][0][1] / tmax : wt * 0.7, y = 150 + k * fh9; table += G(k, '<polygon points="' + (340 - wt / 2) + ',' + y + ' ' + (340 + wt / 2) + ',' + y + ' ' + (340 + wb / 2) + ',' + (y + fh9 - 6) + ' ' + (340 - wb / 2) + ',' + (y + fh9 - 6) + '"' + fill(tk, tid(k), tit(k, k0)) + '/>' + T(340, y + fh9 / 2 + 2, 13, String(r[1]), { a: 'middle', f: onIt(tit(k, k0)) }) + T(640, y + fh9 / 2 + 2, 15, tname(k0), { w: 300 })); }); }
  else if (s.tv === 10) { const tot = tb.reduce((a, r) => a + r[1], 0) || 1, gap = big6 ? 15 : 12, H10 = 300 - gap * (tn - 1); let ys = 160, yt = 160;
    table += '<rect x="120" y="160" width="26" height="' + H10 + '" rx="4" fill="' + P.g1 + '"/>' + T(108, 160 + H10 / 2 + 5, 13, String(Math.round(tot)), { a: 'end' });
    tb.forEach((r, k) => { const h = H10 * r[1] / tot; table += G(k, '<path d="M146 ' + ys + 'C430 ' + ys + ' 430 ' + yt + ' 690 ' + yt + 'V' + (yt + h) + 'C430 ' + (yt + h) + ' 430 ' + (ys + h) + ' 146 ' + (ys + h) + 'Z" fill="' + tit(k).a + '" fill-opacity="0.5"/><rect x="690" y="' + yt + '" width="22" height="' + h + '" rx="4" fill="' + tit(k).a + '"/>' + T1(724, yt + h / 2 + 5, 13, tnames[k] + ' \u00b7 ' + val(r), 164)); ys += h; yt += h + gap; }); }
  else { const at0 = {}; order.forEach(([r, k0], k) => { const y = 150 + k * rh2, it = tit(k, k0), bh = Math.min(34, rh2 - (big6 ? 7 : 12)), bw = Math.max(12, 520 * r[1] / tmax); at0[k0] = [y + rh2 / 2, bw, bh, it];
      table += GP('table', cT, k0, tnm(72, y + rh2 / 2 + 5, k0) + '<path d="' + boxD(270, y + (rh2 - bh) / 2, bw, bh) + '"' + fill(tk, tid(k), it) + '/>' + T(284 + bw, y + rh2 / 2 + 6, big6 ? 14 : 16, val(r), { w: 300 })); });
    if (cT) { const [my, bw, bh, it] = at0[cT.i], end = 284 + bw + wide1({ w: 300 })(val(tb[cT.i]), 16); table += callout(cT, it, end < 655 ? { side: 1, x: end, right: end, left: 270, mid: my } : { x: 200 + bw, up: my > 380 ? my - bh / 2 - 1 : -99, down: my + bh / 2 + 1 }); } }

  // a plain page that wears the design: the words are added in Madav Studio
  const room = (x, y, w, h) => '<path d="' + boxD(x, y, w, h) + '" fill="#fff" fill-opacity="' + (P.onDark ? 0.05 : 0.4) + '" stroke="' + P.ink + '" stroke-opacity="0.28" stroke-dasharray="6 6"/>' + T(x + w / 2, y + h / 2 + 5, 13, '[Your own words, added in Madav Studio]', { a: 'middle', o: 0.6 });
  const plain = bg + pane(wide) + head('[YOUR PAGE]', '[Your own heading]') + (s.pv === 1 ? room(72, 150, 400, 330) + room(488, 150, 400, 330)
    : s.pv === 2 ? '<path d="' + boxD(72, 150, 230, 330) + '"' + fill('f', 0, five[0]) + '/>' + T(96, 200, 18, '[A side note]', { w: 300, f: onIt(five[0]) }) + room(322, 150, 566, 330) : s.pv === 3 ? '' : room(72, 150, 816, 330));

  // regions as tiles shaded by their figures, and the steps set in a scene
  const HX = tn > 6 ? Array.from({ length: 12 }, (_, k) => [150 + (k % 4) * 104 + (Math.floor(k / 4) % 2) * 52, 214 + Math.floor(k / 4) * 92]) : [[424, 236], [532, 236], [370, 330], [478, 330], [586, 330], [424, 424]], hexP = (cx, cy, r) => [0, 1, 2, 3, 4, 5].map((q) => (cx + r * Math.cos((q * 60 - 90) * Math.PI / 180)).toFixed(1) + ',' + (cy + r * Math.sin((q * 60 - 90) * Math.PI / 180)).toFixed(1)).join(' ');
  const MPL = FIT(tb.map((r) => (r[0] ? r[0].toUpperCase() : '[REGION]')), 12, tn > 6 ? 84 : 92, { ls: 1, lines: 2, min: 8 }), hr = tn > 6 ? 56 : 58;
  const tileOf = (r, k, z, o) => '<g class="mv" style="--i:' + k + '"' + o + '>' + (z > 1 ? '<polygon points="' + hexP(HX[k][0], HX[k][1], hr * z) + '" fill="' + P.disc + '"/>' : '') + '<polygon points="' + hexP(HX[k][0], HX[k][1], hr * z) + '" fill="' + MT(r[0], { a: P.g1 }).a + '" fill-opacity="' + (0.18 + 0.8 * Math.max(0, r[1]) / tmax).toFixed(2) + '" stroke="' + P.ink + '" stroke-opacity="' + (z > 1 ? 0.9 : 0.35) + '"' + (z > 1 ? ' stroke-width="2"' : '') + '/>' + MPL.L[k].map((q, j, l) => T(HX[k][0], HX[k][1] - 2 - (l.length - 1 - j) * 12 * z, (l.z || MPL.z) * z, q, { a: 'middle', ls: 1 })).join('') + T(HX[k][0], HX[k][1] + 20 * z, 17 * z, val(r), { a: 'middle', w: 300 }) + '</g>';
  const tiles = (f) => tb.map((r, k) => (k === f ? '' : tileOf(r, k, 1, f < 0 ? '' : ' opacity="0.3"'))).join('') + (f >= 0 ? tileOf(tb[f], f, 1.2, '') : '');
  const mapH = bg + pane(wide) + head('[REGIONS]', '[Where it happens]') + legend(tN);
  const map = mapH + T(700, 250, 11, '[LESS]', { ls: 3, o: 0.7 }) + T(880, 250, 11, '[MORE]', { a: 'end', ls: 3, o: 0.7 }) + [0, 1, 2, 3, 4].map((q) => '<rect x="' + (700 + q * 37) + '" y="262" width="32" height="12" rx="3" fill="' + MT('', { a: P.g1 }).a + '" fill-opacity="' + (0.18 + 0.2 * q) + '"/>').join('') + T(700, 306, 13, '[What the shade measures]', { w: 300, o: 0.85 }) + tiles(-1);
  const ms = tb.reduce((a, r) => a + r[1], 0), mapZ = s.zoomM && s._bare ? tb.map((r, k) => mapH + '<g transform="translate(' + (tn > 6 ? -10 : -190) + ' 0)">' + tiles(k) + '</g>' + beside(tn > 6 ? 620 : 560, val(r), 'REGION ' + (k + 1) + ' OF ' + tn, r[0] || '[Region]', ['Number ' + (tb.filter((q) => q[1] > r[1]).length + 1) + ' of ' + tn + ' by size'].concat(ms > 0 && tb.every((q) => q[1] >= 0) ? [Math.round(r[1] / ms * 100) + '% of all regions together'] : [], ['[What happens here]']), tit(k))) : [];

  // then and now: two sets of figures for the same names, and what changed between them
  const vn = VS.length, vmax = Math.max.apply(null, VS.map((r) => Math.max(r[1], r[2]))) || 1, vsl = s.vsl.split(',').map((x) => x.trim()).filter(Boolean), WAS = vsl[0] || '[THEN]', NOW = vsl[1] || '[NOW]', vit = P.set(NMAX), vName = VS.map((r) => r[0] || '[Figure]');
  const move = (x, y, r, up, c) => (up === 0 ? '<rect x="' + (x - r) + '" y="' + (y - 2) + '" width="' + 2 * r + '" height="4" fill="' + c + '"/>' : '<polygon points="' + (up > 0 ? [[x, y - r], [x + r, y + r * 0.8], [x - r, y + r * 0.8]] : [[x, y + r], [x + r, y - r * 0.8], [x - r, y - r * 0.8]]).map((q) => q.map((v) => +v.toFixed(1)).join(',')).join(' ') + '" fill="' + c + '"/>');
  const vN = VS.map((r) => r[0]), MV = byMean(vN);
  let then = bg + pane(wide) + head('[WHAT CHANGED]', '[Then and now]') + legend(vN);
  if (s.lv === 1) { const was = [], slim = vn > 8 && vN.some(has), cols = vn <= 4 ? vn : vn <= 6 ? 3 : 4, rows = Math.ceil(vn / cols), cw = (816 - (cols - 1) * 16) / cols, chh = Math.min(230, (344 - (rows - 1) * 14) / rows), tight = vn > 8, y0v = rows === 1 ? 190 : 146, L = FIT(vName, 14, cw - 36, { w: 300, lines: 1, min: 9 });
    VS.forEach((r, k) => { const up = Math.sign(r[2] - r[1]), it = MV(vN[k], vit[hue(k, vn)]), x = 72 + (k % cols) * (cw + 16), y = y0v + Math.floor(k / cols) * (chh + 14), on = k === best, h = Math.min(chh, 230), c = up > 0 ? it.lab : P.ink;
      then += G(k, (on ? '<path d="' + boxD(x, y, cw, h) + '" fill="' + it.a + '" fill-opacity="0.2" stroke="' + it.a + '" stroke-width="2"/>' : slim ? was.push(boxD(x, y, cw, h)) && '' : card(x, y, cw, h)) + TL(x + 18, y + h * 0.22 + 3, L.z, L.L[k], { w: 300 }) + T1(x + 18, y + h * (tight ? 0.63 : 0.58), tight ? 28 : 40, r[2] + r[3], cw * 0.5, { w: 200 })
        + move(x + cw - 92, y + h * (tight ? 0.63 : 0.58) - 7, 8, up, c) + T(x + cw - 78, y + h * (tight ? 0.63 : 0.58), 17, rise(r[1], r[2]), { w: 300, f: c }) + T1(x + 18, y + h * 0.84, 12, WAS + ' \u00b7 ' + r[1] + r[3] + (on && tight ? ' \u00b7 grew most' : ''), cw - (on && !tight ? 126 : 36)) + (on && !tight ? T(x + cw - 18, y + h * 0.84, 10, 'GREW MOST', { a: 'end', ls: 1.5, f: it.lab }) : '')); }); if (slim) then = then.replace('<g class="mv" style="--i:0">', '<path d="' + was.join('') + '" fill="#fff" fill-opacity="' + (P.onDark ? 0.07 : 0.5) + '" stroke="#fff" stroke-opacity="0.2"/><g class="mv" style="--i:0">'); }
  else { const was = [], slim = vn > 8 && vN.some(has), rh = Math.min(66, 322 / vn), y0v = 162 + (322 - rh * vn) / 2, tight = vn > 6, L = FIT(vName, tight ? 13 : 15, 148, { w: 300, lines: rh > 50 ? 2 : 1, min: 9 }), BX = 236, BW = tight ? 320 : 350;
    then += '<rect x="' + BX + '" y="137" width="16" height="7" rx="2" fill="' + P.ink + '" fill-opacity="0.3"/>' + T1(BX + 24, 145, 11, WAS, 130, { ls: 1 }) + '<rect x="' + (BX + 170) + '" y="137" width="16" height="7" rx="2" fill="url(#gm)"/>' + T1(BX + 194, 145, 11, NOW, 130, { ls: 1 });
    VS.forEach((r, k) => { const up = Math.sign(r[2] - r[1]), ii = hue(k, vn), it = MV(vN[k], vit[ii]), y = y0v + k * rh, on = k === best, a = Math.max(4, BW * Math.max(0, r[1]) / vmax), b = Math.max(4, BW * Math.max(0, r[2]) / vmax), c = up > 0 ? it.lab : P.ink, h1 = rh * 0.22, h2 = rh * 0.36, l = L.L[k];
      then += G(k, (on ? '<path d="' + boxD(60, y, 840, rh - 2) + '" fill="' + it.a + '" fill-opacity="0.14" stroke="' + it.a + '" stroke-width="1.5"/>' : '') + TL(76, y + rh / 2 + 4 - (l.length - 1) * 8 - (on && !tight && l.length < 2 ? 6 : 0), L.z, l, { w: 300 }) + (on && l.length < 2 ? (tight ? '' : T(76, y + rh / 2 + 14, 9, 'GREW MOST', { ls: 2, f: it.lab })) : '')
        + (slim ? was.push(boxD(BX, y + rh * 0.13, a, h1)) && '' : '<path d="' + boxD(BX, y + rh * 0.13, a, h1) + '" fill="' + P.ink + '" fill-opacity="0.28"/>') + '<path d="' + boxD(BX, y + rh * 0.13 + h1 + rh * 0.06, b, h2) + '"' + fill('h', ii, it) + '/>'
        + (tight ? T(884, y + rh / 2 + 4, 12, r[1] + r[3] + ' \u2192 ' + r[2] + r[3] + ' \u00b7 ' + rise(r[1], r[2]), { a: 'end', f: c }) + move(868 - wide1({})(r[1] + r[3] + ' \u2192 ' + r[2] + r[3] + ' \u00b7 ' + rise(r[1], r[2]), 12), y + rh / 2, 7, up, c)
          : T(BX + a + 10, y + rh * 0.13 + h1 - 2, 11, r[1] + r[3], { o: 0.86 }) + T(BX + b + 10, y + rh * 0.13 + h1 + rh * 0.06 + h2 - 5, 16, r[2] + r[3], { w: 300 }) + move(706, y + rh / 2, 10, up, c) + T(726, y + rh / 2 + 7, 21, rise(r[1], r[2]), { w: 300, f: c }) + T(884, y + rh / 2 + 5, 13, r[1] ? signed(r[2] - r[1]) : '', { a: 'end', o: 0.9 }))); });
    if (slim) then += '<path d="' + was.join('') + '" fill="' + P.ink + '" fill-opacity="0.28"/>'; }

  // one big number: one of his own figures, its name and its change
  const BL = bigList(s), bo = BL.find((o) => o[0] === s.big) || BL[0] || ['', '00', '', null], bt = Math.sign(bo[3] ? bo[3][1] - bo[3][0] : 0), bf = FIT([bo[1]], 230, 640, { w: 200, lines: 1, min: 70 }), bn = FIT([bo[0] || '[What it counts]'], 30, 640, { w: 300, min: 17 });
  const bM = has(bo[0]) ? P.mean[s.mean[meanKey(bo[0])]] : null;
  const bigp = bg + pane('500,0 740,0 500,540 260,540') + pane(wide) + ring(820, 420, 150, (bM ? stroke('', 0, bM, 30) : main(30)) + ' class="dr"') + '<circle cx="820" cy="420" r="186" fill="none" stroke="' + P.ink + '" stroke-opacity="0.16" stroke-width="1.5"/>' + T(76, 92, 12, '[THE ONE NUMBER]', { ls: 6 }) + legend([bo[0]])
    + '<text x="66" y="' + (200 + bf.z * 0.5).toFixed(0) + '" font-size="' + (bf.z * TS).toFixed(1) + '" font-weight="' + (200 + WADD) + '" fill="' + (bM ? bM.lab : 'url(#gm)') + '"' + glow + '>' + bf.L[0][0] + '</text>' + '<rect x="76" y="350" width="120" height="6" rx="3" fill="' + UL + '"/>' + TL(76, 398, bn.z, bn.L[0], { w: 300 })
    + (bo[3] ? move(86, 458, 10, bt, bM ? bM.lab : P.g1) + T(106, 465, 22, rise(bo[3][0], bo[3][1]), { w: 300 }) + T1(212, 464, 14, WAS + ' \u00b7 ' + bo[2], 400, { o: 0.9 }) : T(76, 464, 14, '[Against last time]', { o: 0.86 }));
  let scene = bg + pane(wide) + head('[SCENE]', '[Your steps, in a scene]') + prog;
  const SS = FIT(labR, 12, s.sc === 2 ? 114 : s.sc === 1 ? 200 : (many12 ? 1480 : 740) / n - 10, { ls: s.sc === 2 || n > 5 ? 1 : 2, lines: s.sc === 2 || many12 ? 1 : 2, min: 8 });
  if (s.sc === 1) { const NP = its.map((_, i) => { const a = (-90 + i * 360 / n) * Math.PI / 180; return [480 + 200 * Math.cos(a), 322 + 128 * Math.sin(a)]; });
    scene += (many12 ? '<path d="' + NP.map((p) => 'M480 322L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('') + '" fill="none" stroke="' + P.ink + '" stroke-opacity="0.3" stroke-width="1.5"/><polygon points="' + NP.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '" fill="none" stroke="' + P.g1 + '" stroke-width="2" stroke-dasharray="3 6"/>' : NP.map((p, i) => '<path d="M480 322L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + '" fill="none" stroke="' + P.ink + '" stroke-opacity="0.3" stroke-width="1.5"/><path d="M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'L' + NP[(i + 1) % n][0].toFixed(1) + ' ' + NP[(i + 1) % n][1].toFixed(1) + '" fill="none" stroke="' + P.g1 + '" stroke-width="2" stroke-dasharray="3 6"/>').join('')) + ring(480, 322, 46, main(10)) + disc(480, 322, 36) + T(480, 327, 12, '[Hub]', { a: 'middle' });
    its.forEach((it, i) => { const p = NP[i], co = p[0] - 480, side = Math.abs(co) > 30; scene += GS(i, (many12 ? tokL(i, it, p[0], p[1], 20, p2(i)) : ring(p[0], p[1], 30, stroke('n', i, it, 6)) + tok(i, it, p[0], p[1], 23, p2(i))) + TL(p[0] + (co > 30 ? 44 : co < -30 ? -44 : 0), p[1] + (side ? 4 : p[1] < 322 ? -44 : 52), SS.z, SS.L[i], { a: co > 30 ? 'start' : co < -30 ? 'end' : 'middle', ls: 2 }, !side && p[1] < 322)); }); }
  else if (s.sc === 2) { const rh3 = 300 / n;
    scene += '<rect x="190" y="140" width="210" height="360" rx="30" fill="' + P.disc + '" stroke="' + P.ink + '" stroke-opacity="0.5" stroke-width="3"/><rect x="262" y="152" width="66" height="8" rx="4" fill="' + P.ink + '" fill-opacity="0.3"/>';
    its.forEach((it, i) => { const y = 178 + i * rh3; scene += GS(i, '<path d="' + boxD(206, y, 178, rh3 - 8) + '"' + fill('n', i, it) + '/>' + T(222, y + (rh3 - 8) / 2 + 4, Math.min(SS.z, 11), p2(i) + '  ' + SS.L[i][0], { ls: 1, f: onIt(it) })); });
    scene += T(470, 250, 11, '[IN YOUR HAND]', { ls: 5, o: 0.7 }) + T(470, 296, 32, '[Your app, step by step]', { w: 200 }) + '<rect x="470" y="316" width="120" height="5" rx="2.5" fill="url(#gm)"/>' + T(470, 356, 14, '[What a person does first]', { w: 300, o: 0.85 }) + T(470, 382, 14, '[And what they get]', { w: 300, o: 0.85 }); }
  else { const bw = Math.min(96, 640 / n), HT = [150, 230, 185, 265, 205, 245, 170, 220, 250, 190, 240, 210];
    scene += [60, 170, 300, 520, 700, 830].map((x, q) => '<rect x="' + x + '" y="' + (300 - q % 3 * 40) + '" width="90" height="' + (140 + q % 3 * 40) + '" fill="' + P.ink + '" fill-opacity="0.07"/>').join('') + '<rect x="60" y="440" width="840" height="3" fill="' + P.ink + '" fill-opacity="0.3"/>';
    its.forEach((it, i) => { const cx = 110 + 740 * (i + 0.5) / n, h = HT[i], x = cx - bw / 2, y = 440 - h; let win = ''; if (many12) win = '<path d="' + [0, 1, 2, 3].map((q) => 'M' + (x + bw * 0.18 + (q % 2) * bw * 0.38).toFixed(1) + ' ' + (y + 62 + Math.floor(q / 2) * 30) + 'h' + (bw * 0.26).toFixed(1) + 'v16h' + (-bw * 0.26).toFixed(1) + 'Z').join('') + '" fill="#fff" fill-opacity="0.28"/>'; else for (let q = 0; q < 4; q++) win += '<rect x="' + (x + bw * 0.18 + (q % 2) * bw * 0.38) + '" y="' + (y + 56 + Math.floor(q / 2) * 34) + '" width="' + bw * 0.26 + '" height="18" fill="#fff" fill-opacity="0.28"/>';
      scene += many12 ? GS(i, '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '"' + fill('n', i, it) + '/>' + win + T(cx, y + 34, 17, p2(i), { a: 'middle', f: onIt(it) }) + TL(clamp(cx, 72 + 700 / n, 888 - 700 / n), i % 2 ? 484 : 464, SS.z, SS.L[i], { a: 'middle', ls: 1 })) : GS(i, '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '"' + fill('n', i, it) + '/><rect x="' + x + '" y="' + y + '" width="' + bw + '" height="14" fill="#000" fill-opacity="0.18"/>' + win + tok(i, it, cx, y - 6, 20, p2(i)) + TL(cx, 464, SS.z, SS.L[i], { a: 'middle', ls: n > 5 ? 1 : 2 })); }); }

  // pages the company approved: its words as they are, whatever the deck's own words and language do; a small lock says so
  fixed = true;
  const lockMark = glyph('lock', RX - wide1({ ls: 3 })('APPROVED', 11) * SW - 15, 46, 16, P.ink, P.gr0) + T(RX, 50, 11, 'APPROVED', { a: 'end', ls: 3 }), parted = (x) => { const i = x.indexOf(','); return i < 0 ? [x, ''] : [x.slice(0, i).trim(), x.slice(i + 1).trim()]; };
  const wA = apprWords('about'), bA = FIT(wA.slice(1, 4), 18, 450, { w: 300, min: 12 }), fA3 = wA.slice(4, 7).map(parted), cwA = (816 - 16 * (fA3.length - 1)) / (fA3.length || 1); let yA = 180;
  let about = bg + pane(wide) + head('[ABOUT US]', wA[0] || '') + lockMark + ring(742, 246, 88, main(20) + ' class="dr"') + disc(742, 246, 62) + (logo(697, 218, 90, 56, 'xMidYMid') || T(742, 251, 13, '[Your mark]', { a: 'middle', w: 300 }));
  bA.L.forEach((l) => { about += TL(72, yA, bA.z, l, { w: 300 }); yA += l.length * (bA.z + 2) + 22; });
  fA3.forEach(([v, x], k) => { const q = 72 + k * (cwA + 16), it = five[k * 2]; about += G(k, card(q, 366, cwA, 108) + '<rect x="' + q + '" y="386" width="5" height="68" rx="2.5" fill="' + it.a + '"/>' + T1(q + 26, 424, 36, v, cwA - 46, { w: 200, f: it.lab }) + T1(q + 26, 452, 13, x, cwA - 46)); });
  const wV = apprWords('values'); let values = bg + pane(wide) + head('[OUR VALUES]', wV[0] || '') + lockMark;
  wV.slice(1, 5).map(parted).forEach(([v, x], k) => { const q = 72 + (k % 2) * 416, y = 150 + Math.floor(k / 2) * 168, it = five[[0, 1, 3, 4][k]], l = FIT([x], 14, 256, { w: 300, min: 11 }); values += G(k, card(q, y, 400, 152) + disc(q + 66, y + 76, 38) + glyph(['shield', 'heart', 'star', 'people'][k], q + 66, y + 76, 42, it.d) + T1(q + 124, y + 66, 21, v, 256, { w: 300 }) + TL(q + 124, y + 92, l.z, l.L[0], { w: 300 })); });
  const wL = apprWords('legal').slice(0, 8), bL = FIT(wL.slice(1), 16, 590, { w: 300, min: 11 }), stL = Math.min(40, 270 / Math.max(1, wL.length - 1)), hL = Math.max(168, 66 + stL * (wL.length - 1)); let yL = 196;
  let legal = bg + pane(wide) + head('[LEGAL]', wL[0] || '') + lockMark + card(72, 150, 816, hL) + '<rect x="72" y="174" width="5" height="' + (hL - 48) + '" rx="2.5" fill="url(#gmv)"/>' + ring(800, 234, 46, stroke('f', 2, five[2], 7)) + disc(800, 234, 36) + glyph('lock', 800, 232, 40, five[2].d);
  bL.L.forEach((l) => { legal += TL(106, yL - (l.length - 1) * 7, bL.z, l, { w: 300 }); yL += stL; });
  fixed = false;

  // a menu: each tile leads to its page, in the mock, in the web page and in the presentation file
  const mT = menuTiles(s.pages), mm = mT.length, mC = mm <= 2 ? Math.max(1, mm) : mm <= 4 ? 2 : mm <= 9 ? 3 : 4, mR = Math.ceil(mm / mC) || 1, mW = (816 - (mC - 1) * 16) / mC, mH = (330 - (mR - 1) * 16) / mR, high = mH > 130, mN = FIT(mT.map((x) => x.name), high ? 24 : 19, mW - (high ? 52 : 96), { w: 300, lines: 1, min: 9 }), mS = FIT(mT.map((x) => x.sub), 12, mW - (high ? 52 : 96), { lines: 1, min: 10 });
  const menu = bg + pane(wide) + head('[MENU]', '[Where to first?]') + (mm ? '' : T(480, 320, 16, '[Each page of the deck gets a tile here]', { a: 'middle', w: 300 })) + mT.map((x, k) => { const ii = hue(k, mm), it = wide12[ii], f = onIt(it), q = 72 + (k % mC) * (mW + 16), y = 150 + Math.floor(k / mC) * (mH + 16), my = y + mH / 2;
    return '<g class="mv" data-go="' + x.k + '" style="--i:' + k + ';cursor:pointer"><path d="' + boxD(q, y, mW, mH) + '"' + fill('h', ii, it) + '/>' + (high ? T(q + 26, y + 58, 40, p2(k), { w: 200, f }) + T(q + 26, y + mH - 48, mN.L[k].z || mN.z, mN.L[k][0], { w: 300, f }) + T(q + 26, y + mH - 24, mS.L[k].z || mS.z, mS.L[k][0], { f, o: 0.85 }) : T(q + 22, my + 10, 28, p2(k), { w: 200, f }) + T(q + 76, my + (s.few ? 6 : -2), mN.L[k].z || mN.z, mN.L[k][0], { w: 300, f }) + T(q + 76, my + 20, mS.L[k].z || mS.z, mS.L[k][0], { f, o: 0.85 })) + '</g>'; }).join('');
  const wl = code ? webLines(30, 15, 430, 3) : ['[Your web address]'], wy = 300 - ((wl.length - 1) * ((wl.z || 30) + 2)) / 2;
  const scan = bg + pane(wide) + head('[SCAN THIS]', '[Take it with you]') + (code ? codeAt(72, 150, 330, boxD(72, 150, 330, 330)) : room(72, 150, 330, 330).replace(/\[Your own words[^\]]*\]/, web.ok ? '[Shorten the address]' : '[Your scan code]')) + T(450, wy - 46, 12, '[POINT YOUR CAMERA AT IT]', { ls: 4 }) + TL(450, wy, 30, wl, { w: 300 })
    + '<rect x="450" y="' + (wy + (wl.length - 1) * ((wl.z || 30) + 2) + 20).toFixed(1) + '" width="120" height="5" rx="2.5" fill="' + UL + '"/>' + T(450, wy + (wl.length - 1) * ((wl.z || 30) + 2) + 62, 15, '[What waits there]', { w: 300, o: 0.9 }) + ring(842, 418, 34, main(9) + ' class="dr"');

  return { its, deco, points: rowsA, code: web.ok ? (code ? 'ok' : 'long') : web.full === 'https://' ? 'none' : 'no', more: { agenda: agenda.slice(1).map((_, i) => 'agenda~' + (i + 2)), process: procZ.map((_, i) => 'process~' + (i + 1)), map: mapZ.map((_, i) => 'map~' + (i + 1)) }, fits: { title: fT.how, points: pts.length, agenda: agN },
    pages: Object.assign(Object.fromEntries(agenda.slice(1).map((g, i) => ['agenda~' + (i + 2), ['Continued', g]]).concat(procZ.map((g, i) => ['process~' + (i + 1), ['Step ' + (i + 1) + ' of ' + n, g]]), mapZ.map((g, i) => ['map~' + (i + 1), ['Region ' + (i + 1) + ' of ' + tn, g]]))),
      { menu: [mm + ' tiles', menu], scan: [code ? 'A code to scan' : 'No code yet', scan], then: [vn + ' figures, then and now', then], big: ['One figure', bigp], map: [tn + ' regions', map], scene: [['A city', 'A network', 'A phone'][s.sc], scene], plain: [['One room', 'Two rooms', 'A side note', 'Heading only'][s.pv], plain], cover: tall ? ['Start', coverTall, 1] : ['Start', cover], divider: ['Start', divider], agenda: [nA + ' points', agenda[0]], statement: ['Explain', statement], own: [parts.length + ' blocks', own], process: [n + ' steps', proc], timeline: [n + ' milestones', tl], tabs: [n + ' steps', tabs], next: [n + ' steps', nextp], supply: ['Five stages', supply],
    figures: [m + ' figures', fig], compare: ['Two sides', cmp], table: [tn + ' rows', table], metrics: ['Six figures', metrics], finance: ['Start to end', finance], growth: [n + ' milestones', growth], sales: ['Funnel and figures', sales],
    matrix: ['Four fields', matrix], swot: ['Four fields', swot], pyramid: [n + ' levels', pyramid], flywheel: [n + ' parts', fly], journey: [n + ' stages', journey], lanes: [n + ' steps', lanes], tree: ['Seven boxes', tree], org: ['Ten people', org], roadmap: [n + ' bars', road],
    profile: ['One person', prof], team: ['Four people', team], about: ['Approved', about], values: ['Approved', values], legal: ['Approved', legal], closing: ['Close', close], questions: ['Close', questions] }) };
}

// ---- what every slide shares: the gradients, the glow, the photo's tint and the living ground
function defsOf(P, s) {
  const its = P.set(itemsOf(s)), five = P.set(5), f = s.flow / 100, k = s.patS / 100;
  const lg = (id, x2, y2, stops) => '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + x2 + '" y2="' + y2 + '">' + stops.map((c, i) => '<stop offset="' + (stops.length > 1 ? i / (stops.length - 1) : 0) + '" stop-color="' + c + '"/>').join('') + '</linearGradient>';
  const tbl = (i) => lin(P.duo[0])[i].toFixed(3) + ' ' + lin(P.duo[1])[i].toFixed(3);
  let g = '';
  if (s.pat === 'waves') for (let i = 0; i < 8; i++) { const p = []; for (let x = 0; x <= 960; x += 24) p.push(x + ',' + (60 + i * 62 + 22 * Math.sin(x / 150 + f * 6.28 + i * 0.7)).toFixed(1)); g += '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + P.ink + '" stroke-opacity="' + (0.16 * k).toFixed(3) + '" stroke-width="1.5"/>'; }
  else if (s.pat === 'dots') g = '<rect width="960" height="540" fill="url(#pd)" fill-opacity="' + (0.3 * k).toFixed(3) + '"/>';
  else if (s.pat === 'circuit') { let seed = 7 + Math.round(f * 40); const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 16; i++) { let x = Math.round(rnd() * 24) * 40, y = Math.round(rnd() * 13) * 40; const p = [x + ',' + y]; for (let j = 0; j < 3; j++) { if (j % 2) y += (rnd() > 0.5 ? 1 : -1) * 40 * (1 + Math.round(rnd() * 2)); else x += (rnd() > 0.5 ? 1 : -1) * 40 * (1 + Math.round(rnd() * 3)); p.push(x + ',' + y); }
      g += '<polyline points="' + p.join(' ') + '" fill="none" stroke="' + P.g1 + '" stroke-opacity="' + (0.4 * k).toFixed(3) + '" stroke-width="1.5"/><circle cx="' + x + '" cy="' + y + '" r="4" fill="none" stroke="' + P.g1 + '" stroke-opacity="' + (0.5 * k).toFixed(3) + '" stroke-width="1.5"/>'; } }
  else if (s.pat === 'map') for (let i = 0; i < 7; i++) { const p = [], cx = 660 + 160 * Math.sin(f * 6.28), cy = 290 + 60 * Math.cos(f * 6.28); for (let a = 0; a <= 360; a += 12) { const r = (50 + i * 58) * (1 + 0.13 * Math.sin(a * Math.PI / 60 + i + f * 6.28)); p.push((cx + r * Math.cos(a * Math.PI / 180)).toFixed(1) + ',' + (cy + r * Math.sin(a * Math.PI / 180)).toFixed(1)); } g += '<polygon points="' + p.join(' ') + '" fill="none" stroke="' + P.ink + '" stroke-opacity="' + (0.16 * k).toFixed(3) + '" stroke-width="1.2"/>'; }
  else if (s.pat === 'aurora') g = [[P.g0, 180 + 500 * f, 120, 360], [P.g1, 780 - 400 * f, 300, 420], [P.g2, 300 + 300 * f, 470, 340]].map(([c, x, y, r], i) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + r * 0.6 + '" fill="url(#ra' + i + ')" fill-opacity="' + (0.75 * k).toFixed(3) + '"/>').join('');
  return lg('gbg', 1, 1, [P.gr0, P.gr1]) + lg('gm', 1, 1, [P.g0, P.g1, P.g2]) + lg('gmv', 0, 1, [P.g0, P.g1, P.g2]) + lg('gq', 1, 1, P.code)
    + its.map((it, i) => lg('gn' + i, 1, 1, [it.a, it.b])).join('') + five.map((it, i) => lg('gf' + i, 1, 1, [it.a, it.b])).join('') + P.set(6).map((it, i) => lg('gt' + i, 1, 1, [it.a, it.b])).join('') + P.set(NMAX).map((it, i) => lg('gh' + i, 1, 1, [it.a, it.b])).join('')
    + P.mean.map((it) => lg('g' + it.g, 1, 1, [it.a, it.b])).join('')
    + '<filter id="cbf"><feColorMatrix type="matrix" values="0.625 0.375 0 0 0 0.7 0.3 0 0 0 0 0.3 0.7 0 0 0 0 0 1 0"/></filter>'
    + [P.g0, P.g1, P.g2].map((c, i) => '<radialGradient id="ra' + i + '"><stop offset="0" stop-color="' + c + '"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>').join('')
    + '<pattern id="pd" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="translate(' + (f * 28).toFixed(1) + ' ' + (f * 14).toFixed(1) + ')"><circle cx="5" cy="5" r="2" fill="' + P.ink + '"/></pattern>'
    + '<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'
    + '<filter id="duo" color-interpolation-filters="linearRGB"><feColorMatrix type="matrix" values=".2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues="' + tbl(0) + '"/><feFuncG type="table" tableValues="' + tbl(1) + '"/><feFuncB type="table" tableValues="' + tbl(2) + '"/></feComponentTransfer></filter>'
    + '<g id="ground">' + g + '</g>';
}

