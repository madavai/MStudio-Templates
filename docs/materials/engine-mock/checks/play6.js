const {chromium}=require('playwright'); const fs=require('fs');
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1440,height:900},acceptDownloads:true}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,300))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
 const F='file://'+process.argv[2], O=process.argv[3], U=process.argv[4]; await p.goto(F); await p.waitForTimeout(800);
 const st=(k)=>p.evaluate((k)=>state[k],k), S=(part)=>p.evaluate((part)=>set(part),part), openAll=()=>p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
 const shot=async(k,name)=>{ await p.locator(`figure[data-k=${k}] > svg`).screenshot({path:`${O}/w-${name||k}.png`}); };
 const shown=()=>p.locator('figure:not([hidden])').count(); const tab=async(t)=>{ await p.click('#t-'+t); await openAll(); };
 await openAll();
 // pages: decks, kits, audiences, lengths
 for(const d of ['start','sales','all']){ await p.click(`#deckseg [data-v=${d}]`); console.log('deck',d,await shown()); }
 for(const k of ['matrix','swot','pyramid','flywheel','journey','lanes','tree','org','roadmap','tabs','table']) await shot(k);
 await p.click('#len [data-v=short]'); console.log('short',await shown(),await st('pages')); await p.click('#len [data-v=standard]'); console.log('standard',await shown()); await p.click('#len [data-v=full]'); console.log('full',await shown());
 for(const k of ['review','launch','conference','training']){ await p.click(`#kits [data-v=${k}]`); console.log('kit',k,await shown(),'|',await st('steps'),await st('motion'),await st('pat')); }
 for(const w of ['board','customers','team']){ await p.click(`#whom [data-v=${w}]`); console.log('whom',w,await shown(),'few',await st('few')); }
 await p.fill('#need','compare two offers'); console.log('need:',await p.locator('#needres').innerText()); await p.locator('#needres [data-add]').first().click(); console.log('added from need:',(await st('pages')).includes('compare'));
 console.log('health:',(await p.locator('#health').innerText()).replace(/\n/g,' | ')); await p.click('#deckseg [data-v=all]'); console.log('health all:',(await p.locator('#health').innerText()).replace(/\n/g,' | ').slice(0,200)); await p.locator('#health [data-mend=standard]').click(); console.log('mended to standard:',await shown(),await st('len'));
 await p.click('#deckseg [data-v=sales]');
 // process: steps named once, status
 await tab('proc'); await p.locator('#stepsets button').nth(0).click(); console.log('steps',await st('steps')); await p.locator('#stat button').nth(0).click(); await p.locator('#stat button').nth(0).click(); await p.locator('#stat button').nth(1).click(); console.log('stat',await st('stat'),'|',await p.locator('#stat').innerText());
 await S({pages:'cover,process,timeline,next,roadmap,pyramid,flywheel,journey,lanes,tabs,closing',lp:0}); for(const k of ['process','timeline','next','roadmap','pyramid','flywheel','journey','lanes','tabs']) await shot(k,'st-'+k);
 await p.locator('figure[data-k=tabs] [data-open="3"]').click(); console.log('open step',await st('open')); await shot('tabs','tabs-open');
 // every page: sections, where, numbers, format
 await tab('pages'); await p.click('#secCol'); await p.click('#where'); await p.click('#footer'); await shot('process','sec-process'); await shot('roadmap','sec-roadmap'); await shot('cover','sec-cover');
 for(const f of ['classic','square','upright','paper']){ await p.click(`#fmt [data-v=${f}]`); await shot('cover','fmt-'+f+'-cover'); await shot('process','fmt-'+f+'-process'); } await p.click('#fmt [data-v=wide]'); await p.click('#secCol'); await p.click('#where'); await p.click('#footer');
 // colours, readability, colour-blind view
 await tab('col'); await p.click('#sw1'); await p.fill('#cw-hex','#0B5FFF'); await p.click('#cw-ok'); console.log('colours window',await st('c1')); await p.locator('#combos button').nth(1).click(); console.log('combo',await st('c2')); await p.click('#cb'); console.log('cb class',await p.evaluate(()=>document.getElementById('slides').classList.contains('cb'))); await shot('process','cb'); await p.click('#cb');
 await tab('proc'); await p.click('#many [data-v="1"]'); await tab('pages'); console.log('health many:',(await p.locator('#health').innerText()).replace(/\n/g,' | ').slice(0,160)); await p.locator('#health [data-mend=safe]').click(); console.log('safe',await st('safe'));
 // look: style from a picture, mood, surprise
 await tab('look'); await p.setInputFiles('#sfile',O+'/logo.png'); await p.waitForTimeout(400); console.log('style:',await p.textContent('#stx')); await p.click('#moodw [data-v=tech]'); await p.click('#surprise');
 // brand: logo, house rules, lock
 await tab('brand'); await p.setInputFiles('#logo',O+'/logo.png'); await p.waitForTimeout(400); await p.click('#logoAt [data-v=tr]'); await p.click('#font [data-v=classic]'); await p.click('#margin'); await shot('process','rules'); await shot('cover','rules-cover'); await p.click('#margin'); await p.click('#font [data-v=modern]');
 await p.click('#brandLock'); console.log('locked',await p.locator('#sw1').isDisabled()); await p.click('#brandLock');
 // create: story, figures, table, wall, share
 await tab('make'); await p.fill('#story','Our plan for the year\nWin customers\nBuild the team\nShip the product'); await p.click('#lay'); await p.fill('#nums','Revenue: 120, Customers: 340, Growth: 56'); await p.fill('#table','North, 40\nSouth, 65\nEast, 90\nWest, 20'); console.log('table joined:',(await st('pages')).includes('table'));
 for(let i=0;i<4;i++){ await shot('table','table-'+i); await p.locator('figure[data-k=table] [data-lay]').click(); }
 await S({pages:'cover,metrics,figures,sales,table,closing'}); await shot('metrics','named-metrics'); await shot('figures','named-figures');
 await p.click('#wallb'); await p.waitForTimeout(200); await p.screenshot({path:O+'/w-wall.png'}); await p.locator('#wall-b button').nth(5).click(); await tab('pages'); await p.click('#share'); await p.click('#savedeck'); console.log('shared',await p.locator('#shared .at-chip').count(),'mydecks',await p.locator('#mydecks .at-chip').count());
 // upload, then the two downloads
 await p.setInputFiles('#upfile',U+'/t15.pptx'); await p.waitForFunction(()=>/read/.test(document.getElementById('uptx').textContent)); await p.waitForTimeout(400); await p.click('#upOwn'); console.log('upload deck',await st('pages'));
 let d1=p.waitForEvent('download'); await p.click('#dlHtml'); let dl=await d1; await dl.saveAs(O+'/out.html'); console.log('html',fs.statSync(O+'/out.html').size, await p.textContent('#dlsay'));
 let d2=p.waitForEvent('download',{timeout:120000}); await p.click('#dlPptx'); dl=await d2; await dl.saveAs(O+'/out.pptx'); console.log('pptx',fs.statSync(O+'/out.pptx').size, await p.textContent('#dlsay'));
 await p.click('#face'); await p.screenshot({path:O+'/w-full-light.png'}); await p.click('#face'); await p.screenshot({path:O+'/w-full-dark.png'});
 console.log('errors',errs.slice(0,6));
 const m=await ctx.newPage(); await m.setViewportSize({width:390,height:844}); await m.goto(F); await m.waitForTimeout(600); console.log('phone overflow',await m.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth)); await m.screenshot({path:O+'/w-m.png',fullPage:false}); await m.evaluate(()=>window.scrollTo(0,700)); await m.screenshot({path:O+'/w-m2.png'}); await b.close(); })();
