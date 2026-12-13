// Broad WCAG 2.2 AA sweep: axe across routes × widths × views × text sizes and open overlays,
// plus a keyboard walk per page checking focus visible (2.4.7) and not hidden by the header (2.4.11).
const { chromium } = require('playwright')
const base = process.argv[2]
const routes = ['/', '/community', '/community/p-1', '/community/new?type=need', '/co-create', '/co-create?board=ideas', '/co-create/projects/pr-1',
  '/toolkit', '/toolkit/r-1', '/toolkit/r-1?tab=adapt', '/toolkit/r-1?tab=making', '/toolkit/r-1?tab=history', '/toolkit/r-5', '/toolkit/manage', '/toolkit/r-1/manage',
  '/resources', '/resources?type=maker&q=3D+printing&for=r-1&v=v0.1', '/showcase', '/me', '/nowhere']
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']
const out = (o) => console.log(JSON.stringify(o))
async function axe(page) {
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
  return page.evaluate(async (tags) => {
    const r = await axe.run({ runOnly: { type: 'tag', values: tags } })
    return { v: r.violations.map(v => [v.id, v.nodes.length, v.nodes.slice(0, 3).map(n => n.target.join(' '))]), inc: r.incomplete.filter(v => ['color-contrast', 'target-size'].includes(v.id)).map(v => [v.id, v.nodes.length]) }
  }, tags)
}
;(async () => {
  const b = await chromium.launch()
  const configs = [
    { name: 'std-1280', w: 1280, h: 900, set: {} },
    { name: 'std-390', w: 390, h: 844, set: {} },
    { name: 'simple-390', w: 390, h: 844, set: { view: 'simple' } },
    { name: 'largest-1280', w: 1280, h: 900, set: { textScale: 1.5 } },
    { name: 'simple-largest-390', w: 390, h: 844, set: { view: 'simple', textScale: 1.5 } },
  ]
  for (const c of configs) {
    const ctx = await b.newContext({ viewport: { width: c.w, height: c.h } })
    const page = await ctx.newPage()
    await page.goto(base + '#/'); await page.locator('main h1').waitFor()
    await page.evaluate((set) => { const k = Object.keys(localStorage).find(k => /demo|eb/i.test(k)); const st = k ? JSON.parse(localStorage.getItem(k)) : null; if (st?.state?.settings) { Object.assign(st.state.settings, set); localStorage.setItem(k, JSON.stringify(st)) } window.__k = k }, c.set)
    for (const r of routes) {
      await page.goto(base + '#' + r); await page.reload(); await page.locator('main').waitFor(); await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(1300) // let the first-visit heading reveal finish
      const res = await axe(page)
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
      out({ cfg: c.name, route: r, over, ...res })
    }
    await ctx.close()
  }
  // overlays
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); const page = await ctx.newPage()
  const overlays = [
    ['/', 'menu', p => p.locator('.menu-toggle').click()],
    ['/', 'account', p => p.locator('.account-btn').click()],
    ['/', 'a11y-drawer', async p => { await p.locator('.account-btn').click(); await p.getByRole('menuitem', { name: 'Accessibility' }).click() }],
    ['/', 'about', p => p.getByRole('button', { name: 'About this demo' }).click()],
    ['/toolkit', 'saved', p => p.getByRole('button', { name: /Saved \(/ }).click()],
    ['/showcase', 'partner', p => p.getByRole('button', { name: 'Become a partner' }).click()],
    ['/toolkit/r-1?tab=adapt', 'ask-change', p => p.getByText('Ask the design team for a change', { exact: true }).first().click()],
  ]
  for (const [r, name, fn] of overlays) {
    await page.goto(base + '#' + r); await page.reload(); await page.locator('main h1').waitFor(); await page.waitForTimeout(1200)
    try { await fn(page); await page.waitForTimeout(300); out({ overlay: name, ...(await axe(page)) }) } catch (e) { out({ overlay: name, error: e.message.split('\n')[0] }) }
  }
  // keyboard walk
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const p = await (await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })).newPage()
    for (const r of routes) {
      await p.goto(base + '#' + r); await p.reload(); await p.locator('main').waitFor()
      const res = await p.evaluate(() => ({ title: document.title }))
      let stops = 0, noOutline = [], hidden = [], seen = new Set()
      await p.evaluate(() => document.activeElement?.blur())
      for (let i = 0; i < 160; i++) {
        await p.keyboard.press('Tab')
        const f = await p.evaluate(() => {
          const a = document.activeElement; if (!a || a === document.body) return null
          const cs = getComputedStyle(a); const rct = a.getBoundingClientRect()
          const outline = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2) || (cs.boxShadow && cs.boxShadow !== 'none')
          const pts = [[rct.left + 2, rct.top + 2], [rct.right - 2, rct.bottom - 2], [rct.left + rct.width / 2, rct.top + rct.height / 2]]
          const covered = rct.width > 0 && pts.every(([x, y]) => { const e = document.elementFromPoint(x, y); return e && !(a === e || a.contains(e) || e.contains(a)) })
          const id = a.tagName + '|' + (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 30)
          return { id, outline, covered, w: rct.width, h: rct.height }
        })
        if (!f) continue
        if (seen.has(f.id) && stops > 5) break
        seen.add(f.id); stops++
        if (!f.outline) noOutline.push(f.id)
        if (f.covered) hidden.push(f.id)
      }
      out({ kb: w, route: r, title: res.title, stops, noOutline: noOutline.slice(0, 5), noOutlineN: noOutline.length, coveredN: hidden.length, covered: hidden.slice(0, 5) })
    }
  }
  await b.close()
})()
