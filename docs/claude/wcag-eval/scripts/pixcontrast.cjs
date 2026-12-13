// For text that axe could not judge (text over pictures/gradients): hide the text, screenshot its box,
// and compare the text colour with the worst background pixel (and the 5th percentile).
const { chromium } = require('playwright')
const base = process.argv[2], widths = [1280, 390]
const routes = ['/', '/community', '/co-create', '/toolkit', '/toolkit/r-1', '/resources', '/showcase', '/me', '/toolkit/r-1/manage', '/co-create/projects/pr-1', '/toolkit/manage', '/community/p-1']
;(async () => {
  const b = await chromium.launch(); const rows = []
  for (const w of widths) {
    const p = await b.newPage({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' })
    for (const r of routes) {
      await p.goto(base + '#' + r); await p.reload(); await p.locator('main').waitFor(); await p.evaluate(() => document.fonts.ready)
      await p.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
      const nodes = await p.evaluate(async () => {
        const inc = (await axe.run({ runOnly: ['color-contrast'] })).incomplete.flatMap(v => v.nodes)
        return inc.filter(n => ['bgOverlap', 'bgGradient', 'bgImage', undefined].includes(n.any[0]?.data?.messageKey)).map((n, i) => {
          const el = document.querySelector(n.target[0]); if (!el) return null
          el.setAttribute('data-pc', i)
          const cs = getComputedStyle(el), rc = el.getBoundingClientRect()
          const large = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && +cs.fontWeight >= 700)
          return { i, sel: n.target[0], color: cs.color, large, text: el.textContent.trim().slice(0, 40) }
        }).filter(Boolean)
      })
      for (const n of nodes) {
        const el = p.locator(`[data-pc="${n.i}"]`)
        if (!(await el.isVisible())) continue
        await el.scrollIntoViewIfNeeded()
        await p.evaluate((i) => { const e = document.querySelector(`[data-pc="${i}"]`); e.dataset.prev = e.style.cssText; e.style.setProperty('color', 'transparent', 'important'); e.querySelectorAll('*').forEach(c => c.style.setProperty('color', 'transparent', 'important')); e.style.setProperty('text-shadow', 'none', 'important') }, n.i)
        const clip = await p.evaluate((i) => { const e = document.querySelector(`[data-pc="${i}"]`); const r = e.getBoundingClientRect(), c = getComputedStyle(e); const px = k => parseFloat(c[k]) || 0
          // the content box only: borders, padding and rounded corners are not behind the letters
          const x = r.left + px('borderLeftWidth') + px('paddingLeft'), y = r.top + px('borderTopWidth') + px('paddingTop')
          return { x, y, width: Math.max(1, r.right - px('borderRightWidth') - px('paddingRight') - x), height: Math.max(1, r.bottom - px('borderBottomWidth') - px('paddingBottom') - y) } }, n.i)
        const buf = await p.screenshot({ clip }).catch(() => null)
        await p.evaluate((i) => { const e = document.querySelector(`[data-pc="${i}"]`); e.style.cssText = e.dataset.prev; e.querySelectorAll('*').forEach(c => c.style.removeProperty('color')) }, n.i)
        if (!buf) continue
        const res = await p.evaluate(async ({ b64, color }) => {
          const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode()
          const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0)
          const d = x.getImageData(0, 0, c.width, c.height).data
          const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }
          const L = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
          const [tr, tg, tb, ta] = color.match(/[\d.]+/g).map(Number)
          const ratios = []
          for (let k = 0; k < d.length; k += 16) { const a = ta ?? 1; const r = tr * a + d[k] * (1 - a), g = tg * a + d[k + 1] * (1 - a), bb = tb * a + d[k + 2] * (1 - a); const l1 = L(r, g, bb), l2 = L(d[k], d[k + 1], d[k + 2]); ratios.push((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)) }
          ratios.sort((a, b) => a - b)
          return { min: ratios[0], p5: ratios[Math.floor(ratios.length * 0.05)] }
        }, { b64: buf.toString('base64'), color: n.color })
        rows.push({ w, route: r, sel: n.sel, text: n.text, large: n.large, min: +res.min.toFixed(2), p5: +res.p5.toFixed(2) })
      }
    }
    await p.close()
  }
  for (const r of rows) console.log(JSON.stringify(r))
  await b.close()
})()
