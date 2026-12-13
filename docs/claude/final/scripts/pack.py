# Refresh the screenshot pack: index.csv points at the site root; rebuild the index PDF in the same plain style.
import csv, html, os, shutil, subprocess, sys
SRC='/home/user/zipx/EB-Pitch-Screens'; WORK='/home/user/pack/EB-Pitch-Screens'
ROOT_SHA=sys.argv[1]
SITE='https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/'
shutil.rmtree('/home/user/pack',ignore_errors=True); shutil.copytree(SRC,WORK)
rows=list(csv.reader(open(f'{SRC}/index.csv',encoding='utf-8-sig')))
hdr,body=rows[0],rows[1:]
for r in body:
    if r[4].startswith('Preview B'):
        r[4]=r[4].replace('Preview B · b9388bb',f'Site root {ROOT_SHA} (captured on Preview B b9388bb, same page code)')
        r[5]=r[5].replace(SITE+'preview-a11y/',SITE)
    if r[0].startswith('2-full-pages/'):
        r[4]=f'Site root {ROOT_SHA} · recaptured 13 Dec (footer now has Next workshop)'
with open(f'{WORK}/index.csv','w',encoding='utf-8-sig',newline='') as f: csv.writer(f).writerows([hdr]+body)
css='''@page{size:A4 landscape;margin:12mm} body{font-family:Arial,"Noto Sans CJK SC",sans-serif;color:#000;font-size:9pt}
h1{font-size:16pt;margin:0 0 4px} p{margin:2px 0} table{border-collapse:collapse;width:100%;margin-top:6px} td{border:1px solid #000;padding:1px 4px;font-size:7.5pt}
.pg{page-break-before:always} .row{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.5px solid #000} .row b{font-size:12pt}
img{display:block;margin:8px auto 0;max-width:100%;max-height:150mm;object-fit:contain;border:1px solid #000} .s{font-size:8pt}'''
h=[f'<html><head><meta charset=utf-8><style>{css}</style></head><body>',
 '<h1>EB Pitch · Screenshot Pack</h1><p>Slides 8–15 · Tony · 13 Dec 2026 (updated)</p>',
 f'<p>Live site: {SITE} (site root, build {ROOT_SHA}, motion version B). The screens were captured on Preview B (b9388bb), which has the same page code as the root. 1440 × 960 at 2× (phones 390 px at 3×), reduced motion. All people and projects are fictional prototype data.</p>',
 '<p>Folders: 1-slides (main picks) · 2-full-pages (for cropping) · 3-history (earlier versions) · 4-before-after (accessibility fixes). Full list in index.csv.</p><table>']
for r in body: h.append('<tr>'+''.join(f'<td>{html.escape(x)}</td>' for x in (r[1],r[0],r[2]))+'</tr>')
h.append('</table>')
for r in body:
    h.append(f'<div class=pg><div class=row><b>{html.escape(r[0])}</b><span>Slide {html.escape(r[1])}</span></div>'
             f'<p>{html.escape(r[2])} · {html.escape(r[3])}</p><p class=s>{html.escape(r[4])} · {html.escape(r[5])}</p><img src="file://{WORK}/{r[0]}"></div>')
h.append('</body></html>')
open('/home/user/pack/index.html','w').write(''.join(h))
print(len(body))
