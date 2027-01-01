// Brings a template file written by studio-file.cjs, or the presentation file the mock's PowerPoint tile saves, into a local copy of
// Madav Studio, as a person does, and presses it: New > New presentation > Bring your own template > A template file (or A slide file) >
// Create, then every slide on the editing screen.
// It counts the things a person can choose on each slide, and on the first slide moves one, types into one and removes one.
//   node checks/studio-open.cjs <the Studio's built page (.test/index.html)> <a template file or a .pptx> <pages.json: the count of things on each slide> <a folder for the pictures> [first page, 0]
// Nothing of the Studio is changed: its page is opened from disk and all that is made stays in that browser.
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [studio, file, pagesFile, shots, first] = process.argv.slice(2), want = JSON.parse(fs.readFileSync(pagesFile, 'utf8')).slice(+first || 0);
  fs.mkdirSync(shots, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1440, height: 900 } }), errs = []; p.on('pageerror', (x) => errs.push(x.message.slice(0, 200)));
  const THING = /^[A-Za-z][A-Za-z ]*: -?[\d.]+, -?[\d.]+ · /;
  const things = () => p.evaluate((re) => [...document.querySelectorAll('[aria-label]')].map((x) => x.getAttribute('aria-label')).filter((t) => new RegExp(re).test(t)), THING.source);
  await p.goto('file://' + studio); await p.waitForTimeout(2500);
  await p.mouse.click(1380, 241); await p.waitForTimeout(700); await p.click('text=/^New presentation/'); await p.waitForTimeout(800);
  const deck = /\.pptx$/i.test(file);   // a presentation file comes in as "A slide file", a template file as "A template file"
  await p.click('text=Bring your own template'); await p.waitForTimeout(800); await p.click('#tp-ways [data-v="' + (deck ? 'slides' : 'file') + '"]'); await p.waitForTimeout(500);
  { const [fc] = await Promise.all([p.waitForEvent('filechooser'), p.click(deck ? '#tp-sfile' : '#tp-file')]); await fc.setFiles(file); } await p.waitForTimeout(deck ? 9000 : 4000);
  await p.screenshot({ path: shots + '/studio-taken-in.png' }); await p.click((await p.locator('#tp-use').isVisible()) ? '#tp-use' : '#tp-make'); await p.waitForTimeout(4000); await p.click('#portal-edit'); await p.waitForTimeout(3000);
  const tabs = await p.evaluate(() => [...document.querySelectorAll('[id^="ed-ds-"]')].filter((x) => x.offsetParent).map((x) => x.id).filter((id) => !/^ed-ds-(add|sec|cover|closing|prev|next)$/.test(id)));
  console.log('slides in the Studio ' + tabs.length + ', pages in the file ' + want.length);
  let bad = 0;
  for (let i = 0; i < tabs.length; i++) {
    await p.click('#' + tabs[i]); await p.waitForTimeout(900); const t = await things(), w = want[i] || { key: '?', n: -1 }, ok = t.length === w.n; if (!ok) bad++;
    const kinds = {}; t.forEach((x) => { const k = x.split(':')[0]; kinds[k] = (kinds[k] || 0) + 1; });
    console.log((ok ? '   ' : 'NOT').padEnd(4) + w.key.padEnd(10) + ' in the file ' + String(w.n).padStart(3) + ', to choose in the Studio ' + String(t.length).padStart(3) + '  ' + JSON.stringify(kinds));
    await p.screenshot({ path: shots + '/studio-' + w.key + '.png', clip: { x: 236, y: 156, width: 756, height: 428 } });
  }
  // the first slide: move one thing, type into one, remove one
  await p.click('#' + tabs[0]); await p.waitForTimeout(900); const before = await things();
  const pick = async (re) => { const lab = (await things()).find((t) => re.test(t)); await p.locator('[aria-label="' + lab + '"]').first().click({ force: true }); await p.waitForTimeout(500); return lab; };
  await pick(/^Oval/); for (let k = 0; k < 10; k++) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(600);
  const now = await things(), was = before.filter((t) => now.indexOf(t) < 0), moved = now.filter((t) => before.indexOf(t) < 0); console.log('moved with the arrow keys: "' + (was[0] || 'NOTHING').slice(0, 40) + '" is now "' + (moved[0] || 'NOT MOVED').slice(0, 40) + '"');
  const text = await pick(/^Text box/); await p.locator('[aria-label="' + text + '"]').first().dblclick({ force: true }); await p.waitForTimeout(600);
  await p.keyboard.press('Control+A'); await p.keyboard.type('Typed in Madav Studio'); await p.waitForTimeout(400); await p.keyboard.press('Escape'); await p.waitForTimeout(600);
  console.log('typed into a text: ' + (await p.evaluate(() => document.body.innerText.indexOf('Typed in Madav Studio') >= 0) ? 'the new words stand on the slide' : 'NOT THERE'));
  await pick(/^Rounded rectangle|^Shape/); await p.keyboard.press('Delete'); await p.waitForTimeout(600); const after = await things();
  console.log('removed one thing: ' + before.length + ' before, ' + after.length + ' after');
  await p.screenshot({ path: shots + '/studio-changed.png' });
  console.log('slides whose count differs: ' + bad + '; errors of the page: ' + JSON.stringify(errs.slice(0, 5)));
  await b.close();
})();
