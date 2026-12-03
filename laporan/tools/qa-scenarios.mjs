// Pengujian skenario (black-box) Estafet lewat Playwright.
// Wizard diisi HANYA dengan keyboard (Tab, panah, Spasi, Enter, ketik teks).
// Pakai: jalankan `npm run preview -- --port 4173` di root repo, lalu `node qa-scenarios.mjs`.
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';

const BASE = process.env.BASE_URL ?? 'http://localhost:4173';
const results = [];
const log = (...a) => console.log(...a);

async function active(page) {
  return page.evaluate(() => {
    const el = document.activeElement;
    if (!el) return null;
    const group = el.closest('[role=radiogroup],[role=group]');
    const labelId = group?.getAttribute('aria-labelledby');
    return {
      tag: el.tagName,
      role: el.getAttribute('role'),
      type: el.getAttribute('type'),
      text: (el.textContent ?? '').trim(),
      group: labelId ? (document.getElementById(labelId)?.textContent ?? '').trim() : null,
    };
  });
}

/** Tekan Tab sampai fokus memenuhi syarat. */
async function tabUntil(page, pred, max = 40) {
  for (let i = 0; i < max; i++) {
    await page.keyboard.press('Tab');
    const a = await active(page);
    if (a && pred(a)) return a;
  }
  throw new Error('Fokus tidak pernah mencapai elemen yang dicari');
}

/** Pilih opsi di radio group dengan panah (pola WAI-ARIA), atau Spasi kalau sudah di sana. */
async function chooseRadio(page, groupText, optionText) {
  await tabUntil(page, (a) => a.role === 'radio' && a.group?.includes(groupText));
  for (let i = 0; i < 20; i++) {
    const a = await active(page);
    if (a.text.startsWith(optionText)) {
      await page.keyboard.press('Space');
      return;
    }
    await page.keyboard.press('ArrowRight');
  }
  throw new Error(`Opsi "${optionText}" tidak ditemukan di "${groupText}"`);
}

async function toggleCheckbox(page, groupText, optionText) {
  await tabUntil(page, (a) => a.role === 'checkbox' && a.group?.includes(groupText) && a.text.startsWith(optionText));
  await page.keyboard.press('Space');
}

async function heading(page) {
  return (await page.locator('main h1').first().textContent())?.trim() ?? '';
}

/** Mengisi wizard sampai ringkasan dan membuka hasil, hanya dengan keyboard. */
async function runWizard(page, s) {
  await page.goto(`${BASE}/cek`);
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await page.waitForSelector('text=Yang terbaca dari browser-mu');

  // Langkah 1: laptop lain → pertanyaan versi Windows muncul.
  await chooseRadio(page, 'Apakah ini laptop yang mau dicek?', 'Bukan, aku mengisi');
  await chooseRadio(page, 'Windows apa yang terpasang', s.windows);
  await page.keyboard.press('Enter');

  // Langkah 2: prosesor (ketik lalu Enter).
  await page.waitForFunction(() => document.querySelector('main h1')?.textContent?.includes('Prosesornya apa?'));
  await tabUntil(page, (a) => a.tag === 'INPUT');
  await page.keyboard.type(s.cpu);
  const readout = (await page.locator('[aria-live=polite].font-mono').first().textContent())?.trim();
  await page.keyboard.press('Enter');

  // Langkah 3: RAM.
  await page.waitForFunction(() => document.querySelector('main h1')?.textContent?.includes('RAM'));
  await chooseRadio(page, 'Kapasitas RAM', s.ram);
  await page.keyboard.press('Enter');

  // Langkah 4: penyimpanan.
  await page.waitForFunction(() => document.querySelector('main h1')?.textContent?.includes('penyimpanannya'));
  await chooseRadio(page, 'Kapasitas', s.disk);
  await chooseRadio(page, 'Jenis', s.diskType);
  await page.keyboard.press('Enter');

  // Langkah 5: TPM.
  await page.waitForFunction(() => document.querySelector('main h1')?.textContent?.includes('TPM'));
  await chooseRadio(page, 'Specification Version', s.tpm);
  await page.keyboard.press('Enter');

  // Langkah 6: firmware.
  await page.waitForFunction(() => document.querySelector('main h1')?.textContent?.includes('Mode firmware'));
  await chooseRadio(page, 'BIOS Mode', s.bios);
  await chooseRadio(page, 'Secure Boot State', s.secureBoot);
  await page.keyboard.press('Enter');

  // Langkah 7: tipe sistem.
  await page.waitForFunction(() => document.querySelector('main h1')?.textContent?.includes('Tipe sistem'));
  await chooseRadio(page, 'System type', s.systemType);
  await page.keyboard.press('Enter');

  // Langkah 8: kebutuhan.
  await page.waitForFunction(() => document.querySelector('main h1')?.textContent?.includes('dipakai untuk apa'));
  for (const u of s.uses ?? []) await toggleCheckbox(page, 'Pilih semua', u);
  await chooseRadio(page, 'Seberapa nyaman', s.skill ?? 'Pemula');
  await page.keyboard.press('Enter');

  // Ringkasan → Lihat hasil (Tab + Enter).
  await page.waitForFunction(() => document.querySelector('main h1')?.textContent?.includes('Cek ulang jawabanmu'));
  await tabUntil(page, (a) => a.tag === 'BUTTON' && a.text === 'Lihat hasil');
  await page.keyboard.press('Enter');
  await page.waitForURL('**/hasil');
  // Navigasi memakai transisi: tunggu sampai judul hasil benar-benar menggantikan ringkasan.
  await page.waitForFunction(() => {
    const t = document.querySelector('main h1')?.textContent ?? '';
    return t.length > 0 && !t.includes('Cek ulang jawabanmu');
  });
  return { readout };
}

