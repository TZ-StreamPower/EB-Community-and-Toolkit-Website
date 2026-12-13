import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
let g
function start(t){g='<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="810" viewBox="0 0 1440 810" role="img"><title>'+escape(t)+'</title><rect width="1440" height="810" fill="white"/><g font-family="Arial, sans-serif" fill="black">';txt(64,86,t,48,700,'start');line(64,119,1376,119)}
function save(name){writeFileSync(name+'.svg',g+'</g></svg>')}
function txt(x,y,t,size=31,b=400,a='middle'){g+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+b+'" text-anchor="'+a+'">'+escape(t)+'</text>'}
function line(x,y,u,v,d=false){g+='<path fill="none" stroke="black" stroke-width="2.8" '+(d?'stroke-dasharray="10 9"':'')+' d="M'+x+' '+y+'L'+u+' '+v+'"/>'}
function arrow(x,y,u,v,d=false){line(x,y,u,v,d);let a=Math.atan2(v-y,u-x);for(let z of [-.55,.55])line(u,v,u-18*Math.cos(a+z),v-18*Math.sin(a+z))}
function box(x,y,w,t,sub){g+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="134" rx="12" fill="white" stroke="black" stroke-width="3"/>';txt(x+w/2,y+53,t,33,700);txt(x+w/2,y+99,sub,28)}
function matrix(name,t,h,rows){start(t);let x=[68,488,967];h.forEach((a,i)=>txt(x[i],195,a,32,700,'start'));rows.forEach((row,i)=>{let y=230+i*128;line(64,y,1376,y);row.forEach((c,j)=>{let a=c.split('|');a.forEach((v,k)=>txt(x[j],y+(a.length>1?52:78)+k*38,v,29,j?400:700,'start'))})});save(name)}
matrix('01-Research','From research questions to design decisions',['Design gap','Design response','Evidence to show'],[['Scattered knowledge','Keep context with a design','Record 001 + guide 005'],['Different requirements','Describe fit and limits','7–12 mm pen diameter'],['Shared decisions','Keep the goal with Maya','Feedback on the grip'],['Local production','Carry the version forward','Resource Hub · v0.1']])
start('Participation by choice')
box(62,327,330,'Maya posts','Uses a pseudonym')
box(542,177,355,'Peers respond','No maker invitation')
box(542,509,355,'Invite a maker','Share selected details')
box(1016,509,360,'Shared project','Maya sets the goal')
line(392,394,459,394);line(459,244,459,576);arrow(459,244,542,244);arrow(459,576,542,576);arrow(897,576,1016,576)
txt(1018,235,'A conversation',31,700,'start');txt(1018,278,'can end here.',31,400,'start')
txt(720,738,'Receiving support does not depend on joining a project.',33,700);save('02-Choice')
start('How feedback changed the design')
box(60,246,376,'Goal','Keep using my pens');box(530,246,380,'First concept','Pressure on a knuckle');box(1004,246,376,'Revision','Adjustable diameter')
arrow(436,313,530,313);arrow(910,313,1004,313);line(1192,380,1192,562);arrow(1192,562,915,562);box(528,495,387,'Review required','Check the soft wrap');line(528,562,248,562,true);arrow(248,562,248,380,true)
txt(720,720,'The goal stays with Maya. The concept can change.',33,700);save('03-Feedback')
start('Finding local help without losing the design')
box(60,215,360,'Search','“grip”');box(539,215,362,'Toolkit 001','Check suitability');box(1020,215,360,'Resource Hub','Choose a region')
arrow(420,282,539,282);arrow(901,282,1020,282);line(1200,349,1200,544);arrow(1200,544,905,544);box(535,477,370,'Return to Adapt','Ask privately or stop');arrow(720,477,720,349,true)
txt(68,504,'Carried forward',30,700,'start');txt(68,553,'001  /  v0.1',32,400,'start');txt(68,599,'3D printing',32,400,'start')
txt(720,726,'Browsing the directory sends no message.',33,700);save('04-Handoff')
matrix('05-Toolkit','What belongs in a reusable record?',['Section','Question','Example'],[['Overview','Will it fit?','Pen diameter and limits'],['Making','Can I follow each step?','Materials and text guide'],['Adapt','Can I request a change?','Private message option'],['Version history','What has been shared?','Public record and draft']])
start('Learning from local adaptation')
box(95,178,438,'01   Public record','Design, limits and version');box(907,178,438,'02   Local workshop','Try an available material');box(907,504,438,'03   Feedback','The grip slips in use');box(95,504,438,'04   Private draft','Review and seek consent')
arrow(533,245,907,245);arrow(1126,312,1126,504);arrow(907,571,533,571);arrow(314,504,314,312,true)
txt(720,395,'Publish only if agreed.',34,700);txt(720,443,'The draft may stay private.',30)
txt(720,735,'Proposed workflow · Reproduction at a second site remains untested.',29);save('06-Loop')
matrix('07-Exchange','Why would people return?',['Participants','What they contribute','Reason to return'],[['People with EB|and carers','Experience and priorities','See what changed'],['Makers','Time, skills and prototypes','Learn from use'],['Local partners','Space, advice or funding','Plan the next session'],['Community team','Review and coordination','Keep records current']])
start('Simple View on a phone-sized screen')
txt(720,192,'Pages with a missing button name at 390 CSS px',34,700)
for(let r=0;r<2;r++){let y=274+r*172;txt(67,y+42,r?'Preview B':'Site root',33,700,'start');for(let i=0;i<13;i++){let x=335+i*65;g+='<rect x="'+x+'" y="'+y+'" width="49" height="60" fill="'+(r?'white':'black')+'" stroke="black" stroke-width="3"/>'}txt(1295,y+43,r?'0 / 13':'13 / 13',36,700)}
txt(720,617,'One shared control affected thirteen routes.',33,700);txt(720,684,'Next step: test the task with screen-reader users.',30);save('08-Access')
start('Public release and private revision')
box(72,213,450,'Public v0.1','Available while work continues');box(916,213,450,'Draft v0.2','Restricted to the design team')
arrow(522,280,916,280);txt(720,245,'Propose a change',27)
arrow(1141,347,1141,514);box(916,514,450,'Review and permission','Check what can be shared');arrow(916,581,522,581,true);box(72,514,450,'New public version','Only after approval')
txt(720,749,'A working concept and a published record can have different versions.',30);save('09-Versions')
