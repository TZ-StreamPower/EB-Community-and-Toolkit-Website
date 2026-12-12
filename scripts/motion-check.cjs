/* Accessibility and performance check for the Motion Playground (motion-lab.html). */
const { chromium, devices } = require('playwright');
const fs = require('fs');
// Usage: npx vite build && npx vite preview --port 4180, then
//   AXE=/path/to/axe.min.js node scripts/motion-check.cjs
// Needs Playwright (not a project dependency) and axe-core's axe.min.js (npm pack axe-core).
const URL = process.env.LAB_URL || 'http://localhost:4180/motion-lab.html';
const AXE = process.env.AXE || '/tmp/axe/package/axe.min.js';
const OUT = process.env.OUT || 'motion-check.json';
const out = {};
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch();
  // ---------- 1. no autoplay ----------
  let p = await b.newPage({ viewport: { width: 1360, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
  await p.goto(URL); await sleep(2000);
  out.noAutoplay = await p.evaluate(() => ({
    runningAnimations: document.getAnimations().filter(a => a.playState === 'running').length,
    visibleCanvases: [...document.querySelectorAll('canvas')].filter(c => getComputedStyle(c).visibility === 'visible').length,
    videosPlaying: [...document.querySelectorAll('video')].filter(v => !v.paused).length,
  }));
  // ---------- 2. axe ----------
  await p.addScriptTag({ path: AXE });
  out.axe = await p.evaluate(async () => {
    const r = await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] });
    return r.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, sample: v.nodes.slice(0,2).map(n => n.target.join(' ')) }));
  });
  // ---------- 3. keyboard on the shelf ----------
  await p.locator('#shelf .m-spine-clip[aria-current="true"]').focus();
  await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight');
  await sleep(1200);
  out.keyboard = await p.evaluate(() => {
    const cur = document.querySelector('#shelf .m-spine-clip[aria-current="true"]');
    const all = [...document.querySelectorAll('#shelf .m-spine-clip')];
    return { activeIndex: all.indexOf(cur), focusedIsActive: document.activeElement === cur, tabbable: all.filter(x => x.tabIndex === 0).length,
      live: document.querySelector('#shelf [aria-live]').textContent };
  });
  await p.keyboard.press('Enter'); await sleep(200);
  out.keyboardOpen = await p.locator('#shelf .lab-hint').textContent();
  // click target stability: bounding boxes of spines don't overlap the active card
  out.targets = await p.evaluate(() => {
    const els = [...document.querySelectorAll('#shelf .m-spine-clip')].map(e => e.getBoundingClientRect());
    const vis = els.filter(r => r.right > 0 && r.left < innerWidth);
    return { minSpineWidth: Math.round(Math.min(...vis.map(r => r.width))), minHeight: Math.round(Math.min(...vis.map(r => r.height))) };
  });
  // ---------- 4. combined demo focus management ----------
  await p.locator('#combined .m-shelf-tools .m-btn--primary').click();
  await sleep(1800);
  out.combinedOpen = await p.evaluate(() => ({ focused: document.activeElement?.id, heading: document.getElementById('lab-detail-title')?.textContent }));
  await p.locator('#combined .lab-detail > .m-btn').click();
  await sleep(1600);
  out.combinedBack = await p.evaluate(() => ({ focusedClass: document.activeElement?.className, label: document.activeElement?.getAttribute('aria-label') }));
  // ---------- 5. list equivalent ----------
  await p.locator('#shelf button:has-text("Show as list")').click();
  out.listItems = await p.locator('#shelf .m-shelf-list li').count();
  out.shelfItems = 11;
  await p.locator('#shelf button:has-text("Show as shelf")').click();
  // ---------- 6. performance: matrix, depix, drag at 1x ----------
  const cdp = await p.context().newCDPSession(p);
  async function measure(label, fn) {
    await p.evaluate(() => (window.__motionFps.length = 0));
    await fn();
    await sleep(1100);
    const s = await p.evaluate(() => window.__motionFps.slice());
    out['perf_' + label] = { seconds: s.length, minFps: Math.min(...s.map(x => x.fps)), worstFrameMs: Math.max(...s.map(x => x.worstMs)) };
  }
  for (const throttle of [1, 4]) {
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle });
    await p.locator('#matrix .lab-stage').scrollIntoViewIfNeeded();
    await measure(`matrix_cpu${throttle}x`, async () => { await p.locator('#matrix .lab-stage-actions button').click(); await sleep(1500); });
    await p.locator('#depix .lab-stage').scrollIntoViewIfNeeded();
    await measure(`depix_cpu${throttle}x`, async () => { await p.locator('#depix .lab-stage-actions button').first().click(); await sleep(1600); });
    await p.locator('#shelf .lab-stage').scrollIntoViewIfNeeded();
    await measure(`shelfDrag_cpu${throttle}x`, async () => {
      const bb = await p.locator('#shelf .m-shelf-viewport').boundingBox();
      await p.mouse.move(bb.x + bb.width * 0.8, bb.y + bb.height / 2); await p.mouse.down();
      for (let i = 0; i < 60; i++) { await p.mouse.move(bb.x + bb.width * 0.8 - i * 9, bb.y + bb.height / 2); await sleep(16); }
      await p.mouse.up(); await sleep(600);
    });
    await p.locator('#fan .lab-stage').scrollIntoViewIfNeeded();
    await measure(`fanScroll_cpu${throttle}x`, async () => {
      for (let i = 0; i < 40; i++) { await p.evaluate(() => document.querySelector('.lab-fan').scrollTop += 25); await sleep(16); }
    });
  }
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  out.errors = errs;
  await p.close();

  // ---------- 7. reduced motion ----------
  const ctx = await b.newContext({ viewport: { width: 1360, height: 900 }, reducedMotion: 'reduce' });
  p = await ctx.newPage();
  await p.goto(URL); await sleep(500);
  const before = await p.locator('#matrix .lab-page-title .m-sr').textContent();
  await p.locator('#matrix .lab-stage-actions button').click();
  await sleep(80);
  out.reduced = {
    checkbox: await p.getByRole('checkbox', { name: 'Reduced motion' }).isChecked(),
    titleBefore: before,
    titleAfter80ms: await p.locator('#matrix .lab-page-title .m-sr').textContent(),
    visibleCanvases: await p.evaluate(() => [...document.querySelectorAll('canvas')].filter(c => getComputedStyle(c).visibility === 'visible').length),
    running: await p.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length),
  };
  await ctx.close();

  // ---------- 8. mobile ----------
  const m = await b.newContext({ ...devices['iPhone 13'] });
  p = await m.newPage();
  await p.goto(URL); await sleep(600);
  out.mobile = await p.evaluate(() => ({ overflowX: document.documentElement.scrollWidth - innerWidth }));
  await p.locator('#shelf .lab-stage').scrollIntoViewIfNeeded();
  
  await p.locator('#matrix .lab-stage').scrollIntoViewIfNeeded();
  
  await m.close();
  await b.close();
  fs.writeFileSync(OUT, JSON.stringify(out, null, 2));
  console.log(JSON.stringify(out, null, 2));
})();
