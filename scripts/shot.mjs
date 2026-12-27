// Local screenshots: node scripts/shot.mjs <baseUrl> <path> <outPrefix> [width] [height] [scrollY,scrollY,...]
import { chromium } from 'playwright-core';
const [base, path, out, w = 1440, h = 900, ys = '0'] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.CHROMIUM });
const p = await b.newPage({ viewport: { width: +w, height: +h } });
p.on('console', (m) => m.type() === 'error' && console.log('console:', m.text()));
p.on('pageerror', (e) => console.log('pageerror:', e.message));
await p.goto(base + path, { waitUntil: 'load' });
await p.waitForTimeout(1500);
console.log('height', await p.evaluate(() => document.documentElement.scrollHeight), 'overflowX', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
for (const y of ys.split(',')) {
  await p.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), +y);
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `${out}-${y}.jpg`, type: 'jpeg', quality: 80 });
}
await b.close();
