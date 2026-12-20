// Capture the compendium for the store card (store-art/tools/explainers.py, card 04-compendium).
//
//   node sites/ffm/store-art/tools/capture-compendium.mjs
//
// Serves sites/ffm/static, opens the book as a buyer (premium_access mocked on the billing call, like the app's
// own unlock), opens three entries and scrolls to what the card shows. Writes the
// 1170x2532 portrait masters (390x844 at 3x, the size of the gameplay captures) to ../promo-shots/, three per language.
// Needs Playwright (`npx playwright install chromium` once; set NODE_PATH if it is installed globally).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

// require() honours NODE_PATH, so a globally installed Playwright works too (an ES import would not).
const { chromium } = createRequire(import.meta.url)('playwright');

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../static');
const out = path.resolve(here, '../../promo-shots');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': mime[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(0);

// Entries for the store card: the card stacks three of them, the division tricks (or, in the second variant, the
// Pythagoras squares) in front. `focus` says what to bring
// into the middle of the frame: a heading by its text, or the first picture matching a selector.
const SHOTS = [
  { name: 'circle', title: { de: 'Der Einheitskreis', en: 'The unit circle' }, focus: { selector: '.fig-circle' } },
  { name: 'fractions', title: { de: 'Brüche multiplizieren', en: 'Multiplying and dividing fractions' }, focus: { selector: '.fig-blue' } },
  { name: 'pythagoras', title: { de: 'Das rechtwinklige Dreieck und Pythagoras', en: 'The right triangle and Pythagoras' }, focus: { selector: '.fig-blue' } },
  { name: 'division', title: { de: 'Geteilt rechnen: Division', en: 'Division' }, focus: { heading: 'Trick 1' } },
];
const browser = await chromium.launch();
for (const locale of ['de', 'en']) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, locale: locale === 'de' ? 'de-DE' : 'en-GB' });
  const page = await ctx.newPage();
  await page.route('**/api/**', route => route.fulfill({
    status: 200, contentType: 'application/json',
    body: /billing/.test(route.request().url()) ? '{"premium_access":true}' : '{}',
  }));
  await page.goto(`http://localhost:${server.address().port}/index.html?lang=${locale}`);
  await page.waitForSelector('#btn-compendium', { state: 'attached' });
  await page.waitForTimeout(2500);
  await page.evaluate(() => document.getElementById('loading-screen')?.remove());
  await page.click('#btn-compendium', { force: true });
  for (const shot of SHOTS) {
    await page.fill('#compendium-search', shot.title[locale].split(' ')[0]);
    await page.waitForTimeout(300);
    await page.locator('.c-item', { hasText: shot.title[locale] }).first().click();
    // The first entries without a formula never load KaTeX; the headings are there in any case.
    await page.waitForSelector('#compendium-body .c-h');
    await page.waitForTimeout(1200);
    await page.evaluate(({ selector, heading }) => {
      const box = document.querySelector('#compendium');
      const target = heading
        ? [...box.querySelectorAll('h3, h4, .c-h')].find(h => h.textContent.includes(heading))
        : [...box.querySelectorAll('svg.fig')].find(f => f.querySelector(selector));
      target?.scrollIntoView({ block: heading ? 'start' : 'center' });
    }, shot.focus);
    await page.waitForTimeout(400);
    const file = path.join(out, `compendium-${shot.name}-${locale}.png`);
    await page.screenshot({ path: file });
    console.log(file);
    await page.click('#compendium-back', { force: true }).catch(() => {});
    await page.waitForTimeout(300);
  }
  await ctx.close();
}
await browser.close();
server.close();
