// Approximate the 3 AT-pending checks on a build: 1.3.1 / 4.1.2 via Chromium's accessibility tree
// (what a screen reader is given), 2.5.3 via label-in-name on every visible control.
const { chromium } = require('playwright'); const fs=require('fs');
const base=process.argv[2], outDir=process.argv[3];
const routes=['/','/community','/community/new','/co-create','/co-create/projects/pr-1','/toolkit','/toolkit/r-1','/toolkit/r-5','/toolkit/manage','/toolkit/r-1/manage','/resources','/showcase','/me'];
(async()=>{const b=await chromium.launch(); const sum=[];
for(const width of [1280,390]){const p=await b.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
for(const r of routes){await p.goto(base+'#'+r);await p.reload();await p.locator('main').waitFor();await p.waitForTimeout(300);
 const snap=await p.locator('body').ariaSnapshot(); fs.writeFileSync(`${outDir}/${width}${r.replace(/\//g,'_')||'_home'}.yaml`,snap);
 const res=await p.evaluate(()=>{
  const vis=e=>{const s=getComputedStyle(e);const rc=e.getBoundingClientRect();return rc.width>0&&rc.height>0&&s.visibility!=='hidden'&&!e.closest('[aria-hidden=true],[inert]')};
  const norm=s=>(s||'').replace(/\s+/g,'').toLowerCase();
  const name=e=>{ if(e.getAttribute('aria-labelledby')) return e.getAttribute('aria-labelledby').split(' ').map(i=>document.getElementById(i)?.textContent||'').join(' ');
   if(e.getAttribute('aria-label')) return e.getAttribute('aria-label'); if(e.labels&&e.labels.length) return [...e.labels].map(l=>l.textContent).join(' ');
   return e.textContent||e.getAttribute('title')||e.value||''};
  const visibleText=e=>{let t='';const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode;const pe=n.parentElement;if(pe&&vis(pe)&&!pe.closest('.sr-only,.visually-hidden'))t+=n.textContent+' '}return t};
  const ctrls=[...document.querySelectorAll('a[href],button,[role=button],[role=link],[role=tab],[role=switch],[role=checkbox],[role=menuitem],input,select,textarea')].filter(vis);
  const lin=[];let noName=0;
  for(const c of ctrls){const n=norm(name(c));const v=norm(visibleText(c));if(!n){noName++;continue} if(v&&v.length>1&&!n.includes(v))lin.push({v,n,tag:c.tagName})}
  const heads=[...document.querySelectorAll('main h1,main h2,main h3,main h4,main h5,main h6')].filter(vis).map(h=>+h.tagName[1]);let skips=0;for(let i=1;i<heads.length;i++)if(heads[i]>heads[i-1]+1)skips++;
  const h1=document.querySelectorAll('main h1').length;
  const lm={main:document.querySelectorAll('main').length,nav:[...document.querySelectorAll('nav')].map(n=>n.getAttribute('aria-label')||'(unnamed)'),banner:!!document.querySelector('header'),footer:!!document.querySelector('footer')};
  const toggles=[...document.querySelectorAll('[aria-pressed],[aria-expanded],[aria-selected],[aria-checked],input[type=checkbox]')].length;
  return {controls:ctrls.length,noName,labelInNameMismatch:lin,h1,headingSkips:skips,landmarks:lm,stateful:toggles};});
 sum.push({width,route:r,...res});}
 await p.close();}
fs.writeFileSync(`${outDir}/summary.json`,JSON.stringify(sum,null,1));
const bad=sum.filter(s=>s.noName||s.labelInNameMismatch.length||s.h1!==1||s.headingSkips);
console.log('pages',sum.length,'controls',sum.reduce((a,s)=>a+s.controls,0),'with problems',bad.length);
bad.forEach(s=>console.log(JSON.stringify({w:s.width,r:s.route,noName:s.noName,h1:s.h1,skips:s.headingSkips,lin:s.labelInNameMismatch.slice(0,4)})));
await b.close();})();