const scenarios = [
  {
    name: 'Laptop memenuhi syarat',
    verdict: 'SIAP NAIK',
    windows: 'Windows 10',
    cpu: 'Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz',
    ram: '8 GB',
    disk: '256 GB',
    diskType: 'SSD',
    tpm: '2.0',
    bios: 'UEFI',
    secureBoot: 'On',
    systemType: '64-bit operating system',
    expectTop: 'Naik ke Windows 11',
  },
  {
    name: 'TPM belum aktif',
    verdict: 'HAMPIR SIAP',
    windows: 'Windows 10',
    cpu: 'Intel Core i5-8250U',
    ram: '8 GB',
    disk: '256 GB',
    diskType: 'SSD',
    tpm: 'Muncul tulisan',
    bios: 'UEFI',
    secureBoot: 'On',
    systemType: '64-bit operating system',
    expectSentence: 'Ada 1 pengaturan yang perlu diubah dulu.',
    expectTop: 'Siapkan firmware',
  },
  {
    name: 'Prosesor Celeron perlu dipastikan',
    verdict: 'PERLU DIPASTIKAN',
    windows: 'Windows 10',
    cpu: 'Intel(R) Celeron(R) N4020 CPU @ 1.10GHz',
    ram: '4 GB',
    disk: '64 GB',
    diskType: 'eMMC',
    tpm: '2.0',
    bios: 'UEFI',
    secureBoot: 'On',
    systemType: '64-bit operating system',
    expectReadout: 'Terbaca: Intel Celeron N4020 — perlu dipastikan',
    healthCheck: true,
  },
  {
    name: 'Laptop 2017 tidak memenuhi syarat',
    verdict: 'PINDAH JALUR',
    windows: 'Windows 10',
    cpu: 'Intel(R) Core(TM) i5-7200U CPU @ 2.50GHz',
    ram: '4 GB',
    disk: '500 GB',
    diskType: 'HDD',
    tpm: '2.0',
    bios: 'UEFI',
    secureBoot: 'On',
    systemType: '64-bit operating system',
    expectTop: 'Pindah ke Linux',
    expectDistro: 'Linux Mint (Xfce)',
    share: true,
  },
  {
    name: 'Sudah memakai Windows 11',
    verdict: 'SUDAH WINDOWS 11',
    windows: 'Windows 11',
    cpu: 'Intel Core i5-1135G7',
    ram: '8 GB',
    disk: '256 GB',
    diskType: 'SSD',
    tpm: '2.0',
    bios: 'UEFI',
    secureBoot: 'On',
    systemType: '64-bit operating system',
    expectTop: 'Amankan Windows 11-mu',
  },
];

