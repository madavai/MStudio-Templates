// Presses the colour mock as a person does, on each file, and writes pictures to look at:
//   node checks/play1.cjs <the built file> <a folder for the pictures, with logo.png> <a .pptx> [more .pptx]
// It proves that words, places and sizes of the saved file are the original's: every slide with its colours and its paint taken out is equal.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const slides = (f) => JSON.parse(execFileSync('python3', ['-I', '-c', `
import zipfile,sys,json,re
import xml.etree.ElementTree as E
A='{http://schemas.openxmlformats.org/drawingml/2006/main}'
z=zipfile.ZipFile(sys.argv[1]); o={}
for n in sorted(x for x in z.namelist() if re.match(r'ppt/slides/slide\\d+\\.xml$',x)):
    r=E.fromstring(z.read(n)); o[n]=[[t.text or '' for t in r.iter(A+'t')],[sorted(e.attrib.items()) for t in ('off','ext','chOff','chExt') for e in r.iter(A+t)],[e.attrib['sz'] for e in r.iter(A+'rPr') if 'sz' in e.attrib],[e.attrib.get('prst') for e in r.iter(A+'prstGeom')]]
print(json.dumps(o))`, f], { maxBuffer: 1 << 28 }));
(async () => {
  const [page, shots, ...files] = process.argv.slice(2), b = await chromium.launch(); let bad = 0; const ok = (t, c) => { if (!c) bad++; console.log((c ? 'ok   ' : 'NOT  ') + t); };
  await Promise.all(files.map(async (f) => { const n = path.basename(f).replace(/\.\w+$/, ''), c = await b.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true }), p = await c.newPage(), errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.goto('file://' + path.resolve(page)); await p.waitForTimeout(600); await p.screenshot({ path: shots + '/' + n + '-0.png' }); ok(n + ': no panel before a file', !(await p.isVisible('#props')));
    await p.setInputFiles('#upfile', f); await p.waitForSelector('#kafter svg', { timeout: 20000 }); await p.waitForTimeout(2500);
    const look = () => p.evaluate(() => [...document.querySelectorAll('#slides figure svg')].map((s) => [...s.querySelectorAll('*')].slice(0, 400).map((x) => { const q = getComputedStyle(x); return q.fill + q.stopColor + q.stroke; }).join()).join('|')), first = await look();
    await p.screenshot({ path: shots + '/' + n + '-1.png' }); ok(n + ': twelve ready colours drawn', (await p.locator('#ready svg').count()) === 12);
    const moved = async (t, fn) => { const a = await look(); await fn(); await p.waitForTimeout(900); ok(n + ': ' + t, (await look()) !== a); };
    await moved('a ready colour', () => p.click('#ready [data-j="2"]')); await p.screenshot({ path: shots + '/' + n + '-2.png' });
    const slide = (id, v) => p.evaluate(([i, x]) => { const e = document.getElementById(i); e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v]);
    await moved('the first colour', () => slide('h1', 265)); await moved('calm to vivid', () => slide('vivid', 90)); if (await p.evaluate(() => KF.pinned)) ok(n + ': no ground colour to move, and the page says so', /ground/.test(await p.textContent('#uptx'))); else await moved('dark to light', () => slide('light', 15)); await p.screenshot({ path: shots + '/' + n + '-3.png' });
    await moved('the look neon', () => p.click('#look [data-v="neon"]')); await p.screenshot({ path: shots + '/' + n + '-4.png' });
    const [d] = await Promise.all([p.waitForEvent('download', { timeout: 30000 }), p.click('#dlPptx')]), out = shots + '/' + n + '-saved.pptx'; await d.saveAs(out);
    ok(n + ': words, places, sizes and forms are the original\u2019s', JSON.stringify(slides(out)) === JSON.stringify(slides(f)));
    await p.click('#ba [data-v="before"]'); ok(n + ': before is shown', await p.isVisible('#kbefore')); await p.click('#ba [data-v="after"]');
    await p.click('#kall'); await p.waitForTimeout(1200); ok(n + ': back to my file', (await look()) === first);
    const at = await p.evaluate(() => KF.look), own = execFileSync('python3', ['-I', '-c', 'import zipfile,sys,re;z=zipfile.ZipFile(sys.argv[1]);print(len(re.findall(r"<a:(?:srgbClr|schemeClr)\\b",re.sub(r"<a:endParaRPr.*?</a:endParaRPr>","",z.read(sys.argv[2]).decode(),flags=re.S))))', f, await p.evaluate(() => KF.slides[KF.look].part)]).toString().trim() !== '0';   // read from the file itself, not asked of the page; the mark at a line's end is not seen
    await p.click('#who [data-v="page"]'); ok(n + ': slide ' + (at + 1) + (own ? ' has colours of its own and can be chosen alone' : ' has none of its own, and the page says so'), own === !(await p.textContent('#whosay')));
    if (await p.textContent('#whosay')) ok(n + ': a slide with no colour of its own says so, and all slides stay chosen', (await p.getAttribute('#who [data-v="all"]', 'aria-pressed')) === 'true'); else { const worn = (sel) => p.evaluate((q) => [...document.querySelector(q).querySelectorAll('*')].map((x) => { const c = getComputedStyle(x); return c.fill + c.stopColor + c.stroke; }).filter((x) => x.indexOf('url') < 0).join('|'), sel);
      await p.waitForTimeout(1500); const tile = await worn('#ready [data-j="3"] svg'); await moved('one slide alone', () => p.click('#ready [data-j="3"]')); ok(n + ': the slide is as its tile showed it', tile === await worn('#slides figure[data-k="u' + (at + 1) + '"] svg')); const now = (await look()).split('|'), was = first.split('|'); ok(n + ': only that slide moved', now.filter((x, i) => x !== was[i]).length === 1);
      await p.fill('#setname', 'Of this slide'); await p.click('#saveset'); await p.click('#who [data-v="all"]'); await p.click('#sets button'); await p.waitForTimeout(400); ok(n + ': a set saved on one slide holds its colours', (await p.evaluate(() => state.c1)) === '#a8326e'); }
    await p.click('#who [data-v="all"]'); if (await p.isVisible('#kall')) await p.click('#kall'); await p.waitForTimeout(600); await p.setInputFiles('#logo', shots + '/logo.png'); await p.waitForTimeout(900); ok(n + ': colours found in a picture', (await p.locator('#found button').count()) > 0);
    await p.click('#kroles .krow:has-text("First colour") [data-e]'); ok(n + ': a colour can be moved or locked', await p.isVisible('#kmove [data-r="lock"]')); await moved('one colour given a new one', async () => { await p.click('#swpick'); await p.fill('#cw-hex', '#FF00AA'); await p.click('#cw-ok'); }); ok(n + ': it stands there exactly', (await p.evaluate(() => Object.values(KF.val))).indexOf('#ff00aa') >= 0);
    await p.click('#swpick'); await p.fill('#cw-hex', '#00FF00'); await p.click('#cw-no'); await p.waitForTimeout(300); ok(n + ': Cancel keeps what was there', (await p.evaluate(() => Object.values(KF.val))).indexOf('#ff00aa') >= 0);
    await p.click('#kall'); await p.waitForTimeout(300); await p.click('#sw1'); await p.fill('#cw-hex', '#00FF00'); await p.keyboard.press('Escape'); await p.waitForTimeout(300); ok(n + ': Escape on an untouched file leaves no mark', !(await p.isVisible('#kall')) && !(await p.textContent('#kworn')));
    ok(n + ': no word of a switch that is not there', !/switch it on/.test(await p.textContent('#foundtx')));
    if (own) { await p.click('#who [data-v="page"]'); await p.click('#swpick'); ok(n + ': a new colour is for all slides', (await p.getAttribute('#who [data-v="all"]', 'aria-pressed')) === 'true'); await p.click('#cw-no'); }
    await p.click('#swpick'); await p.fill('#cw-hex', '#00FF00'); await p.keyboard.press('Escape'); await p.waitForTimeout(300); ok(n + ': Escape keeps it too', (await p.evaluate(() => Object.values(KF.val))).indexOf('#00ff00') < 0);
    if (await p.isVisible('#kall')) await p.click('#kall'); await p.waitForTimeout(500); await p.evaluate(() => { kfSet({ pick: { [Object.keys(KF.ent)[0]]: '#ff00aa' } }); state.upOwn = 1; paint(); }); const v0 = await p.evaluate(() => JSON.stringify(KF.val));
    await p.click('#kmove [data-r="lock"]'); await p.waitForTimeout(400); ok(n + ': a lock moves no other colour', await p.evaluate((v) => { const was = JSON.parse(v); return Object.keys(was).every((k) => KF.val[k] === was[k] || KF.ent[KF.uses[k].e].hex === KF.ent[KF.sel].hex || k.split('>').slice(1).join().indexOf(KF.ent[KF.sel].hex.slice(1)) >= 0); }, v0));   // the locked colour itself, and words that stand on it, may
    // a file with no second colour: a colour moved there moves no other
    ok(n + ': a first role of second colour shifts nothing else', await p.evaluate(() => { keptHome(); const l = Object.values(KF.ent).filter((e) => e.n && roleNow(e) === 'first'); if (KF.B || l.length < 2) return true; state.upOwn = 1; paint(); const was = Object.assign({}, KF.val), s = l[1]; roleSet({ over: { [s.key]: 'second' } }); return Object.keys(was).every((k) => KF.val[k] === was[k]); }));
    await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(600); await p.screenshot({ path: shots + '/' + n + '-p1.png' }); ok(n + ': nothing runs out of a phone', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.evaluate(() => document.getElementById('light').scrollIntoView({ block: 'center' })); await p.waitForTimeout(300); await p.screenshot({ path: shots + '/' + n + '-p2.png' });
    await p.evaluate(() => { document.getElementById('dlsay').textContent = document.getElementById('whosay').textContent = 'old'; }); await p.setInputFiles('#upfile', f); await p.waitForTimeout(2500); ok(n + ': another file clears the old messages', !/old/.test(await p.textContent('#dlsay') + await p.textContent('#whosay')));
    ok(n + ': no error ' + errs.slice(0, 2).join(' / '), !errs.length); await c.close(); }));
  await b.close(); console.log(bad ? bad + ' NOT as wanted' : 'all as wanted'); process.exit(bad ? 1 : 0);
})();
