const {chromium}=require('playwright');const fs=require('fs');
const B='http://127.0.0.1:8186/';
(async()=>{
const br=await chromium.launch({args:['--disable-gpu']});
const ctx=await br.newContext({viewport:{width:1920,height:1080},recordVideo:{dir:'/tmp/vid/raw',size:{width:1920,height:1080}}});
const p=await ctx.newPage();const t0=Date.now();p.setDefaultTimeout(8000);
const ev=[];const cap=(text)=>{ev.push([(Date.now()-t0)/1000,text]);console.log(((Date.now()-t0)/1000).toFixed(1),text)};
const w=ms=>p.waitForTimeout(ms);
await p.goto(B+'#/');await p.waitForLoadState('networkidle');await w(800);
await p.addStyleTag({content:'#fakecur{position:fixed;z-index:999999;width:26px;height:26px;border-radius:50%;background:rgba(20,20,20,.35);border:2px solid #fff;box-shadow:0 0 0 1px #000;pointer-events:none;transition:left .55s ease,top .55s ease,transform .15s;left:960px;top:540px;transform:translate(-50%,-50%)}#fakecur.down{transform:translate(-50%,-50%) scale(.7)}'});
const ensure=async()=>p.evaluate(()=>{if(!document.getElementById('fakecur')){const d=document.createElement('div');d.id='fakecur';document.body.appendChild(d)}});
await ensure();
const hash=async h=>{await p.evaluate(h=>{location.hash=h},h);await w(900);await ensure();await p.evaluate(()=>window.scrollTo(0,0));};
const centre=async l=>{await l.first().evaluate(e=>e.scrollIntoView({behavior:'smooth',block:'center'}));await w(900);};
const point=async l=>{const b=await l.first().boundingBox();await p.evaluate(([x,y])=>{const c=document.getElementById('fakecur');c.style.left=x+'px';c.style.top=y+'px'},[b.x+b.width/2,b.y+b.height/2]);await w(700);};
const click=async l=>{await point(l);await p.evaluate(()=>document.getElementById('fakecur').classList.add('down'));await w(150);await l.first().click();await p.evaluate(()=>document.getElementById('fakecur').classList.remove('down'));await w(700);await ensure();};
const T=(s,ex=true)=>p.getByText(s,{exact:ex});
cap('START');
await w(3200);
// 1 post
cap('POST');await hash('#/community/new?type=need');await w(500);
try{await click(T('Use a pseudonym'));}catch(e){console.log('x pseud')}
await centre(p.locator('main .switch input'));await point(p.locator('main .switch'));await w(3000);
// 2 workspace
cap('GOAL');await hash('#/co-create/projects/pr-1');await w(600);await centre(T('Only Maya can change this goal',false));await point(T('Only Maya can change this goal',false));await w(2600);
cap('FEEDBACK');await centre(T('pressed on my knuckle',false));await point(T('pressed on my knuckle',false));await w(3200);
// 3 toolkit
cap('SEARCH');await hash('#/toolkit?q=grip');await w(1800);
const ex=T('Explore the drawing grip').first();await centre(ex);await click(ex);await w(800);
cap('FIT');await centre(T('7–12 mm',false));await point(T('7–12 mm',false));await w(2800);
cap('FIND');const fs1=p.getByRole('link',{name:/Find someone nearby/}).first();await centre(fs1);await click(fs1);await w(1000);
cap('DIRECTORY');try{await point(T('Finding help for',false));}catch(e){console.log('x fh')}await w(3200);
cap('PRIVATE');const back=T('Back to this design').first();await click(back);await w(700);
const ask=T('Ask the design team for a change').first();await centre(ask);await click(ask);await w(2600);
try{await click(p.getByRole('button',{name:'Cancel'}));}catch(e){await p.keyboard.press('Escape')}await w(500);
// 4 guide
cap('GUIDE');await hash('#/toolkit/r-5');await w(1200);try{await centre(T('Screen readers: a plain-text version is included',false));await point(T('Screen readers: a plain-text version is included',false));}catch(e){console.log('x guide')}await w(2600);
// 5 simple view
cap('SIMPLE');const sv=p.locator('.header-tools button[aria-pressed]').first();await p.evaluate(()=>window.scrollTo({top:0,behavior:'smooth'}));await w(700);await click(sv);await w(2600);await click(sv);await w(500);
// 6 showcase
cap('SHOWCASE');await hash('#/showcase');await w(1000);await p.evaluate(()=>{const e=document.getElementById('next-workshop');e&&e.scrollIntoView({behavior:'smooth',block:'start'})});await w(4800);
cap('END');await w(2500);
cap('STOP');
const vp=await p.video().path();await ctx.close();await br.close();
fs.writeFileSync('/tmp/vid/events.json',JSON.stringify({ev,vp}));
})();
