// Reflow / text-spacing / root 200% / headings / skip link, local build. JSON lines.
const { chromium } = require('playwright')
const base = process.argv[2] || 'http://127.0.0.1:8771/'
const routes = ['/', '/community','/community/new','/co-create','/co-create/projects/pr-1','/toolkit','/toolkit/r-1','/toolkit/r-5','/toolkit/manage','/toolkit/r-1/manage','/resources','/showcase','/me']
const spacing = `* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-bottom: 2em !important; }`
const conds = [['320','normal',320,800,''],['320','spacing',320,800,spacing],['1280','root200',1280,800,'html{font-size:200%!important}']]
;(async () => {
  const browser = await chromium.launch()
  let bad = 0
  for (const [w, cond, vw, vh, css] of conds) {
    const page = await browser.newPage({ viewport: { width: vw, height: vh }, reducedMotion: 'reduce' })
    for (const route of routes) {
      await page.goto(base + '#' + route); await page.reload(); await page.locator('main').waitFor()
      if (css) await page.addStyleTag({ content: css })
      await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(150)
      const r = await page.evaluate(() => {
        const over = Math.max(0, document.documentElement.scrollWidth - innerWidth)
        const culprits = []
        if (over) for (const el of document.querySelectorAll('body *')) {
          const b = el.getBoundingClientRect()
          if (b.right > innerWidth + 1 && b.width > 0 && getComputedStyle(el).position !== 'fixed') {
            let p = el.parentElement, clipped = false
            while (p) { const o = getComputedStyle(p).overflowX; if (o !== 'visible') { clipped = true; break } p = p.parentElement }
            if (!clipped) culprits.push((el.className && typeof el.className==='string' ? el.tagName.toLowerCase()+'.'+el.className.split(' ').join('.') : el.tagName.toLowerCase()) + '@' + Math.round(b.right))
          }
        }
        const heads = [...document.querySelectorAll('main h1, main h2, main h3, main h4, main h5, main h6')].filter(h => h.getClientRects().length).map(h => h.tagName[1]).join('')
        return { over, culprits: culprits.slice(-6), heads }
      })
      if (r.over) bad++
      console.log(JSON.stringify({ w, cond, route, ...r }))
    }
    await page.close()
  }
  // skip link from four starting points
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })
  for (const route of ['/', '/toolkit?skill=3d', '/toolkit/r-1', '/toolkit/manage']) {
    await page.goto(base + '#' + route); await page.reload(); await page.locator('main h1').waitFor()
    const before = await page.evaluate(() => ({ url: location.href, h1: document.querySelector('main h1')?.textContent, hist: history.length }))
    await page.locator('.skip-link').focus(); await page.keyboard.press('Enter')
    const after = await page.evaluate(() => ({ url: location.href, h1: document.querySelector('main h1')?.textContent, hist: history.length, active: document.activeElement?.id }))
    await page.keyboard.press('Tab')
    const next = await page.evaluate(() => { const a = document.activeElement; return a ? a.tagName + ' ' + (a.textContent || '').trim().slice(0, 40) + ' inMain=' + !!a.closest('main') : null })
    const ok = before.url === after.url && before.h1 === after.h1 && before.hist === after.hist && after.active === 'main' && /inMain=true/.test(next)
    if (!ok) bad++
    console.log(JSON.stringify({ skip: route, ok, before, after, next }))
  }
  await browser.close()
  console.error('problems', bad)
})()
