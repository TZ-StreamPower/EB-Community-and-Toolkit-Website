from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=__import__('os').getenv('CHROMIUM_PATH'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':1440,'height':960},reduced_motion='reduce')
 p.set_default_timeout(3500)
 def snap(n,full=False):
  p.evaluate('document.fonts.ready');p.wait_for_timeout(450);p.screenshot(path='screens/'+n+'.jpg',quality=94,full_page=full)
 def go(v,r=''):
  p.goto('http://127.0.0.1:8186/'+v+'/#/'+r);p.wait_for_timeout(350)
 def jump(r):go('preview-a11y',r)
 def centre(s):s.first.evaluate("e=>e.scrollIntoView({block:'center'})")
 jump('showcase');centre(p.get_by_text('Finding colour in everyday life',exact=True));snap('08-art')
 jump('');snap('09-home')
 jump('community/new?type=need');p.get_by_text('Use a pseudonym',exact=True).click();centre(p.locator('main .switch input'));snap('09-permission')
 for n,r in [('10-board','co-create?board=needs'),('10-ideas','co-create?board=ideas'),('10-goal','co-create/projects/pr-1'),('13-manage','toolkit/manage'),('13-edit','toolkit/r-1/manage'),('12-guide','toolkit/r-5'),('12-fit','toolkit/r-1')]:
  jump(r);snap(n);snap(n+'-full',True);print(n,p.locator('main').inner_text()[:100])
 jump('toolkit?q=grip')
 for n,label in zip(['11a-grip','11b-find','11c-directory','11d-return'],['Explore the drawing grip','Find someone nearby','Back to this design','Ask the design team for a change']):
  t=p.get_by_text(label,exact=True).first;centre(t);snap(n);t.click();p.wait_for_timeout(450);print(n,p.url)
 snap('11e-private');p.keyboard.press('Escape')
 jump('toolkit/r-1');centre(p.locator('.tk-plate-fig'));snap('08-story')
 p.get_by_text('Making',exact=True).first.click();snap('12-making',True)
 jump('toolkit/r-1');p.locator('.header-tools button[aria-pressed]').first.click();snap('14-simple')
 p.get_by_text('Read the whole story as text (6 short parts)',exact=True).click();centre(p.locator('.tk-story-full'));snap('14-text')
 p.set_viewport_size({'width':390,'height':900})
 jump('');snap('14-phone-on');p.locator('.header-tools button[aria-pressed]').first.click();snap('14-phone-off')
 for v in ['v2','v3','preview-a11y']:
  p.set_viewport_size({'width':1440,'height':960});go(v);snap('09-'+v+'-compare')
