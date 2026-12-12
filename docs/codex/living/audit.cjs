// Run against a local production build. JSON lines on stdout, nonzero exit on findings.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const base = process.argv[2] || 'http://127.0.0.1:8771/'
const routes = ['/', '/community','/community/new','/co-create','/co-create/projects/pr-1','/toolkit','/toolkit/r-1','/toolkit/r-5','/toolkit/manage','/toolkit/r-1/manage','/resources','/showcase','/me']
async function run() {
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH})
  try {
    for (const width of [390,1280]) {
      const page = await browser.newPage({viewport:{width,height:900}, reducedMotion:'reduce'})
      const errors = []
      page.on('pageerror', e => errors.push(e.message))
      page.setDefaultTimeout(4000)
      for (const route of routes) {
        await page.goto(base+'#'+route)
        await page.reload()
        await page.locator('main').waitFor()
        await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')})
        await page.evaluate(()=>document.fonts.ready)
        const result = await page.evaluate(async()=>{
          const report = await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})
          return {heading:document.querySelector('main h1')?.innerText,overflow:document.documentElement.scrollWidth-innerWidth,
            broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).length,
            issues:report.violations.map(v=>[v.id,v.nodes.length,v.nodes[0].target,v.nodes[0].html])}
        })
        if (errors.length) process.exitCode=1
        console.log(JSON.stringify({width,route,...result,errors:errors.splice(0)}))
        if (result.issues.length || result.overflow>0 || result.broken || /not found/i.test(result.heading)) process.exitCode=1
      }
      await page.goto(base+'#/toolkit?q=grip')
      await page.getByText('Explore the drawing grip',{exact:true}).first().click()
      await page.waitForURL('**/#/toolkit/r-1*')
      await page.getByText(/Find someone nearby/).first().click()
      await page.waitForURL('**/#/resources?*')
      assert.match(page.url(),/r-1/)
      assert.match(page.url(),/v=v0.1/)
      const text = label => page.getByText(label,{exact:true}).first()
      await text('Back to this design').click()
      await page.waitForURL('**/r-1?tab=adapt')
      await text('Ask the design team for a change').click()
      await page.locator('[role=dialog],dialog[open]').first().waitFor()
      await page.keyboard.press('Escape')
      await page.locator('[role=dialog],dialog[open]').first().waitFor({state:'hidden'})
      await page.goto(base+'#/toolkit')
      await text('Read the illustrated guide').click()
      await page.waitForURL('**/r-5*')
      await page.goto(base+'#/toolkit')
      await page.getByRole('button',{name:/^Save Adjustable drawing/i}).first().click()
      await page.reload()
      await page.getByRole('button',{name:/^Saved Adjustable drawing/i}).first().waitFor()
      await page.goto(base+'#/me')
      await page.locator('main a[href="#/toolkit/r-1"]').first().waitFor()
      await page.goto(base+'#/co-create?board=needs')
      await page.locator('article').filter({hasText:'A desk that works around me'}).getByText('View need').click()
      await page.getByRole('button',{name:/Offer help as maker|Help offered by Alex/}).first().waitFor()
      await page.keyboard.press('Escape')
      await page.goto(base+'#/community/new?type=need')
      await text('Use a pseudonym').click()
      assert.equal(await page.locator('main .switch input').isChecked(),false)
      await page.goto(base+'#/showcase')
      await page.getByRole('button',{name:'Become a partner'}).click()
      await text('Register interest (demo)').waitFor()
      await page.keyboard.press('Escape')
      await page.goto(base+'#/toolkit/r-1')
      await page.locator('.tk-plate-fig').first().waitFor()
      await page.locator('.header-tools button[aria-pressed]').first().click()
      await page.locator('.tk-plate-fig').first().waitFor({state:'hidden'})
      await text('Read the whole story as text (6 short parts)').click()
      assert.equal(await page.locator('.tk-story-full li').count(),6)
      assert.deepEqual(errors,[])
      console.log(JSON.stringify({width,journeys:'pass'}))
      await page.close()
    }
  } finally {await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1})
