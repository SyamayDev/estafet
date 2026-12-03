// Screenshot cepat untuk pemeriksaan visual: node shot.mjs <path> <out.png> [lebar] [tinggi] [full]
import { chromium } from 'playwright';

const [, , path = '/', out = 'shot.png', w = '1440', h = '900', full = 'full'] = process.argv;
const BASE = process.env.BASE_URL ?? 'http://localhost:4173';
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: Number(w), height: Number(h) },
  reducedMotion: 'reduce',
  locale: 'id-ID',
});
const page = await ctx.newPage();
await page.goto(BASE + path, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.screenshot({ path: out, fullPage: full === 'full' });
await browser.close();
console.log('ok', out);
