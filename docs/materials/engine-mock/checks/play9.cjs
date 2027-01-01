// Presses every new control of the sixth round, "Infographics that think": the picture that fits the numbers, any number of items,
// then and now, overview and detail, one big number, point at it, and words that always fit. Writes a picture of each and prints a line for each.
//   node checks/play9.cjs <the built mock> <a folder for the pictures>
// It also counts text over text and things past 80 on the pages it made. A mock's check, not product code.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');

(async () => {
  const F = 'file://' + path.resolve(process.argv[2]), O = process.argv[3]; fs.mkdirSync(O, { recursive: true });
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true, reducedMotion: 'reduce' }), errs = [];
  const fresh = async (w, h) => { const q = await ctx.newPage(); q.on('pageerror', (e) => errs.push(e.message.slice(0, 200))); q.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); }); await q.setViewportSize({ width: w, height: h }); await q.goto(F); await q.waitForTimeout(800); return q; };
  const p = await fresh(1440, 900), bad = [];
  const st = (k) => p.evaluate((x) => state[x], k), tab = async (t) => { await p.click('#t-' + t); await p.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; })); };
  const fig = (k) => p.locator('figure[data-k="' + k + '"]'), shot = (k, name) => fig(k).locator('> svg').screenshot({ path: O + '/i-' + name + '.png' }), card = async (id, name) => p.locator('details', { has: p.locator('#' + id) }).screenshot({ path: O + '/i-' + name + '.png' });
  const deck = () => p.evaluate(() => deckAll());
  // text over text, and more than 80 things, on every page shown now
  const look = async (when) => { const r = await p.evaluate(() => { const out = []; deckAll().forEach((k) => { const svg = holders[k].firstChild, R = svg.getBoundingClientRect(), s = R.width / 960, n = carry(svg, 96).objs.length; if (n > 80) out.push(k + ' holds ' + n);
      const t = [...svg.querySelectorAll('text')].map((x) => { let o = 1; for (let q = x; q && q !== svg; q = q.parentNode) o *= parseFloat(q.getAttribute('opacity') || 1); const c = x.getBoundingClientRect(), z = parseFloat(x.getAttribute('font-size')) * s, m = c.top + c.height / 2; return { t: x.textContent, o, l: c.left, r: c.right, a: m - z * 0.42, b: m + z * 0.42 }; }).filter((x) => x.r - x.l > 1 && x.o > 0.5);
      t.forEach((A, i) => t.slice(i + 1).forEach((B) => { if (Math.min(A.r, B.r) - Math.max(A.l, B.l) > 1 && Math.min(A.b, B.b) - Math.max(A.a, B.a) > 0.7) out.push(k + ': "' + A.t + '" over "' + B.t + '"'); })); }); return out; }); r.forEach((x) => bad.push(when + ' ' + x)); };

  // 1. numbers pick their picture
  await tab('make'); const said = [];
  for (const [name, txt] of [['shares', 'North, 40\nSouth, 25\nEast, 20\nWest, 15'], ['times', '2022, 40\n2023, 52\n2024, 71\n2025, 90'], ['ranking', 'Madrid, 120\nBerlin, 340\nDelhi, 560\nParis, 88'], ['open', 'Rent, 30%\nStaff, 45%'], ['twelve', 'Jan, 4\nFeb, 6\nMar, 5\nApr, 9\nMay, 12\nJun, 11\nJul, 14\nAug, 13\nSep, 17\nOct, 20\nNov, 19\nDec, 24']]) {
    await p.fill('#table', txt); if (name === 'shares') await card('table', 'fit-card'); said.push(name + ' -> ' + (await p.locator('#propose [data-fit] span').innerText()) + ' (' + (await p.locator('#propose p').innerText()).replace(/\s+/g, ' ') + ')'); await p.click('#propose [data-fit]'); await shot('table', 'fit-' + name); said[said.length - 1] += ' tv ' + await st('tv') + (await st('tso') ? ' sorted' : ''); await look('fit ' + name); }
  await p.fill('#table', ''); await p.fill('#nums', 'Revenue: 120, Customers: 340, Growth: 56'); await p.click('#propose2 [data-fit]'); said.push('named figures -> table "' + (await st('table')).replace(/\n/g, ' / ') + '"');
  console.log('1 numbers pick their picture:\n   ' + said.join('\n   '));

  // 2. any number of items
  await p.fill('#nums', ''); await p.fill('#table', ''); await p.evaluate(() => setPages('cover,agenda,process,timeline,figures,tabs,next,pyramid,flywheel,journey,lanes,roadmap,scene,growth,closing')); await tab('proc'); const seen = [];
  for (const n of [2, 3, 7, 9, 12]) { await p.click('#count [data-v="' + n + '"]'); seen.push(n + ': ' + await fig('process').locator('.at-card-says').innerText()); for (const k of ['process', 'timeline', 'figures', 'agenda']) if (n !== 3) await shot(k, 'n' + n + '-' + k); for (let v = 0; v < 7; v++) { await p.locator('#lp button').nth(v).click(); if (n === 12) await shot('process', 'n12-kind' + v); await look('count ' + n + ' kind ' + v); } await p.click('#lp [data-v="0"]'); }
  console.log('2 any number of items: ' + seen.join(' | '));

  // 3. then and now
  await p.evaluate(() => setPages('cover,process,closing')); await tab('make'); await p.fill('#vs', 'Revenue, 95, 120\nCustomers, 310, 340\nReturns, 24, 18\nOrders, 80, 140'); await p.fill('#vsl', '2025, 2026'); await shot('then', 'then-bars'); await look('then'); await card('vs', 'then-card'); await fig('then').locator('[data-lay]').click(); await shot('then', 'then-cards'); await look('then cards');
  console.log('3 then and now: in the deck ' + (await deck()).includes('then') + ', ' + await p.textContent('#vstx') + ' marked: ' + await p.evaluate(() => [...holders.then.querySelectorAll('.mv')].filter((g) => /GREW MOST/.test(g.textContent)).map((g) => g.querySelector('text').textContent).join()));

  // 4. overview, then detail
  const before = (await deck()).length; await fig('process').locator('[data-zoom]').click(); const zoomed = await deck(); await shot('process~2', 'zoom-step2'); await look('zoom'); await p.evaluate(() => addPage('map')); await tab('proc'); await p.click('#zoomM'); await shot('map~3', 'zoom-region3'); await look('zoom map'); const both = (await deck()).length; await p.click('#zoomM'); await fig('process~1').locator('[data-zoom]').click();
  console.log('4 overview, then detail: ' + before + ' pages, zoomed ' + zoomed.join(',') + ', with regions ' + both + ', off again ' + (await deck()).join(','));

  // 5. one big number
  await tab('make'); await p.locator('#bigpick button').nth(1).click(); await shot('big', 'big'); await look('big'); await card('bigpick', 'big-card'); console.log('5 one big number: picked ' + await st('big') + ', page says ' + await p.evaluate(() => [...holders.big.querySelectorAll('text')].map((t) => t.textContent).join(' | ')));

  // 6. point at it
  await p.click('#pointers [data-v="growth"]'); await fig('growth').locator('[data-callt]').fill('The north pays for the rest'); await shot('growth', 'point-growth'); await p.click('#pointers [data-v="table"]'); await fig('table').locator('[data-point="table:1"] path').first().click(); await p.keyboard.type('Act here first'); await shot('table', 'point-bar'); await fig('table').screenshot({ path: O + '/i-point-page.png' });
  await p.click('#pointers [data-v="finance"]'); await fig('finance').locator('[data-point="finance:3"] path').first().click(); await p.keyboard.type('Half of it is rent'); await shot('finance', 'point-finance'); await look('point');
  console.log('6 point at it: ' + JSON.stringify(await st('call')) + ', stepped back on the bars ' + await p.evaluate(() => holders.table.querySelectorAll('[data-point][opacity]').length));

  // 7. words that always fit
  await p.evaluate(() => setPages('cover,agenda,process,closing')); const fits = [];
  for (const [name, t] of [['short', 'Our plan'], ['longer', 'Sales in the north, 2026'], ['long', 'How we win the northern market in three steady years'], ['endless', 'How we win the northern market in three steady years, and why the south has to wait until the factory is paid for']]) { await p.fill('#story', t + '\n' + Array.from({ length: name === 'short' ? 4 : 15 }, (_, i) => 'Point ' + (i + 1)).join('\n')); await p.waitForTimeout(350); fits.push((await p.locator('#fittx').innerText()).replace(/\n/g, ', ')); await shot('cover', 'words-' + name); await look('words ' + name); }
  await shot('agenda', 'words-agenda1'); await shot('agenda~2', 'words-agenda2'); await card('story', 'words-card'); console.log('7 words that fit: ' + fits.join(' | ') + ' | pages ' + (await deck()).join(','));

  // the light face, the downloads, a phone
  await p.evaluate(() => set({ pages: 'cover,agenda,process,then,big,growth,finance,table,map,closing', zoomP: 1, zoomM: 1, lv: 0 }));
  for (const where of ['#dlHtml', '#dlPptx']) { const d = p.waitForEvent('download', { timeout: 120000 }); await p.click(where); await (await d).saveAs(O + '/out9' + (where === '#dlHtml' ? '.html' : '.pptx')); }
  const last = await p.evaluate(() => window.lastDeck); console.log('downloads: HTML holds the callout ' + /Act here first/.test(fs.readFileSync(O + '/out9.html', 'utf8')) + ', PowerPoint ' + last.length + ' slides, as pictures ' + last.filter((x) => x.picture).length + ', most things ' + Math.max(...last.map((x) => x.n)));
  await p.click('#pface [data-v=light]'); for (const k of ['then', 'big', 'process~2', 'growth', 'table', 'map~2', 'agenda~2']) await shot(k, 'light-' + k.replace('~', '')); await look('light'); await p.click('#face'); await tab('make'); await p.screenshot({ path: O + '/i-app-light.png' });
  for (const f of ['classic', 'square', 'upright', 'paper']) { await p.evaluate((x) => set({ fmt: x }), f); await shot('then', f + '-then'); await shot('big', f + '-big'); }
  const m = await fresh(390, 844); let wide = false; for (const t of ['make', 'proc']) { await m.click('#t-' + t); await m.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; })); if (t === 'make') { await m.fill('#table', 'North, 40\nSouth, 25\nEast, 20\nWest, 15'); await m.fill('#vs', 'Revenue, 95, 120\nOrders, 80, 140'); await m.click('#pointers [data-v="growth"]'); await m.locator('details', { has: m.locator('#table') }).screenshot({ path: O + '/i-phone-table.png' }); await m.locator('figure[data-k="growth"]').screenshot({ path: O + '/i-phone-point.png' }); } else await m.locator('details', { has: m.locator('#count') }).screenshot({ path: O + '/i-phone-count.png' }); wide = wide || await m.evaluate(() => document.documentElement.scrollWidth > window.innerWidth); }
  console.log('phone: sideways scroll ' + wide); console.log('text over text, or past 80: ' + (bad.length ? bad.length + '\n   ' + bad.slice(0, 12).join('\n   ') : 'none')); console.log('errors', errs.slice(0, 6)); await b.close();
})();
