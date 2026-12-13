// Motion A/B and keyboard checks. argv: base, expected version (A|B)
const { chromium } = require('playwright')
const base = process.argv[2], ver = process.argv[3]
;(async () => {
  const b = await chromium.launch(); const out = []
  for (const mode of ['standard', 'simple', 'os-reduce']) {
    const p = await b.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: mode === 'os-reduce' ? 'reduce' : 'no-preference' })
    await p.addInitScript(() => { window.__reveals = []; new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.classList?.contains('m-reveal-layer') || n.tagName === 'CANVAS') window.__reveals.push(location.hash + ' ' + (n.className || n.tagName)) }).observe(document, { childList: true, subtree: true }) })
    await p.goto(base + '#/toolkit?q=grip'); await p.locator('main h1').waitFor()
    if (mode === 'simple') { await p.locator('.view-btn').click() }
    await p.waitForTimeout(1200)
    const log = async () => p.evaluate(() => window.__reveals.splice(0))
    const initial = await log()
    await p.getByText('Explore the drawing grip', { exact: true }).first().click(); await p.waitForURL('**/toolkit/r-1*'); await p.waitForTimeout(300)
    const toDetail = await log()
    await p.getByText(/Find someone nearby/).first().click(); await p.waitForURL('**/resources?*'); await p.waitForTimeout(300)
    const toMakers = await log()
    await p.goBack(); await p.waitForTimeout(300)
    const back = await log()
    await p.goForward(); await p.waitForTimeout(300)
    const fwd = await log()
    out.push({ mode, initial: initial.length, toDetail: toDetail.length, toMakers: toMakers.length, back: back.length, forward: fwd.length, url: p.url().replace(base, '') })
    await p.close()
  }
  // keyboard: dialog trap and focus return; menu Esc at 390
  const p = await b.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
  await p.goto(base + '#/showcase'); await p.locator('main h1').waitFor()
  const trigger = p.getByRole('button', { name: 'Become a partner' }); await trigger.focus(); await p.keyboard.press('Enter')
  await p.locator('[role=dialog]').waitFor()
  let escaped = false
  for (let i = 0; i < 25; i++) { await p.keyboard.press('Tab'); if (!(await p.evaluate(() => !!document.activeElement.closest('[role=dialog]')))) escaped = true }
  for (let i = 0; i < 25; i++) { await p.keyboard.press('Shift+Tab'); if (!(await p.evaluate(() => !!document.activeElement.closest('[role=dialog]')))) escaped = true }
  await p.keyboard.press('Escape')
  const back = await p.evaluate(() => document.activeElement.textContent.trim())
  out.push({ dialogTrap: !escaped, focusReturnedTo: back })
  await p.goto(base + '#/'); await p.locator('main h1').waitFor()
  const p2 = await b.newPage({ viewport: { width: 390, height: 800 }, reducedMotion: 'reduce' })
  await p2.goto(base + '#/'); await p2.locator('main h1').waitFor()
  await p2.locator('.menu-toggle').focus(); await p2.keyboard.press('Enter')
  const open = await p2.locator('#main-nav').isVisible()
  await p2.keyboard.press('Escape')
  out.push({ menuOpened: open, menuClosed: !(await p2.locator('#main-nav').isVisible()), focusOnToggle: await p2.evaluate(() => document.activeElement.classList.contains('menu-toggle')), viewBtnName: await p2.locator('.view-btn').evaluate(e => e.textContent) })
  console.log(JSON.stringify({ version: ver, out }, null, 0))
  await b.close()
})()
