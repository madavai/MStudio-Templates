// Writes every page of the built mock as template files of Madav Studio ("Bring your own template" > "A template file"),
// each thing on a page as one of the Studio's own editable kinds, and prints what could not be carried.
// The form is the Studio's published one: its docs/data-contract.md ("Templates") and docs/canvas-contract.md.
//   node checks/studio-file.cjs <the built mock> <a folder to write to> [the mock's settings to try, as JSON]
// The rule itself is the mock's own part `studio.js`, which its button "Download for Madav Studio" runs too: this check asks the page.
// Nothing of the Studio is needed to run it. A mock's check, not product code.
const { chromium } = require('playwright'); const fs = require('fs');

(async () => {
  const [mock, out, state] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await p.goto('file://' + mock); await p.waitForTimeout(900);
  const keys = await p.evaluate((st) => { setPages(PAGES.map((x) => x[0]).join(','), st); return PAGES.map((x) => x[0]); }, state ? JSON.parse(state) : null);
  await p.waitForTimeout(2500);
  const r = await p.evaluate((ks) => studioFiles(ks), keys), kinds = {};
  console.log('pages asked ' + keys.length + ', drawn ' + r.pages.length);
  r.pages.forEach((g) => { Object.keys(g.kinds).forEach((k) => { kinds[k] = (kinds[k] || 0) + g.kinds[k]; });
    console.log((g.n > 80 ? 'OVER 80  ' : '         ') + g.key.padEnd(10) + String(g.n).padStart(4) + (g.kept !== g.n ? ' kept ' + g.kept : '') + '  ' + JSON.stringify(g.kinds) + (Object.keys(g.left).length ? '  NOT CARRIED ' + JSON.stringify(g.left) : '')); });
  console.log('all kinds, as kept ' + JSON.stringify(kinds));
  r.files.forEach((f, i) => { const name = out + '/engine-mock-' + (i + 1) + '.json'; fs.writeFileSync(name, f.text); console.log('written ' + name + ', ' + f.slides + ' slides'); });
  fs.writeFileSync(out + '/pages.json', JSON.stringify(r.pages.map((g) => ({ key: g.key, name: g.name, n: g.kept, left: g.left }))));
  for (const k of keys) { const f = p.locator('figure.slide[data-k="' + k + '"] svg[role="img"]'); if (await f.count()) await f.screenshot({ path: out + '/mock-' + k + '.png' }); }
  await b.close();
})();
