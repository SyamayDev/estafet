// Pengujian skenario halaman panduan, privasi jaringan, dan rute.
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';

const BASE = process.env.BASE_URL ?? 'http://localhost:4173';
const results = [];
const record = (name, steps, expected, actual, pass) => {
  results.push({ name, steps, expected, actual, status: pass ? 'Sesuai' : 'Tidak sesuai' });
  console.log(`${pass ? 'OK  ' : 'GAGAL'}  ${name}  →  ${actual}`);
};

const browser = await chromium.launch();
const context = await browser.newContext({ locale: 'id-ID', viewport: { width: 1440, height: 900 }, acceptDownloads: true });
const page = await context.newPage();

// Catat semua host yang diminta.
const hosts = new Set();
page.on('request', (r) => hosts.add(new URL(r.url()).host));
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

const h1 = async () => ((await page.locator('main h1').first().textContent()) ?? '').replace(/\s+/g, ' ').trim();
const waitH1 = (text) =>
  page.waitForFunction((t) => (document.querySelector('main h1')?.textContent ?? '').includes(t), text);

// Semua rute terbuka.
const routes = [
  ['/', process.env.FULL ? 'Windows 10 berhenti.' : ''],
  ['/cek', 'Kita mulai dari laptop yang mana?'],
  ['/hasil', 'Belum ada jawaban'],
  ['/panduan', 'Lima jalur'],
  ['/panduan/windows-11', 'Naik ke Windows 11'],
  ['/panduan/siapkan-firmware', 'TPM, Secure Boot, dan UEFI.'],
  ['/panduan/linux?distro=mint-xfce', 'Pindah ke Linux'],
  ['/panduan/esu', 'ESU itu jembatan'],
  ['/panduan/oper', 'Oper laptopmu'],
  ['/tentang', 'Satu laptop yang tidak dibuang'],
  ['/jalur-tidak-ada', 'Jalur ini buntu.'],
  ['/panduan/tidak-ada', 'Jalur ini buntu.'],
];
const routeOut = [];
let routesOk = true;
for (const [path, expect] of routes) {
  await page.goto(BASE + path);
  await page.evaluate(() => sessionStorage.clear());
  await page.waitForFunction(() => (document.querySelector('main h1')?.textContent ?? '').length > 0);
  if (expect) await waitH1(expect);
  const t = await h1();
  const title = await page.title();
  const ok = (!expect || t.includes(expect)) && title.length > 0 && (await page.locator('main h1').count()) === 1;
  routesOk &&= ok;
  routeOut.push(`${path} → "${t.slice(0, 40)}"`);
}
record('Semua rute terbuka', 'Buka 12 alamat (termasuk 2 alamat salah)', 'Setiap rute punya satu h1 dan <title>; alamat salah → 404', routeOut.join('; '), routesOk);

// Linux: distro dari query.
await page.goto(`${BASE}/panduan/linux?distro=zorin-lite`);
await waitH1('Pindah ke Linux');
const chosen = await page.locator('text=Distro terpilih').locator('..').locator('p.h3-title').textContent();
record('Panduan Linux mengikuti ?distro=', 'Buka /panduan/linux?distro=zorin-lite', 'Distro terpilih: Zorin OS (Lite)', chosen?.trim() ?? '', chosen?.trim() === 'Zorin OS (Lite)');

// Centang tersimpan di localStorage dan bertahan setelah muat ulang.
await page.goto(`${BASE}/panduan/windows-11`);
await waitH1('Naik ke Windows 11');
await page.evaluate(() => localStorage.clear());
await page.reload();
await waitH1('Naik ke Windows 11');
await page.getByLabel('Jalankan Windows Update sampai tidak ada update tersisa.').check();
await page.locator('#backup').getByLabel('Sudah kulakukan').check();
await page.reload();
await waitH1('Naik ke Windows 11');
const c1 = await page.getByLabel('Jalankan Windows Update sampai tidak ada update tersisa.').isChecked();
const c2 = await page.locator('#backup').getByLabel('Sudah kulakukan').isChecked();
const stored = await page.evaluate(() => localStorage.getItem('estafet:v1:guide:windows-11'));
record(
  'Centang panduan tersimpan',
  'Centang 2 butir di panduan Windows 11, lalu muat ulang',
  'Kedua centang tetap ada; kunci estafet:v1:guide:windows-11',
  `${c1 && c2 ? '2 centang bertahan' : 'centang hilang'} · ${stored}`,
  c1 && c2 && !!stored,
);
await page.getByRole('button', { name: 'Reset centang' }).click();
const afterReset = await page.getByLabel('Jalankan Windows Update sampai tidak ada update tersisa.').isChecked();
const storedAfter = await page.evaluate(() => localStorage.getItem('estafet:v1:guide:windows-11'));
record('Reset centang', 'Tekan "Reset centang"', 'Semua centang hilang, kunci dihapus', `tercentang: ${afterReset}, kunci: ${storedAfter}`, !afterReset && storedAfter === null);

