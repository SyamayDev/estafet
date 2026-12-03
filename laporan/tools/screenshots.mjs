// Screenshot dokumentasi laporan (PROMPT_LAPORAN Bagian 7).
// Pakai: di root repo `npm run build && npm run preview -- --port 4173`, lalu `node screenshots.mjs`.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = process.env.BASE_URL ?? 'http://localhost:4173';
const here = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(here, '..', 'dokumentasi');
mkdirSync(OUT, { recursive: true });

const base = {
  forThisDevice: 'no', windowsVersion: '10', cpuText: '', cpuUnknown: false, ramGB: null, storageGB: null,
  storageType: null, tpm: null, biosMode: null, secureBoot: null, systemType: null, systemTypeAuto: false,
  uses: [], skill: null, windowsLook: null, healthCheck: null,
};
const full = (o) => ({
  ...base, cpuText: 'Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz', ramGB: 8, storageGB: 256, storageType: 'ssd',
  tpm: '2.0', biosMode: 'uefi', secureBoot: 'on', systemType: 'x64-64', uses: ['office'], skill: 'pemula',
  windowsLook: 'tidak', ...o,
});
const hashOf = (a) => Buffer.from(JSON.stringify({ v: 1, a })).toString('base64url');

const answers = {
  siap: full({}),
  pindah: full({ cpuText: 'Intel(R) Core(TM) i5-7200U CPU @ 2.50GHz', ramGB: 4, storageGB: 500, storageType: 'hdd' }),
  pastikan: full({ cpuText: 'Intel(R) Celeron(R) N4020 CPU @ 1.10GHz', ramGB: 4, storageGB: 64, storageType: 'emmc' }),
};

const browser = await chromium.launch();

async function ready(page) {
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => (document.querySelector('main h1')?.textContent ?? '').length > 0);
  await page.waitForTimeout(400);
}

async function shoot(page, name, opts = {}) {
  const path = join(OUT, name);
  if (opts.selector) await page.locator(opts.selector).first().screenshot({ path, type: 'jpeg', quality: 85 });
  else await page.screenshot({ path, type: 'jpeg', quality: 85, fullPage: false, clip: opts.clip });
  console.log('ok', name);
}

async function wizardAt(page, step, a) {
  await page.goto(`${BASE}/cek`);
  await page.evaluate(
    ([s, ans]) => sessionStorage.setItem('estafet:v1:answers', JSON.stringify({ step: s, answers: ans })),
    [step, a],
  );
  await page.reload();
  await ready(page);
}

// ── Desktop ────────────────────────────────────────────────────
{
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
    locale: 'id-ID',
  });
  const page = await ctx.newPage();

  await page.goto(`${BASE}/`);
  await ready(page);
  await shoot(page, '01-landing-hero.jpg');
  await shoot(page, '02-landing-masalah.jpg', { selector: 'section[aria-labelledby="masalah-judul"]' });
  await shoot(page, '03-landing-cara-kerja.jpg', { selector: '#cara-kerja' });
  await shoot(page, '04-landing-cia.jpg', { selector: 'section[aria-labelledby="cia-judul"]' });
  await shoot(page, '05-landing-kedaulatan.jpg', { selector: 'section[aria-labelledby="kedaulatan-judul"]' });
  await page.locator('details:has(summary:text("Transkrip"))').evaluate((d) => (d.open = false));
  await shoot(page, '06-video-poster.jpg', { selector: '#video' });

  await page.goto(`${BASE}/cek`);
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await ready(page);
  await page.waitForSelector('text=Thread prosesor');
  await shoot(page, '07-cek-mulai.jpg');

  await wizardAt(page, 1, { ...base, cpuText: 'Intel(R) Celeron(R) N4020 CPU @ 1.10GHz' });
  await shoot(page, '08-cek-prosesor.jpg');

  await wizardAt(page, 4, { ...full({}), tpm: '2.0' });
  await shoot(page, '09-cek-tpm.jpg');

  await wizardAt(page, 8, answers.pindah);
  await page.setViewportSize({ width: 1440, height: 1200 });
  await shoot(page, '10-cek-ringkasan.jpg');
  await page.setViewportSize({ width: 1440, height: 900 });

  await page.goto(`${BASE}/hasil#r=${hashOf(answers.siap)}`);
  await ready(page);
  await page.setViewportSize({ width: 1440, height: 1500 });
  await shoot(page, '11-hasil-siap.jpg');

  await page.goto(`${BASE}/hasil#r=${hashOf(answers.pindah)}`);
  await ready(page);
  await shoot(page, '12-hasil-pindah.jpg', { selector: 'section:has(#jalur)' });

  await page.goto(`${BASE}/hasil#r=${hashOf(answers.pastikan)}`);
  await ready(page);
  await page.setViewportSize({ width: 1440, height: 1100 });
  await shoot(page, '13-hasil-perlu-dipastikan.jpg');

  await page.setViewportSize({ width: 1440, height: 1300 });
  await page.goto(`${BASE}/panduan/linux?distro=mint-xfce`);
  await ready(page);
  await shoot(page, '14-panduan-linux.jpg');

  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.goto(`${BASE}/panduan/esu`);
  await ready(page);
  await shoot(page, '15-panduan-esu.jpg');

  await page.goto(`${BASE}/tentang`);
  await ready(page);
  await shoot(page, '17-tentang.jpg');
  await ctx.close();
}

// ── Seluler ────────────────────────────────────────────────────
{
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
    locale: 'id-ID',
  });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`);
  await ready(page);
  await shoot(page, '18-mobile-landing.jpg');
  await page.goto(`${BASE}/hasil#r=${hashOf(answers.pindah)}`);
  await ready(page);
  await shoot(page, '19-mobile-hasil.jpg');
  await ctx.close();
}

await browser.close();
