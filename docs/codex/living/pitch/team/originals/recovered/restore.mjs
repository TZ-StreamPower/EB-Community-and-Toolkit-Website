import {writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
// Reconstructed from the 7 Dec labels. Geometry is new.
const esc=t=>t.replaceAll('&','&amp;')
const txt=(x,y,t,sz=25,b=400)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial,sans-serif" font-size="${sz}" font-weight="${b}">${esc(t)}</text>`
const ellipse=(x,y,rx,ry,d='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="white" stroke="black" stroke-width="2" stroke-dasharray="${d||'none'}"/>`
const line=(x,y,u,v)=>`<path d="M${x} ${y}L${u} ${v}" stroke="black" stroke-width="2" fill="none"/>`
function page(n,t,s){writeFileSync(n+'-reconstruction.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 760" width="1200" height="760"><title>${t}</title><rect width="1200" height="760" fill="white"/>${txt(600,67,t,36,700)}${s}</svg>`)}
page('07','Community-led support ecosystem',ellipse(600,355,446,228)+ellipse(600,385,327,166)+ellipse(600,417,207,92)+txt(600,184,'Participation',29)+txt(600,281,'Empowerment',29)+txt(600,427,'Sense of belonging',32,700)+line(600,583,600,627)+line(303,627,897,627)+line(303,627,303,654)+line(897,627,897,654)+txt(303,696,'Personalised support',28)+txt(897,696,'Contribution & flourishing',28))
let s=''
const groups=[[292,218,'Peer knowledge'],[908,218,'Community support'],[218,419,'Resources & funding'],[982,419,'Professional expertise'],[292,620,'Making expertise'],[908,620,'Local organisations']]
for(let [x,y] of groups)s+=line(600,419,x,y)
for(let [x,y,t] of groups)s+=ellipse(x,y,171,68)+txt(x,y+9,t,24)
page('08','Needs-driven ecosystem',s+ellipse(600,419,190,121)+txt(600,410,'People with EB & carers',28,700)+txt(600,452,'Needs & goals',25))