// Slot video kosong tidak dirender di production.
const slotText = await page.locator('text=belum diisi').count();
const iframes = await page.locator('iframe').count();
record(
  'Slot video kosong di production',
  'Buka panduan dengan slot video kosong (build production)',
  'Tidak ada kotak placeholder dan tidak ada iframe; langkah tetap utuh',
  `placeholder: ${slotText}, iframe: ${iframes}, langkah: ${await page.locator('main ol > li').count()}`,
  slotText === 0 && iframes === 0,
);

// ESU: hitung mundur & .ics.
await page.goto(`${BASE}/panduan/esu`);
await waitH1('ESU itu jembatan');
const days = (await page.locator('p.tabular').first().textContent())?.trim();
const [download] = await Promise.all([
  page.waitForEvent('download'),
  page.getByRole('button', { name: 'Unduh pengingat kalender (.ics)' }).click(),
]);
const icsPath = await download.path();
const ics = readFileSync(icsPath, 'utf8');
const expectDays = Math.round(
  (Date.UTC(2027, 9, 12) - Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate())) / 86400000,
);
record(
  'Hitung mundur ESU',
  'Buka /panduan/esu',
  `${expectDays} hari (dari tanggal perangkat hari ini)`,
  `${days} hari`,
  Number(days) === expectDays,
);
record(
  'Unduh pengingat kalender (.ics)',
  'Tekan "Unduh pengingat kalender (.ics)"',
  'File .ics dengan DTSTART;VALUE=DATE:20270912 dan baris \\r\\n',
  `${download.suggestedFilename()} · DTSTART ${ics.includes('DTSTART;VALUE=DATE:20270912') ? 'ada' : 'tidak ada'} · CRLF ${ics.includes('\r\n') ? 'ya' : 'tidak'}`,
  ics.includes('DTSTART;VALUE=DATE:20270912') && ics.includes('\r\n'),
);

// Firmware → cek ulang mempertahankan jawaban lain.
await page.goto(`${BASE}/cek`);
await page.evaluate(() => {
  sessionStorage.setItem(
    'estafet:v1:answers',
    JSON.stringify({
      step: 8,
      answers: {
        forThisDevice: 'no', windowsVersion: '10', cpuText: 'i5-8250U', cpuUnknown: false, ramGB: 8, storageGB: 256,
        storageType: 'ssd', tpm: 'not-found', biosMode: 'uefi', secureBoot: 'on', systemType: 'x64-64',
        systemTypeAuto: false, uses: [], skill: 'pemula', windowsLook: 'tidak', healthCheck: null,
      },
    }),
  );
});
await page.goto(`${BASE}/panduan/siapkan-firmware`);
await waitH1('TPM, Secure Boot');
await page.getByRole('link', { name: 'Cek ulang di Estafet' }).click();
await page.waitForURL('**/cek');
await waitH1('Apakah ada');
const st = await page.evaluate(() => JSON.parse(sessionStorage.getItem('estafet:v1:answers')));
record(
  'Cek ulang dari panduan firmware',
  'Tekan "Cek ulang di Estafet" dengan jawaban tersimpan',
  'Wizard di langkah TPM; prosesor & RAM tetap, TPM/firmware dikosongkan',
  `${await h1()} · cpu ${st.answers.cpuText}, RAM ${st.answers.ramGB}, tpm ${st.answers.tpm}`,
  (await h1()).includes('TPM') && st.answers.cpuText === 'i5-8250U' && st.answers.ramGB === 8 && st.answers.tpm === null,
);

// Term bisa dibuka dengan keyboard dan ditutup dengan Esc.
const term = page.locator('main h1 .term-btn').first();
await term.focus();
await page.keyboard.press('Enter');
const openShown = await page.locator('main h1 .term-pop').first().isVisible();
await page.keyboard.press('Escape');
const closed = !(await page.locator('main h1 .term-pop').first().isVisible());
const focusBack = await page.evaluate(() => document.activeElement?.classList.contains('term-btn'));
record('Istilah <Term> dengan keyboard', 'Fokus ke istilah "TPM", Enter, lalu Esc', 'Popover terbuka, tertutup dengan Esc, fokus kembali', `terbuka ${openShown}, tertutup ${closed}, fokus kembali ${focusBack}`, openShown && closed && focusBack);

// Privasi: host yang diminta selama semua halaman di atas.
const external = [...hosts].filter((h) => !h.startsWith('localhost'));
record(
  'Tidak ada request ke pihak ketiga',
  'Catat semua host yang diminta selama pengujian panduan & rute',
  'Hanya localhost (tanpa Google Fonts, YouTube, analytics)',
  external.length ? external.join(', ') : 'hanya localhost',
  external.length === 0,
);
record('Tidak ada error di console', 'Kumpulkan error selama pengujian', '0 error', errors.length ? errors.join(' | ') : '0 error', errors.length === 0);

await browser.close();
writeFileSync(new URL('./qa-results-guides.json', import.meta.url), JSON.stringify(results, null, 2));
const failed = results.filter((r) => r.status !== 'Sesuai').length;
console.log(`\n${results.length - failed}/${results.length} skenario sesuai.`);
process.exit(failed ? 1 : 0);
