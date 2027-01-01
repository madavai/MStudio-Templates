const {chromium}=require('playwright'); const fs=require('fs');
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1440,height:900},acceptDownloads:true}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,300))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
 const F='file://'+process.argv[2], O=process.argv[3]; await p.goto(F); await p.waitForTimeout(800);
 const st=(k)=>p.evaluate((k)=>state[k],k), openAll=()=>p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
 const shot=async(k,name)=>{ await p.locator(`figure[data-k=${k}] > svg`).screenshot({path:`${O}/d-${name}.png`}); };
 await p.click('#t-design'); await openAll(); console.log('designs shown',await p.locator('#designs .dpick').count());
 for(let i=0;i<6;i++){ await p.locator('#designs .dpick').nth(i).click(); await shot('process','des'+i+'-p'); await shot('cover','des'+i+'-c'); await shot('figures','des'+i+'-f'); console.log(i,await p.textContent('#y-design'),await st('frame'),await st('headS'),await st('shape')); }
 await p.screenshot({path:O+'/d-app.png'});
 // format across all pages
 await p.locator('#designs .dpick').nth(0).click(); for(const [k,v] of [['shade','100'],['corner','100'],['pad','100'],['line','100'],['type','100']]) await p.fill('#'+k,v); await p.click('#weight [data-v="2"]'); await shot('process','fmt-max'); await shot('compare','fmt-max-c');
 for(const [k,v] of [['shade','0'],['corner','0'],['pad','0'],['line','0'],['type','0']]) await p.fill('#'+k,v); await p.click('#weight [data-v="0"]'); await shot('process','fmt-min'); console.log('design now',await p.textContent('#y-design'));
 await p.fill('#dname','Acme house'); await p.click('#dsave'); console.log('mine',await p.locator('#mine .at-chip').count(),'gallery',await p.locator('#designs .dpick').count(),'|',await p.textContent('#y-design'));
 await p.locator('#designs .dpick').nth(3).click(); await p.locator('#mine .chip-go').first().click(); console.log('own design worn again',await st('corner'),await p.textContent('#y-design'));
 await p.locator('#designs .dpick').nth(0).click();
 // one page only
 await p.locator('figure[data-k=timeline] [data-sel]').click(); console.log('sel',await st('sel'),await st('scope'),'|',await p.textContent('#scopetx')); await p.locator('#designs .dpick').nth(2).click(); await p.fill('#corner','100'); await p.click('#frame [data-v=band]');
 console.log('family shape still',await st('shape'),'| over',JSON.stringify(await st('over')).slice(0,160)); await shot('timeline','one-timeline'); await shot('process','one-process-unchanged'); await p.screenshot({path:O+'/d-one.png'});
 await p.click('#clearover'); console.log('cleared',JSON.stringify(await st('over'))); await p.click('#scope [data-v=all]');
 // plain page
 await p.click('#t-pages'); await openAll(); await p.locator('#shelf [data-add=plain]').click(); for(let i=0;i<4;i++){ await shot('plain','plain'+i); await p.locator('figure[data-k=plain] [data-lay]').click(); }
 console.log('says:',await p.locator('figure[data-k=process] .at-card-says').textContent(),'| health:',(await p.locator('#health').innerText()).replace(/\n/g,' | ').slice(0,200));
 await p.click('#deckseg [data-v=all]'); console.log('objects per page:',await p.evaluate(()=>[...document.querySelectorAll('figure:not([hidden]) .at-card-says')].map(e=>e.textContent.split('·').pop().trim().split(' ')[0]).join(' '))); console.log('health all:',(await p.locator('#health').innerText()).replace(/\n/g,' | ').slice(0,400));
 await p.click('#deckseg [data-v=sales]'); let d2=p.waitForEvent('download',{timeout:120000}); await p.click('#dlPptx'); let dl=await d2; await dl.saveAs(O+'/out2.pptx'); console.log('pptx',fs.statSync(O+'/out2.pptx').size); let d1=p.waitForEvent('download'); await p.click('#dlHtml'); dl=await d1; await dl.saveAs(O+'/out2.html'); console.log('html',fs.statSync(O+'/out2.html').size);
 console.log('errors',errs.slice(0,6));
 const m=await ctx.newPage(); await m.setViewportSize({width:390,height:844}); await m.goto(F); await m.waitForTimeout(600); console.log('phone overflow',await m.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth)); await b.close(); })();
