// Composes public/og-image.png (1200x630) from the real app icon and real screenshots.
// Run with: node scripts/make-og-image.mjs  (needs the Playwright Chromium browser)
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const path = (rel) => fileURLToPath(new URL(`../${rel}`, import.meta.url));
const dataUri = (rel, mime) => `data:${mime};base64,${readFileSync(path(rel)).toString('base64')}`;

const icon = dataUri('public/icon.svg', 'image/svg+xml');
const light = dataUri('docs/screenshots/dashboard-light.png', 'image/png');
const dark = dataUri('docs/screenshots/dashboard-dark.png', 'image/png');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #171717; color: #fff;
    font-family: -apple-system, 'Helvetica Neue', Arial, sans-serif; position: relative; }
  .glow { position: absolute; right: -120px; top: -160px; width: 760px; height: 760px; border-radius: 50%;
    background: radial-gradient(circle, rgba(139,92,246,.35), rgba(139,92,246,0) 65%); }
  .text { position: absolute; left: 72px; top: 0; bottom: 0; width: 600px; display: flex;
    flex-direction: column; justify-content: center; gap: 28px; }
  .icon { width: 96px; height: 96px; }
  h1 { font-size: 88px; line-height: 1; font-weight: 800; letter-spacing: -2px; }
  p { font-size: 34px; line-height: 1.3; color: #d4d4d4; }
  .meta { font-size: 26px; color: #a3a3a3; }
  .phone { position: absolute; width: 270px; height: 584px; border-radius: 32px; overflow: hidden;
    border: 3px solid #404040; box-shadow: 0 30px 60px rgba(0,0,0,.55); }
  .phone img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
  .a { left: 700px; top: 70px; transform: rotate(-4deg); }
  .b { left: 900px; top: 110px; transform: rotate(4deg); }
</style></head><body>
  <div class="glow"></div>
  <div class="text">
    <img class="icon" src="${icon}" alt="">
    <h1>Expense Bill</h1>
    <p>Fast, private, offline-first expense tracker</p>
    <div class="meta">No sign-up &middot; 10 languages</div>
  </div>
  <div class="phone a"><img src="${light}" alt=""></div>
  <div class="phone b"><img src="${dark}" alt=""></div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.setContent(html);
await page.screenshot({ path: path('public/og-image.png'), type: 'png' });
await browser.close();
console.log('wrote public/og-image.png');
