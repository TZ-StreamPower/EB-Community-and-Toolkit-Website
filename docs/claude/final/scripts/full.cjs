const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:960},deviceScaleFactor:2,reducedMotion:'reduce'});
for(const [n,u] of [['S10-5_workspace-FULLPAGE','co-create/projects/pr-1'],['S12-3_toolkit-001-FULLPAGE','toolkit/r-1'],['S12-5_toolkit-001-making-FULLPAGE','toolkit/r-1?tab=making'],['S12-7_guide-005-FULLPAGE','toolkit/r-5'],['S13-3_record-editor-FULLPAGE','toolkit/r-1/manage']]){
await p.goto('http://127.0.0.1:8772/#/'+u);await p.reload();await p.locator('main').waitFor();await p.waitForTimeout(800);await p.screenshot({path:`/tmp/full/${n}.jpg`,fullPage:true,quality:88});}
await b.close();})();
