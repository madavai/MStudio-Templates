const {chromium}=require('playwright'); const fs=require('fs');
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1440,height:900},acceptDownloads:true}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,300))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
 const F='file://'+process.argv[2], O=process.argv[3]; await p.goto(F); await p.waitForTimeout(800);
 const st=(k)=>p.evaluate((k)=>state[k],k), S=(part)=>p.evaluate((part)=>set(part),part), openAll=()=>p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
 const shot=async(k,name)=>{ await p.locator(`figure[data-k=${k}] > svg`).screenshot({path:`${O}/e-${name}.png`}); }; const tab=async(t)=>{ await p.click('#t-'+t); await openAll(); };
 // one press: light and dark
 await shot('process','dark-p'); await shot('cover','dark-c'); await p.click('#pface [data-v=light]'); console.log('light',await st('light')); await shot('process','light-p'); await shot('cover','light-c'); await shot('figures','light-f'); await shot('compare','light-cmp');
 await tab('design'); for(const i of [1,2,4]){ await p.locator('#designs .dpick').nth(i).click(); await shot('process','light-des'+i); await shot('figures','light-desf'+i); } await p.locator('#packs button').nth(2).click(); console.log('pack',await st('c1'),await st('pat')); console.log('taste:',await p.textContent('#tastetx'));
 await p.locator('#designs .dpick').nth(0).click(); await p.click('#pface [data-v=dark]'); console.log('dark again',await st('light'));
 // new pages and charts
 await S({pages:'cover,table,map,scene,figures,closing',table:'North, 40\nSouth, 65\nEast, 90\nWest, 20'}); for(let i=0;i<11;i++){ await S({tv:i}); if(i>=4) await shot('table','chart'+i); } await S({tv:2}); await tab('make'); for(const k of ['people','coins','houses']){ await p.click(`#pic [data-v=${k}]`); await shot('table','pic-'+k); }
 await shot('map','map'); for(let i=0;i<3;i++){ await S({sc:i}); await shot('scene','scene'+i); }
 await p.fill('#icq','team'); console.log('icons for team',await p.locator('#icgrid button').count()); await p.locator('#icgrid button').first().click(); console.log('words',await st('words')); await p.click('#drawpic'); await shot('profile','drawpic');
 let d1=p.waitForEvent('download'); await p.click('#dlHtml'); let dl=await d1; await dl.saveAs(O+'/out3.html'); console.log('html',fs.statSync(O+'/out3.html').size,'light after export',await st('light'));
 let d2=p.waitForEvent('download',{timeout:120000}); await p.click('#dlPptx'); dl=await d2; await dl.saveAs(O+'/out3.pptx'); console.log('pptx',fs.statSync(O+'/out3.pptx').size);
 await p.screenshot({path:O+'/e-app.png'}); console.log('errors',errs.slice(0,6));
 const h=await ctx.newPage(); const he=[]; h.on('pageerror',e=>he.push(e.message)); await h.setViewportSize({width:1000,height:700}); await h.goto('file://'+O+'/out3.html'); await h.waitForTimeout(400); await h.screenshot({path:O+'/e-html-a.png'}); await h.click('#f'); await h.waitForTimeout(400); await h.screenshot({path:O+'/e-html-b.png'}); console.log('downloaded page: body class',await h.evaluate(()=>document.body.className),'errors',he);
 const m=await ctx.newPage(); await m.setViewportSize({width:390,height:844}); await m.goto(F); await m.waitForTimeout(600); console.log('phone overflow',await m.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth)); await b.close(); })();