const browser = await chromium.launch();
const context = await browser.newContext({ locale: 'id-ID', viewport: { width: 1440, height: 900 } });
await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
const page = await context.newPage();
const consoleErrors = [];
page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
page.on('pageerror', (e) => consoleErrors.push(String(e)));

function record(name, steps, expected, actual, pass) {
  results.push({ name, steps, expected, actual, status: pass ? 'Sesuai' : 'Tidak sesuai' });
  log(`${pass ? 'OK  ' : 'GAGAL'}  ${name}  →  ${actual}`);
}

for (const s of scenarios) {
  try {
    const { readout } = await runWizard(page, s);
    const h1 = await heading(page);
    let pass = h1.includes(s.verdict);
    let actual = h1.replace(/\s+/g, ' ');
    if (s.expectSentence) pass &&= h1.includes(s.expectSentence);
    if (s.expectReadout) {
      pass &&= readout === s.expectReadout;
      actual += ` · readout "${readout}"`;
    }
    const firstPath = (await page.locator('#jalur ~ ol > li h3').first().textContent())?.trim();
    if (s.expectTop) {
      pass &&= firstPath?.startsWith(s.expectTop) ?? false;
      actual += ` · jalur 1: ${firstPath}`;
    }
    if (s.expectDistro) {
      const d = (await page.locator('#jalur ~ ol li ul li span.font-medium').first().textContent())?.trim();
      pass &&= d === s.expectDistro;
      actual += ` · distro 1: ${d}`;
    }
    record(`Wizard (keyboard): ${s.name}`, 'Isi 8 langkah dengan keyboard, lalu Lihat hasil', s.verdict, actual, pass);

    if (s.healthCheck) {
      const visible = await page.getByText('Satu langkah lagi: jalankan pemeriksa resmi Microsoft.').isVisible();
      await page.getByRole('button', { name: 'Hasilnya: bisa naik' }).click();
      const after = await heading(page);
      record(
        'PC Health Check: hasil "bisa naik"',
        'Pada hasil PERLU DIPASTIKAN, tekan "Hasilnya: bisa naik"',
        'Blok tampil; putusan dihitung ulang menjadi SIAP NAIK',
        `blok tampil: ${visible} · ${after.replace(/\s+/g, ' ')}`,
        visible && after.includes('SIAP NAIK'),
      );
      await page.getByRole('button', { name: 'Hasilnya: tidak bisa' }).click();
      const after2 = await heading(page);
      record(
        'PC Health Check: hasil "tidak bisa"',
        'Tekan "Hasilnya: tidak bisa"',
        'PINDAH JALUR',
        after2.replace(/\s+/g, ' '),
        after2.includes('PINDAH JALUR'),
      );
    }

    if (s.share) {
      await page.getByRole('button', { name: 'Salin tautan hasil' }).click();
      const url = await page.evaluate(() => navigator.clipboard.readText());
      const p2 = await context.newPage();
      await p2.goto(`${BASE}/`);
      await p2.evaluate(() => sessionStorage.clear());
      await p2.goto(url);
      await p2.waitForSelector('main h1');
      const h = await heading(p2);
      record(
        'Salin tautan hasil lalu buka di tab baru',
        'Tekan "Salin tautan hasil", buka tautan di tab tanpa sessionStorage',
        'Putusan sama (PINDAH JALUR); data ada di hash #r=',
        `${url.includes('/hasil#r=') ? 'hash #r= ada' : 'hash tidak ada'} · ${h.replace(/\s+/g, ' ')}`,
        url.includes('/hasil#r=') && h.includes('PINDAH JALUR'),
      );
      await p2.close();

      // Cetak: nav, footer, grain disembunyikan; latar putih.
      await page.emulateMedia({ media: 'print' });
      const printInfo = await page.evaluate(() => ({
        nav: getComputedStyle(document.querySelector('header')).display,
        footer: getComputedStyle(document.querySelector('footer')).display,
        grain: getComputedStyle(document.querySelector('[data-grain]')).display,
        bg: getComputedStyle(document.body).backgroundColor,
      }));
      await page.emulateMedia({ media: 'screen' });
      record(
        'Stylesheet cetak (Simpan sebagai PDF)',
        'Emulasi media print pada halaman hasil',
        'Nav, footer, grain tersembunyi; latar putih',
        `nav ${printInfo.nav}, footer ${printInfo.footer}, grain ${printInfo.grain}, latar ${printInfo.bg}`,
        printInfo.nav === 'none' && printInfo.footer === 'none' && printInfo.grain === 'none' && printInfo.bg === 'rgb(255, 255, 255)',
      );
    }
  } catch (err) {
    record(`Wizard (keyboard): ${s.name}`, '-', s.verdict, `ERROR: ${err.message}`, false);
  }
}

