# Rebuild the PPT handoff and GitHub guide from the archived originals (never edits the archive).
import copy, sys, docx
ARC='/mnt/project-files/eb-hifi/pitch/archive-2026-12-13-0222/'
OUT='/mnt/project-files/eb-hifi/pitch/'
ROOT_SHA=sys.argv[1]; ROOT_NOTE=sys.argv[2]   # e.g. "cda9ca3" "PR 32 + PR 33"
P34=sys.argv[3]=='merged'
SITE='https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/'
OFF=f'EB-demo-offline-{ROOT_SHA}.zip'

def set_text(p, text):
    rs=p.runs
    rs[0].text=text
    for r in rs[1:]: r.text=''
def set_runs(p, texts):
    rs=p.runs
    for r,t in zip(rs,texts): r.text=t
    for r in rs[len(texts):]: r.text=''
def insert_after(p, like=None):
    src=(like or p)._p
    new=copy.deepcopy(src); p._p.addnext(new)
    return docx.text.paragraph.Paragraph(new, p._parent)
def find(d, s):
    for p in d.paragraphs:
        if s in p.text: return p
    raise SystemExit('not found: '+s)

# ---------- PPT handoff ----------
d=docx.Document(ARC+'Tony-PPT-Handoff.docx')
p=find(d,'For Yichen & Yiran'); set_text(p,'For Yichen & Yiran · 13 Dec 2026 (updated) · Composition, type and animation are yours to decide')
p=find(d,'Live demo · 演示'); set_runs(p,['•  ','Live demo · 演示',f' Slide 11 only. {SITE}#/toolkit?q=grip  (site root, build {ROOT_SHA}, version B)'])
q=insert_after(p); set_runs(q,['•  ','Offline backup · 离线备份',f' {OFF}: unzip, double-click index.html, add #/toolkit?q=grip. No internet needed. 断网时用。'])
p=find(d,'Cue · 操作 Live demo once'); set_runs(p,['•  ','Cue · 操作',' Live demo once: grip results → open 001 → Find someone nearby → Back to this design. Each click answers at once; a page heading rises once on its first visit (under 1 s), never on Back. If a click stalls, switch to the stills or the offline backup. Move to 12 by 3:30.'])
p=find(d,'Open the demo URL on the presenting laptop'); set_text(p,f'•  Open {SITE} on the presenting laptop and on the venue network. Unzip the offline backup on the same laptop.')
p=find(d,'Do not open the site root'); set_text(p,'•  Use the site root only. Do not open /preview/, /preview-a11y/, /preview-a11y-b/ or the /pre-*/ archives during the pitch.')
q=insert_after(p); set_text(q,'•  Slide stills were taken on Preview B (b9388bb); the pages they show are unchanged on the root. Full pages were recaptured on the root.')
if P34:
    q2=insert_after(q); set_text(q2,'•  Slide 13 or 15 (optional): Showcase → “What comes back, and the next workshop” shows give and get back for members, makers and partners.')
d.save(OUT+'Tony-PPT-Handoff.docx')

# ---------- GitHub guide ----------
g=docx.Document(ARC+'EB-GitHub-Guide.docx')
p=find(g,'For the FGTDD team'); set_text(p,'For the FGTDD team · 13 Dec 2026 (updated) · Public repo, no login needed to view or download')
for p in g.paragraphs:
    if 'Live demo' in p.text and 'preview-a11y' in p.text:
        set_runs(p,[p.runs[0].text, *(['Live demo · 最新演示（B 版）'] if len(p.runs)>2 else []), f' {SITE}' ]) if len(p.runs)>1 else set_text(p,'•  Live demo · 最新演示（B 版） '+SITE)
for p in g.paragraphs:
    if p.text.strip().startswith('https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/'):
        set_text(p, SITE)
p=find(g,'Codex design log · 设计日志与图解')
q=insert_after(p); set_text(q,'•  Final log · 定稿迭代记录 '+('main' if P34 else 'branch claude/project-thread-2qs8bu')+' → docs/claude/final-iteration-log.md (merges, deploys, audits, demo walk, offline backup)')
p=find(g,'Screenshot not in the pack'); set_text(p,'•  Screenshot not in the pack: open the page on the site root and capture it at 1440 × 960 with Simple View off, or ask Tony.')
for p in g.paragraphs:
    if p.text.startswith('•  Install Node.js'):
        set_text(p,'•  Install Node.js, then: git clone the repo (main is the current site)')
for p in g.paragraphs:
    if '13 Dec · motion second pass' in p.text:
        extra='. Merged to main and deployed to the site root as '+ROOT_SHA+(' with the next-workshop section (PR 34).' if P34 else '.')
        set_text(p,p.text.lstrip('•').strip().join(['•  ',''])+extra)
# tables: branch map and online versions
for t in g.tables:
    for row in t.rows:
        c=[x.text for x in row.cells]
        def put(i,txt):
            cell=row.cells[i]; ps=cell.paragraphs; set_text(ps[0],txt)
            for extra in ps[1:]: set_text(extra,'') if extra.runs else None
        if c[0].strip()=='main':
            put(1,f'Website source. Current: {ROOT_SHA} ({ROOT_NOTE}). 网站源代码主线')
        elif c[0].startswith('tony/motion-integration'):
            put(1,'Motion second pass, Toolkit shelf, Showcase cards (PR 32, merged)')
        elif c[0].startswith('claude/project-thread-dto35u'):
            put(1,'Version B + all WCAG 2.2 AA fixes, b9388bb (PR 33, merged into main)'); put(2,'WCAG history')
        elif c[0].startswith('preview-a11y/') and not c[0].startswith('preview-a11y-b'):
            put(1,'Version B + WCAG fixes, b9388bb'); put(2,'Same pages as the root; pitch stills come from here')
        elif c[0].startswith('(site root)'):
            put(1,f'main {ROOT_SHA} ({ROOT_NOTE})'); put(2,'Use for the pitch. 演示只用这个')
        elif c[0].startswith('ux/, previous/'):
            put(0,'ux/, previous/, pre-motion/, pre-audit/, pre-toolkit2/, pre-final/'+(', pre-p2/' if P34 else ''))
            put(1,'Earlier main-site builds kept for comparison' + ('' if P34 else '; preview-final/ = PR 34 (next workshop)'))
g.save(OUT+'EB-GitHub-Guide.docx')
print('ok')
