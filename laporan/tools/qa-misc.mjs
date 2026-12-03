// QA tambahan: tata letak responsif, reduced motion, pemutar video lazy, dan aksesibilitas dasar.
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';

const BASE = process.env.BASE_URL ?? 'http://localhost:4173';
const results = [];
const record = (name, steps, expected, actual, pass) => {
  results.push({ name, steps, expected, actual, status: pass ? 'Sesuai' : 'Tidak sesuai' });
  console.log(`${pass ? 'OK  ' : 'GAGAL'}  ${name}  →  ${actual}`);
};

const hash = Buffer.from(
  JSON.stringify({
    v: 1,
    a: {
      forThisDevice: 'no', windowsVersion: '10', cpuText: 'Intel(R) Core(TM) i5-7200U CPU @ 2.50GHz', cpuUnknown: false,
      ramGB: 4, storageGB: 500, storageType: 'hdd', tpm: '2.0', biosMode: 'uefi', secureBoot: 'on', systemType: 'x64-64',
      systemTypeAuto: false, uses: ['office'], skill: 'pemula', windowsLook: 'tidak', healthCheck: null,
    },
  }),
).toString('base64url');

const pages = ['/', '/cek', `/hasil#r=${hash}`, '/panduan', '/panduan/windows-11', '/panduan/siapkan-firmware', '/panduan/linux', '/panduan/esu', '/panduan/oper', '/tentang', '/tidak-ada'];
const widths = [360, 768, 1280, 1920];

const browser = await chromium.launch();

// 1. Tidak ada scroll horizontal di 4 lebar layar.
{
  const problems = [];
  for (const w of widths) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    for (const p of pages) {
      await page.goto(BASE + p, { waitUntil: 'networkidle' });
      await page.waitForFunction(() => (document.querySelector('main h1')?.textContent ?? '').length > 0);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (over > 0) problems.push(`${p} @${w}px +${over}px`);
    }
    await ctx.close();
  }
  record(
    'Tata letak responsif',
    `Buka ${pages.length} halaman di lebar ${widths.join(', ')} px`,
    'Tidak ada scroll horizontal',
    problems.length ? problems.join('; ') : `${pages.length * widths.length} kombinasi tanpa scroll horizontal`,
    problems.length === 0,
  );
}

// 2. Reduced motion: reveal langsung tampil, tongkat tidak bertransisi.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const info = await page.evaluate(() => ({
    pending: document.querySelectorAll('.reveal-pending').length,
    batonTransition: document.querySelector('#cara-kerja span.bg-blue')?.style.transition ?? 'tidak ada',
  }));
  record(
    'prefers-reduced-motion',
    'Emulasi reduced motion, buka landing page',
    'Tidak ada elemen yang disembunyikan reveal; tongkat tanpa transisi',
    `elemen tertunda: ${info.pending}, transisi tongkat: ${info.batonTransition}`,
    info.pending === 0 && info.batonTransition === 'none',
  );
  await ctx.close();
}

// 3. Pemutar video: Remotion baru dimuat setelah tombol putar ditekan.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const scripts = [];
  page.on('request', (r) => r.resourceType() === 'script' && scripts.push(new URL(r.url()).pathname));
  const errors = [];
  const warnings = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
    if (m.type() === 'warning') warnings.push(m.text());
  });
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const before = scripts.filter((s) => s.includes('ExplainerPlayer')).length;
  await page.getByRole('button', { name: /Putar video penjelasan/ }).click();
  await page.waitForTimeout(2500);
  const after = scripts.filter((s) => s.includes('ExplainerPlayer')).length;
  const frameAdvanced = await page.evaluate(() => {
    const t = document.querySelector('#video')?.textContent ?? '';
    return t.includes('14.10.2025') || t.includes('Hari itu');
  });
  const licenseWarn = warnings.filter((w) => w.includes('remotion.dev/license')).length;
  record(
    'Video penjelasan dimuat lazy',
    'Buka landing; hitung chunk ExplainerPlayer sebelum dan sesudah menekan putar',
    'Sebelum klik 0 chunk; sesudah klik chunk dimuat dan video tampil, tanpa error/peringatan lisensi',
    `sebelum ${before}, sesudah ${after}, konten video ${frameAdvanced ? 'tampil' : 'tidak tampil'}, error ${errors.length}, peringatan lisensi ${licenseWarn}`,
    before === 0 && after === 1 && frameAdvanced && errors.length === 0 && licenseWarn === 0,
  );
  await ctx.close();
}

// 4. Aksesibilitas dasar di semua halaman.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const problems = [];
  for (const p of pages) {
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => (document.querySelector('main h1')?.textContent ?? '').length > 0);
    const a = await page.evaluate(() => {
      const h1 = document.querySelectorAll('h1').length;
      const lang = document.documentElement.lang;
      const imgsNoAlt = [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length;
      const btnNoName = [...document.querySelectorAll('button, a[href]')].filter(
        (b) => !(b.getAttribute('aria-label') || b.textContent?.trim()),
      ).length;
      const ext = [...document.querySelectorAll('a[target=_blank]')].filter(
        (x) => !(x.getAttribute('rel') ?? '').includes('noopener'),
      ).length;
      const desc = document.querySelector('meta[name=description]')?.getAttribute('content') ?? '';
      const skip = !!document.querySelector('a[href="#konten"]');
      const landmarks = ['header', 'main', 'footer', 'nav'].every((s) => document.querySelector(s));
      return { h1, lang, imgsNoAlt, btnNoName, ext, desc: desc.length, skip, landmarks, title: document.title };
    });
    if (a.h1 !== 1 || a.lang !== 'id' || a.imgsNoAlt || a.btnNoName || a.ext || !a.desc || !a.skip || !a.landmarks || !a.title) {
      problems.push(`${p}: ${JSON.stringify(a)}`);
    }
  }
  record(
    'Aksesibilitas & meta dasar',
    'Periksa tiap halaman: satu h1, lang="id", alt gambar, nama tombol/tautan, rel noopener, meta description, skip link, landmark',
    'Semua halaman memenuhi',
    problems.length ? problems.join(' | ') : `${pages.length} halaman memenuhi`,
    problems.length === 0,
  );

  // Skip link berfungsi dengan keyboard.
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.keyboard.press('Tab');
  const firstFocus = await page.evaluate(() => document.activeElement?.textContent?.trim());
  await page.keyboard.press('Enter');
  const target = await page.evaluate(() => location.hash);
  record('Tautan "Lewati ke konten"', 'Tekan Tab sekali lalu Enter di landing', 'Fokus pertama = "Lewati ke konten", menuju #konten', `${firstFocus} → ${target}`, firstFocus === 'Lewati ke konten' && target === '#konten');
  await ctx.close();
}

await browser.close();
writeFileSync(new URL('./qa-results-misc.json', import.meta.url), JSON.stringify(results, null, 2));
const failed = results.filter((r) => r.status !== 'Sesuai').length;
console.log(`\n${results.length - failed}/${results.length} skenario sesuai.`);
process.exit(failed ? 1 : 0);
