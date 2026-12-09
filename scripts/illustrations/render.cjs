// Renders every SVG under assets/illustrations/src to PNG in public/illustrations.
// Usage: node scripts/illustrations/render.cjs [name-filter]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '../..');
const src = path.join(root, 'design/illustrations/src');
const out = path.join(root, 'public/illustrations');
(async () => {
  const filter = process.argv[2] || '';
  const b = await chromium.launch();
  for (const group of fs.readdirSync(src)) {
    for (const f of fs.readdirSync(path.join(src, group)).filter((x) => x.endsWith('.svg') && x.includes(filter))) {
      const svg = fs.readFileSync(path.join(src, group, f), 'utf8');
      const [, w, h] = svg.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number);
      const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
      await p.setContent(`<html><body style="margin:0">${svg}</body></html>`);
      fs.mkdirSync(path.join(out, group), { recursive: true });
      await p.locator('svg').screenshot({ path: path.join(out, group, f.replace('.svg', '.png')) });
      await p.close();
      console.log(group + '/' + f);
    }
  }
  await b.close();
})();