// Tautan hash rusak.
await page.goto(`${BASE}/hasil#r=bukan-data-valid`);
await page.waitForSelector('main h1');
const broken = await heading(page);
record(
  'Tautan hasil rusak',
  'Buka /hasil#r=bukan-data-valid',
  'Pesan "Tautan hasil ini rusak atau sudah kedaluwarsa." dan tombol ke /cek',
  broken,
  broken.includes('Tautan hasil ini rusak atau sudah kedaluwarsa.') && (await page.getByRole('link', { name: 'Mulai cek' }).count()) === 1,
);

// State tersimpan di sessionStorage: muat ulang di tengah wizard.
await page.goto(`${BASE}/cek`);
await page.evaluate(() => sessionStorage.clear());
await page.reload();
await page.waitForSelector('text=Yang terbaca dari browser-mu');
await chooseRadio(page, 'Apakah ini laptop yang mau dicek?', 'Bukan, aku mengisi');
await chooseRadio(page, 'Windows apa yang terpasang', 'Windows 10');
await page.keyboard.press('Enter');
await page.waitForFunction(() => document.querySelector('main h1')?.textContent?.includes('Prosesornya apa?'));
await tabUntil(page, (a) => a.tag === 'INPUT');
await page.keyboard.type('i5 7200u');
await page.reload();
await page.waitForSelector('main h1');
const resumedTitle = await heading(page);
const resumedValue = await page.locator('main input[type=text]').inputValue();
const keys = await page.evaluate(() => Object.keys(sessionStorage));
record(
  'Jawaban tersimpan saat halaman dimuat ulang',
  'Isi langkah 1–2 lalu muat ulang halaman',
  'Kembali ke langkah prosesor dengan teks yang sama; kunci estafet:v1:answers di sessionStorage',
  `${resumedTitle} · "${resumedValue}" · ${keys.join(',')}`,
  resumedTitle.includes('Prosesornya apa?') && resumedValue === 'i5 7200u' && keys.includes('estafet:v1:answers'),
);

// Langkah tanpa jawaban tidak lanjut, tapi memberi pesan.
await page.goto(`${BASE}/cek`);
await page.evaluate(() => sessionStorage.clear());
await page.reload();
await page.waitForSelector('text=Yang terbaca dari browser-mu');
await page.getByRole('button', { name: 'Lanjut' }).click();
const msg = (await page.locator('main p.text-amber').textContent())?.trim();
record(
  'Lanjut tanpa memilih jawaban',
  'Tekan Lanjut di langkah 1 tanpa memilih',
  'Tetap di langkah 1 dengan pesan untuk memilih atau "Tidak tahu"',
  msg ?? '',
  (msg ?? '').includes('Tidak tahu') && (await heading(page)).includes('Kita mulai'),
);

// Cookie: tidak ada.
const cookies = await context.cookies();
record('Tidak ada cookie', 'Periksa cookie setelah semua skenario', '0 cookie', `${cookies.length} cookie`, cookies.length === 0);

record(
  'Tidak ada error di console',
  'Kumpulkan error console selama semua skenario',
  '0 error',
  consoleErrors.length ? consoleErrors.join(' | ') : '0 error',
  consoleErrors.length === 0,
);

await browser.close();
writeFileSync(new URL('./qa-results.json', import.meta.url), JSON.stringify(results, null, 2));
const failed = results.filter((r) => r.status !== 'Sesuai').length;
log(`\n${results.length - failed}/${results.length} skenario sesuai.`);
process.exit(failed ? 1 : 0);
