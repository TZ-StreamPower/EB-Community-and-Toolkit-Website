// Slide 11 demo walk on the deployed root (version B), with timings and reveal counts.
const { chromium } = require('playwright');
const base = process.argv[2]; const out = process.argv[3];
(async()=>{
 const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1440,height:960},deviceScaleFactor:2});
 const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 const log=(...a)=>console.log(JSON.stringify(a));
 await p.addInitScript(()=>{window.__rev=0;new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(n=>{if(n.classList&&n.classList.contains('m-reveal-layer'))window.__rev++}))).observe(document,{subtree:true,childList:true});});
 await p.goto(base+'#/'); await p.locator('main').waitFor();
 // Reset demo
 await p.getByRole('button',{name:'Reset demo'}).click(); const toastSeen=await p.getByText('Demo data reset').first().isVisible().catch(()=>false);
 const ls=await p.evaluate(()=>Object.keys(localStorage)); log('reset',toastSeen,ls);
 const shot=async n=>{await p.waitForTimeout(1100); await p.screenshot({path:`${out}/${n}.jpg`,quality:90});};
 let t0=Date.now(); const step=async(name,fn)=>{const s=Date.now();await fn();log(name,'ms',Date.now()-s,'reveals',await p.evaluate(()=>window.__rev),p.url().replace(base,''));};
 await step('S11-1 search grip',async()=>{await p.goto(base+'#/toolkit?q=grip');await p.locator('main h1').waitFor();}); await shot('S11-1_toolkit-search-grip');
 log('grip results',await p.locator('main').innerText().then(t=>(t.match(/Explore the drawing grip/g)||[]).length));
 await step('S11-2 select card',async()=>{await p.getByText('Explore the drawing grip',{exact:true}).first().focus();}); 
 await p.goto(base+'#/toolkit?q=grip&sel=r-1'); await shot('S11-2_open-drawing-grip');
 await step('S11-3 open 001',async()=>{await p.getByText('Explore the drawing grip',{exact:true}).first().click();await p.waitForURL('**/#/toolkit/r-1*');}); await shot('S11-3_find-someone-nearby');
 await step('S11-4 find nearby',async()=>{await p.getByText(/Find someone nearby/).first().click();await p.waitForURL('**/#/resources?*');}); await shot('S11-4_directory-carries-design');
 const hub=await p.locator('main').innerText(); log('hub contacts no one',/contacts no one/.test(hub),'no region',/No region chosen yet/.test(hub),'v0.1',/v0\.1/.test(hub));
 await step('S11-5 back to design',async()=>{await p.getByText('Back to this design',{exact:true}).first().click();await p.waitForURL('**/r-1?tab=adapt');}); await shot('S11-5_back-to-design-adapt');
 await step('S11-6 ask change',async()=>{await p.getByText('Ask the design team for a change',{exact:true}).first().click();await p.locator('[role=dialog],dialog[open]').first().waitFor();}); await shot('S11-6_private-change-dialog');
 await p.keyboard.press('Escape');
 await step('Back',async()=>{await p.goBack();await p.waitForTimeout(300)}); await step('Forward',async()=>{await p.goForward();await p.waitForTimeout(300)});
 log('total ms',Date.now()-t0,'errors',errs);
 // after reset, Saved list empty?
 await b.close();})();
