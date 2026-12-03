# ESTAFET — Prompt Lengkap untuk Claude Code

> **Cara pakai (untuk manusia):** buat folder kosong `estafet`, simpan file ini di dalamnya sebagai `ESTAFET_PROMPT.md`. Kalau ada, simpan juga screenshot referensi palet warna sebagai `reference-palette.jpg` di folder yang sama. Buka Claude Code di folder itu, lalu ketik:
>
> `Baca ESTAFET_PROMPT.md sampai habis, lalu kerjakan fase demi fase sesuai Bagian 19. Jangan lompat fase.`

---

## 0. Peranmu dan aturan yang tidak boleh dilanggar

Kamu adalah senior frontend engineer sekaligus motion designer. Tugasmu: membangun **Estafet**, web statis (tanpa backend, tanpa login) untuk memeriksa apakah laptop Windows 10 layak naik ke Windows 11. Kalau tidak layak, Estafet menyarankan sistem pengganti dan memandu migrasinya. Di landing page ada video penjelasan berupa motion graphic yang dibuat dengan Remotion.

Aturan wajib:

1. **Kerjakan per fase** (Bagian 19). Di akhir setiap fase, jalankan `npm run typecheck`, `npm run test`, dan `npm run build`. Ketiganya harus lulus tanpa error sebelum kamu lanjut. Laporkan hasilnya dalam 3–5 baris.
2. **Jangan mengarang fakta.** Angka, tanggal, syarat sistem, dan URL resmi yang boleh dipakai sudah tercantum di dokumen ini (dicek 3 Desember 2026). Kalau butuh fakta lain, tulis `// TODO(verifikasi): ...` lalu tanya. Jangan menebak.
3. **Jangan mengarang** ID video YouTube, nama anggota tim, testimoni, jumlah pengguna, logo mitra, kutipan tokoh, atau "trusted by". Slot yang belum diisi harus tetap kosong dan ditangani dengan rapi (lihat Bagian 14).
4. **Tanpa** tracker, analytics, cookie, backend, database, atau login.
5. **Semua teks UI berbahasa Indonesia** yang mudah dipahami orang awam. Pengecualian: slogan bahasa Inggris dan label yang memang tampil berbahasa Inggris di layar Windows (misalnya `Processor`, `BIOS Mode`). Label seperti itu ditulis apa adanya, lalu diberi terjemahan dalam kurung.
6. **Ikuti design system di Bagian 5 dengan ketat.** Kalau harus memilih antara "keren" dan "jelas", pilih jelas.
7. **Jangan memakai logo** Windows, Microsoft, Ubuntu, Linux Mint, Zorin, atau merek lain sebagai gambar. Tulis namanya sebagai teks.
8. **Jangan menyarankan cara mengakali syarat Windows 11** (registry bypass, Rufus bypass, dan sejenisnya) di mana pun.
9. Kode harus TypeScript `strict`, tanpa `any` kecuali benar-benar terpaksa dan diberi komentar alasannya.

---

## 1. Produk dalam satu paragraf

**Estafet** membantu pemilik laptop Windows 10 mengambil keputusan dalam sekitar 3 menit: (1) **Cek**, yaitu browser mendeteksi yang bisa dideteksi lalu pengguna mengisi sisanya dengan panduan bergambar; (2) **Putuskan**, yaitu mesin aturan mencocokkan spesifikasi dengan syarat resmi Windows 11 dan syarat minimum distro Linux; (3) **Pindah**, yaitu panduan langkah demi langkah (upgrade ke Windows 11, pindah ke Linux, ESU sebagai jembatan sementara, atau oper/daur ulang laptop dengan aman) lengkap dengan video tutorial YouTube yang di-embed. Setiap jalur menyertakan daftar periksa keamanan yang dipetakan ke CIA Triad. Data pengguna tidak pernah meninggalkan perangkat.

- **Nama:** Estafet (wordmark ditulis `ESTAFET`)
- **Slogan utama (EN):** *Pass the baton, keep it on.*
- **Baris penutup (EN):** *Another lap, not the scrap.*
- **Metafora:** lari estafet. Laptop adalah pelari yang belum selesai; Estafet mengoper tongkatnya ke jalur berikutnya, bukan ke tempat sampah.

---

## 2. Konteks akademik (setiap fitur harus bisa dipetakan ke sini)

Ini proyek kuliah yang menggabungkan:

- **Modul 12, CIA Triad:** Confidentiality (kerahasiaan), Integrity (integritas), Availability (ketersediaan).
- **Modul 13 poin 3, ketahanan informasi, privasi, dan keamanan sebagai tanggung jawab sosial:** Privacy by Design, Defense in Depth.
- **Modul 13 poin 4, keberlanjutan ekologis dan kedaulatan digital:** e-waste dari siklus pembaruan perangkat keras, ketergantungan pada vendor (vendor lock-in), green computing (solusi tepat guna), dan keterbukaan standar.
- **Studi kasus:** Microsoft menghentikan dukungan gratis Windows 10 pada **14 Oktober 2025**. Banyak laptop yang masih berfungsi tidak memenuhi syarat Windows 11.

| Fitur Estafet | Materi yang dipraktikkan |
|---|---|
| Semua pemrosesan di browser, tanpa server, tanpa cookie | Modul 13.3 Privacy by Design · CIA: C |
| Mesin aturan deterministik (tanpa AI/ML) | Modul 13.4 solusi tepat guna / green computing |
| Jalur Linux & perpanjangan umur laptop | Modul 13.4 e-waste & kedaulatan digital |
| Langkah verifikasi checksum ISO | CIA: I |
| Backup selalu jadi langkah pertama | CIA: A |
| Enkripsi disk, 2FA, Secure Boot, TPM | CIA: C · Defense in Depth |
| Embed YouTube mode privasi + baru dimuat setelah diklik | Modul 13.3 Privacy by Design |
| Hasil dibagikan lewat hash URL (tidak pernah dikirim ke server) | Modul 13.3 · CIA: C |
| Video motion graphic CIA Triad di landing page | Modul 12 |

---

## 3. Stack teknis

- **Vite + React 19 + TypeScript** (template `react-ts`)
- **Tailwind CSS v4** via plugin `@tailwindcss/vite`. Token ditulis di CSS dengan `@theme` (lihat 5.1). Tidak ada `tailwind.config.js`.
- **React Router**: paket `react-router` (v7), mode library dengan `BrowserRouter`
- **Remotion v4**: `remotion` dan `@remotion/player` (dependencies), `@remotion/cli` (devDependencies). **Ketiganya harus versi yang persis sama.** Setelah instalasi, jalankan `npx remotion versions` dan pastikan tidak ada peringatan versi yang tidak cocok.
- **Font self-hosted** via Fontsource (tanpa Google Fonts CDN, demi privasi): `@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-mono`, `@fontsource/instrument-serif`
- **zod** untuk validasi data hasil decode dari URL
- **Vitest** untuk unit test
- Ikon: **tanpa library ikon**. Buat sekitar 10 ikon SVG sendiri di `src/components/ui/Icon.tsx`: arrow-right, arrow-up-right (tautan eksternal), check, cross, minus, question, play, copy, printer, chevron-down. Stroke 1.5px, `currentColor`, viewBox 24×24.
- Target deploy: **Vercel** (SPA, perlu `vercel.json` dengan rewrite).

Script `package.json` (tambahkan ke script bawaan template):

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "typecheck": "tsc -b",
    "test": "vitest run",
    "video:studio": "remotion studio src/video/index.ts",
    "video:render": "remotion render src/video/index.ts EstafetExplainer public/video/estafet-explainer.mp4 --codec=h264",
    "video:og": "remotion still src/video/index.ts OgImage public/og.png",
    "check:videos": "node scripts/check-videos.mjs"
  }
}
```

Catatan lisensi: Remotion gratis untuk perorangan dan tim berisi maksimal 3 orang. Tulis kalimat ini di README bagian "Lisensi", tanpa interpretasi tambahan.

---

## 4. Struktur folder

```
estafet/
├─ public/
│  ├─ favicon.svg                 # glyph tongkat estafet (bar biru miring)
│  ├─ og.png                      # hasil `npm run video:og`
│  ├─ images/                     # OPSIONAL: foto e-waste (lihat 5.4)
│  └─ video/                      # OPSIONAL: hasil render MP4
├─ scripts/
│  └─ check-videos.mjs            # daftar slot YouTube yang masih kosong
├─ src/
│  ├─ main.tsx
│  ├─ App.tsx                     # router
│  ├─ styles/
│  │  ├─ index.css                # @import tailwind + @theme + base + print
│  │  └─ fonts.ts                 # import CSS fontsource
│  ├─ components/
│  │  ├─ layout/                  # AnnouncementBar, Nav, Footer, SkipLink, PageShell
│  │  ├─ ui/                      # Button, ChoiceGroup, Term, StatusTag, InventoryTag,
│  │  │                           # LaneDivider, MockWindow, Grain, Icon, Reveal, ExternalLink
│  │  ├─ video/                   # ExplainerSection, LazyExplainerPlayer, Transcript
│  │  └─ youtube/                 # YouTubeEmbed
│  ├─ pages/                      # Home, Check, Result, Guide, About, NotFound
│  ├─ features/
│  │  ├─ check/                   # WizardShell, steps/*, wizardStore
│  │  ├─ result/                  # VerdictHeader, SpecSheet, PathList, ShareBar
│  │  └─ guides/                  # content/*.ts, GuideView, GuideStep, Checklist
│  ├─ lib/
│  │  ├─ detect.ts                # deteksi otomatis (Bagian 10)
│  │  ├─ cpu.ts                   # parser CPU (Bagian 11.2)
│  │  ├─ verdict.ts               # mesin keputusan (Bagian 11.3–11.4)
│  │  ├─ recommend.ts             # rekomendasi distro & urutan jalur (11.5–11.6)
│  │  ├─ share.ts                 # encode/decode hasil ke hash URL
│  │  ├─ youtube.ts               # parse URL/ID YouTube
│  │  ├─ ics.ts                   # file pengingat kalender ESU
│  │  ├─ countdown.ts             # hitung mundur ke 12 Okt 2027
│  │  └─ storage.ts               # wrapper session/localStorage dengan try/catch
│  ├─ data/
│  │  ├─ site.ts                  # nama tim, mata kuliah, URL situs (placeholder)
│  │  ├─ links.ts                 # SEMUA URL eksternal resmi
│  │  ├─ sources.ts               # sumber angka di landing page
│  │  ├─ distros.ts               # syarat minimum distro
│  │  └─ videos.json              # slot video YouTube
│  └─ video/                      # proyek Remotion
│     ├─ index.ts                 # registerRoot
│     ├─ Root.tsx                 # <Composition> + <Still>
│     ├─ Explainer.tsx
│     ├─ OgImage.tsx
│     ├─ theme.ts
│     ├─ timing.ts                # konstanta frame per adegan
│     ├─ parts/                   # MaskText, Counter, Strike, LaptopLine, SpecRows,
│     │                           # Stamp, Checklist, Baton, Grain, Lanes
│     └─ scenes/                  # S1Date … S8Cta
├─ vercel.json
└─ README.md
```

---

## 5. Design system: "industrial-editorial", anti AI-slop

**Arah visual:** gabungan *lembar spesifikasi teknis*, *label inventaris pusat daur ulang elektronik*, dan *zine cetak di kertas daur ulang*. Gelap, tenang, presisi. Referensi rasa: hero gelap dengan foto infrastruktur hitam-putih, aksen biru listrik yang hemat, judul sans dengan satu kata serif italic, label mono kecil, baris statistik dengan garis tipis, dan kartu data kecil. Tema e-waste muncul lewat motif **label inventaris** (tag dengan lubang tali, teks mono: `LOT 0142 · LAPTOP · STATUS: DIOPER`) dan **garis lintasan lari** (lane) sebagai pembatas section.

### 5.1 Palet (diambil dari referensi: Charcoal, Sand, Electric Blue)

Tulis di `src/styles/index.css`:

```css
@import "tailwindcss";

@theme {
  /* Inti — dari referensi */
  --color-charcoal: #1E1E1C;
  --color-sand: #D8CBB3;
  --color-blue: #2F6BFF;          /* Electric Blue */

  /* Turunan charcoal (permukaan gelap) */
  --color-charcoal-950: #141413;
  --color-charcoal-800: #262624;
  --color-charcoal-700: #302F2C;
  --color-line-dark: #3A3935;     /* hairline di atas gelap */

  /* Turunan sand (permukaan "kertas") */
  --color-sand-50: #F1EBDF;
  --color-sand-200: #E6DCC9;
  --color-sand-400: #C2B496;
  --color-line-light: #B9AC92;    /* hairline di atas sand */

  /* Teks sekunder — kontras sudah dihitung ≥ 4.5:1 */
  --color-muted-on-dark: #A39882; /* di atas charcoal: ±5.9:1 */
  --color-muted-on-sand: #4F493E; /* di atas sand: ±5.6:1 */

  /* Varian biru untuk TEKS */
  --color-blue-600: #1F55E0;      /* hover tombol biru */
  --color-blue-300: #6E97FF;      /* tautan/teks biru di atas charcoal: ±6.0:1 */
  --color-blue-700: #1A44B8;      /* tautan/teks biru di atas sand: ±5.1:1 */

  /* Status — HANYA dipakai di atas permukaan gelap */
  --color-amber: #E3A33B;         /* "perlu diubah / perlu dipastikan": ±7.6:1 di charcoal */
  --color-rust: #E2704F;          /* "tidak lulus": ±5.3:1 di charcoal */

  --font-sans: "IBM Plex Sans", system-ui, sans-serif;
  --font-serif: "Instrument Serif", Georgia, serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
}
```

Aturan pemakaian warna (wajib):

- **Charcoal** untuk section "industri/malam". **Sand** untuk section "kertas". Keduanya bergantian di landing page. Teks di atas sand selalu charcoal.
- **Electric Blue maksimal ±10% luas layar:** tombol utama, state aktif, sorotan data, tongkat estafet. Hanya **satu** blok latar biru per halaman, yaitu band CTA terakhir.
- Teks di atas `#2F6BFF` **selalu putih `#FFFFFF`**, minimal 15px dan semibold (kontrasnya pas 4.5:1). Jangan pernah menaruh sand atau charcoal di atas biru sebagai teks.
- **Jangan memakai `#2F6BFF` sebagai warna teks kecil** di atas charcoal (kontrasnya hanya ±3.7:1). Pakai `blue-300`. Di atas sand, pakai `blue-700`.
- **Status:** lulus = biru (`blue-300` untuk teks), perlu diubah/belum pasti = amber, tidak lulus = rust. Semua chip status ada di atas permukaan gelap. Di atas sand, status ditandai dengan teks charcoal plus garis kiri 3px berwarna status.
- **Dilarang:** gradien warna (kecuali grain), ungu/indigo, neon glow, putih murni sebagai latar.

### 5.2 Tipografi

- Import di `src/styles/fonts.ts`: Plex Sans 400/500/600 (+400 italic), Plex Mono 400/500, Instrument Serif 400 + 400 italic.
- **Judul (H1/H2):** IBM Plex Sans 500, `letter-spacing: -0.02em`, `line-height: 1.0–1.05`. Ukuran H1 `clamp(2.75rem, 6vw, 5.5rem)`, H2 `clamp(2rem, 4vw, 3.5rem)`.
- **Aksen serif:** Instrument Serif *italic*, hanya untuk **satu frasa per judul** (contoh: "Windows 10 berhenti. *Laptopmu belum.*"). Jangan dipakai di paragraf.
- **Label/eyebrow:** IBM Plex Mono 500, 11–12px, UPPERCASE, `letter-spacing: 0.12em`.
- **Angka/statistik:** Plex Mono atau Plex Sans dengan `font-variant-numeric: tabular-nums`.
- **Isi:** Plex Sans 400, 17px (mobile 16px), `line-height: 1.6`, lebar maks `68ch`.

### 5.3 Grid, jarak, sudut, garis

- Container maks 1280px, grid 12 kolom, gutter 24px (mobile 16px). Tata letak **rata kiri dan asimetris** (hero 7/5). Jangan menengahkan semuanya.
- Skala jarak: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px. Jarak antar-section 96–128px (mobile 64px).
- **Radius:** 4px untuk tombol, input, dan chip. 6px untuk kartu. Tidak ada tombol berbentuk pil.
- **Tanpa box-shadow.** Kedalaman dibuat dengan hairline 1px (`line-dark`/`line-light`) dan beda warna permukaan.
- `LaneDivider`: pembatas section berupa 3–4 garis horizontal tipis berjarak 8px dengan nomor lintasan mono kecil (`01`, `02`…) di kiri, seperti lintasan atletik.

### 5.4 Tekstur dan gambar

- **Grain:** overlay `position: fixed` memakai SVG `feTurbulence` (data URI), opacity 0.06 di atas gelap dan 0.08 dengan `mix-blend-mode: multiply` di atas sand. `pointer-events: none`. Mati saat `@media print`.
- **Foto (opsional):** kalau ada file `public/images/hero-ewaste.avif` atau `.jpg`, tampilkan di hero sebagai foto hitam-putih (`filter: grayscale(1) contrast(1.1)`) dengan grain. Foto harus berlisensi bebas (Unsplash/Pexels, atau Wikimedia Commons dengan atribusi). Kreditnya ditulis di `src/data/site.ts → photoCredits` dan tampil di footer. **Jangan mengunduh atau mengarang foto sendiri.**
- **Kalau foto tidak ada** (default), hero memakai ilustrasi SVG garis: laptop yang "dibongkar" (exploded view) dengan garis callout ke label spesifikasi (CPU, RAM, SSD, TPM). Stroke sand 1.25px di atas charcoal, satu callout biru. Kode harus mendeteksi keberadaan foto saat build (import opsional lewat `import.meta.glob`), bukan lewat request yang gagal di runtime.

### 5.5 Gerak di web

- Reveal saat scroll: opacity 0→1 dan translateY 12px→0, 500ms, `cubic-bezier(0.16, 1, 0.3, 1)`, sekali saja, dengan IntersectionObserver. Stagger antar-elemen maksimal 60ms.
- Hover tombol: perubahan warna latar 150ms. Hover tautan: underline offset 4px.
- **Tanpa** parallax, efek scale saat hover, kartu miring 3D, kursor kustom, partikel, atau blob animasi.
- `prefers-reduced-motion: reduce` mematikan semua reveal (konten langsung tampil) dan video tidak diputar otomatis.

### 5.6 Daftar larangan "AI slop" (cek ulang sebelum setiap fase selesai)

- ❌ Gradien ungu/biru, teks bergradien, glassmorphism/backdrop-blur, orb bercahaya
- ❌ Grid 3 kartu identik dengan ikon di atas judul. Pakai baris bernomor, tabel, atau tata letak editorial.
- ❌ Emoji di UI, ✨, ikon roket/petir/otak, ilustrasi 3D stok, karakter kartun
- ❌ Font Inter/Poppins/Montserrat, judul semua di tengah, tombol pil dengan bayangan
- ❌ Kata-kata: "revolusioner", "seamless", "mulus", "solusi terbaik", "tingkatkan pengalamanmu", "dengan kekuatan AI", "Unlock", "Empower"
- ❌ Statistik tanpa sumber, testimoni palsu, logo "dipercaya oleh"
- ❌ Lorem ipsum di build final
- ✅ Gantinya: kalimat pendek dan konkret, angka bersumber, label mono, hairline, foto hitam-putih atau ilustrasi garis, satu warna aksen.

### 5.7 Gaya bahasa

- Sapaan "kamu". Kalimat aktif dan pendek (≤ 20 kata). Satu ide per paragraf.
- Setiap istilah teknis pertama kali muncul dibungkus komponen `<Term>` (tooltip/popover yang bisa diakses keyboard) dengan definisi awam:
  - **TPM**: chip keamanan di laptop yang menyimpan kunci enkripsi.
  - **Secure Boot**: pengaman yang memastikan hanya sistem tepercaya yang dijalankan saat laptop menyala.
  - **UEFI**: versi modern dari BIOS, yaitu program pertama yang berjalan saat laptop dinyalakan.
  - **ESU**: Extended Security Updates, perpanjangan update keamanan Windows 10.
  - **Distro**: "rasa" atau versi Linux, misalnya Linux Mint atau Ubuntu.
  - **ISO**: file berisi installer sistem operasi.
  - **Checksum**: "sidik jari" file untuk memastikan file tidak rusak atau dipalsukan.
  - **Enkripsi**: mengacak data supaya hanya bisa dibuka dengan kunci atau kata sandi.
- Maksimal satu tanda seru per halaman. Jujur soal kekurangan (misalnya: "Linux butuh waktu belajar, dan beberapa aplikasi harus diganti.").

---

## 6. Peta halaman

| Path | Isi |
|---|---|
| `/` | Landing page (Bagian 7) |
| `/cek` | Wizard pemeriksaan (Bagian 9) |
| `/hasil` | Hasil. Data dibaca dari state wizard atau dari hash `#r=...` (Bagian 12) |
| `/panduan/windows-11` | Upgrade ke Windows 11 + amankan setelahnya |
| `/panduan/siapkan-firmware` | Aktifkan TPM, Secure Boot, dan ubah Legacy → UEFI |
| `/panduan/linux?distro=…` | Pindah ke Linux. `distro` ∈ `mint-cinnamon`, `mint-xfce`, `zorin-core`, `zorin-lite`, `ubuntu` |
| `/panduan/esu` | Daftar ESU (jembatan sementara) + pengingat kalender |
| `/panduan/oper` | Oper atau daur ulang laptop dengan aman |
| `/tentang` | Tentang proyek, CIA Triad, metode, batasan, privasi, sumber, tim, lisensi |
| `*` | 404: judul "Jalur ini buntu." dan tombol kembali |

Setiap halaman punya `<title>` dan meta description berbahasa Indonesia. Pakai `<html lang="id">`.

---

## 7. Landing page: section demi section (teks final, pakai apa adanya)

### 7.1 Announcement bar (latar biru, teks putih, tinggi 36px)
`BARU · ESU gratis Windows 10 untuk perangkat pribadi diperpanjang sampai 12 Oktober 2027 → Apa artinya untuk laptopmu`
Seluruh bar adalah tautan ke `/panduan/esu`.

### 7.2 Nav (charcoal, hairline bawah)
Kiri: glyph tongkat (bar biru miring 12×3px) + wordmark `ESTAFET` (Plex Mono 500, tracking 0.2em). Tengah/kanan: `Cara kerja` · `Panduan` · `Tentang` · `Sumber`. Paling kanan: tombol biru `Cek laptopku`. Di mobile, menu lipat berupa `<details>` yang bisa diakses keyboard.

### 7.3 Hero (charcoal, 7/5)
- Eyebrow: `PEMERIKSA KELAYAKAN LAPTOP WINDOWS 10`
- H1: `Windows 10 berhenti.` baris baru `Laptopmu belum.` (frasa kedua memakai Instrument Serif italic)
- Paragraf: `Cek dalam sekitar 3 menit apakah laptopmu bisa naik ke Windows 11. Kalau tidak bisa, Estafet menunjukkan sistem pengganti yang cocok dan memandumu pindah dengan aman, langkah demi langkah.`
- Tombol: `Cek laptopku` (biru) · `Tonton penjelasan · 1:30` (garis tepi sand, scroll ke video)
- Baris kecil mono: `GRATIS · TANPA LOGIN · SPESIFIKASIMU TIDAK DIKIRIM KE SERVER`
- Baris statistik (3 kolom dibatasi hairline vertikal, angka besar mono, keterangan kecil, nomor catatan kaki superscript yang menuju `#sumber`):
  1. `240–400 jt` · `komputer bisa tersingkir karena tidak memenuhi syarat Windows 11`
  2. `43%` · `komputer Windows 10 dalam sebuah studi 2022 tidak bisa naik ke Windows 11`
  3. `12.10.2027` · `batas akhir ESU gratis untuk perangkat pribadi`
- Baris "Data dari" (bukan "didukung oleh"): `DATA DARI  US PIRG · Canalys · Microsoft` (teks, bukan logo)
- Kolom kanan: foto e-waste hitam-putih atau ilustrasi SVG (5.4), dengan **InventoryTag** melayang di pojok kiri bawah:
  ```
  CONTOH HASIL ─────────────────── ○
  Laptop 2017 · Core i5-7200U · RAM 4 GB · HDD
  Windows 11 ........ TIDAK BISA
  Saran ............. Linux Mint (Xfce)
  Status ............ TIDAK JADI LIMBAH
  ```
  Contoh ini harus konsisten dengan hasil sebenarnya dari mesin aturan di Bagian 11 (ada test-nya).

### 7.4 Video penjelasan (charcoal-950)
- Eyebrow `VIDEO · 1:30`. H2: `Sembilan puluh detik untuk paham *kenapa ini penting.*`
- Player 16:9 lebar penuh container, bingkai hairline, label mono kecil di atas bingkai: `ESTAFET_EXPLAINER.MP4 — 1920×1080 — 30FPS`.
- Implementasi lazy (lihat Bagian 8.4). Di bawahnya ada `<details>` berjudul `Transkrip` berisi teks Bagian 8.3.

### 7.5 Masalahnya (sand)
- Eyebrow `01 — MASALAHNYA`. H2: `Laptopnya masih sehat. *Yang berhenti cuma dukungannya.*`
- Tiga baris editorial (angka besar di kiri, teks di kanan, hairline di antaranya):
  1. `240–400 juta`: `Perkiraan jumlah komputer yang bisa tersingkir karena syarat Windows 11. Canalys memperkirakan 240 juta, US PIRG hingga 400 juta.`
  2. `±1,5 juta ton`: `Perkiraan limbah elektronik jika komputer-komputer itu dibuang (US PIRG, lebih dari 1,54 miliar kg).`
  3. `1 vendor`: `yang memutuskan kapan perangkatmu dianggap usang. Pilihan yang biasanya tersisa hanya dua: bayar perpanjangan, atau beli baru.`
- Penutup: `Estafet menunjukkan jalur ketiga: pakai laptop yang sama lebih lama, dengan aman.`

### 7.6 Cara kerja (charcoal) — `id="cara-kerja"`
- Eyebrow `02 — CARA KERJA`. H2: `Tiga etape. *Satu tongkat estafet.*`
- Tiga **lintasan** horizontal (bukan kartu). Setiap lintasan berisi nomor besar mono di kiri, judul, teks, dan garis lintasan. Saat di-scroll, sebuah bar biru kecil ("tongkat") berpindah dari lintasan 1 ke 3 (CSS transform, dimatikan saat reduced motion).
  - `ETAPE 01 — CEK`: `Browser membaca yang bisa dibaca. Sisanya kamu isi dengan panduan bergambar, tanpa menginstal apa pun.`
  - `ETAPE 02 — PUTUSKAN`: `Estafet mencocokkan spesifikasimu dengan syarat resmi Windows 11 dan syarat minimum sistem alternatif.`
  - `ETAPE 03 — PINDAH`: `Panduan langkah demi langkah, video tutorial, dan daftar periksa keamanan untuk jalur yang kamu pilih.`

### 7.7 CIA Triad (sand)
- Eyebrow `03 — KENAPA HARUS PEDULI`. H2: `Laptop tanpa update keamanan itu *pintu yang lupa dikunci.*`
- Tiga kolom tipografis (bukan kartu berikon). Setiap kolom: huruf besar serif italic (C / I / A, 96px), nama, makna, risiko, dan bagaimana Estafet menjaganya:
  - **C — Kerahasiaan.** `Datamu hanya terbaca oleh yang berhak.` Risiko: `Celah keamanan yang tidak ditambal bisa dipakai untuk mencuri password dan dokumen.` Penjaga: `Enkripsi disk dan 2FA ada di daftar periksa setiap jalur.`
  - **I — Integritas.** `Data dan sistem tidak diubah tanpa izin.` Risiko: `Installer palsu bisa menyusupkan program jahat.` Penjaga: `Kami mengajarkan cara mencocokkan checksum sebelum memasang sistem baru.`
  - **A — Ketersediaan.** `Data dan laptop bisa dipakai saat kamu butuh.` Risiko: `Ransomware bisa mengunci file, termasuk tugas akhirmu.` Penjaga: `Backup selalu jadi langkah pertama, bukan catatan kaki.`

### 7.8 Jejak fisik & kedaulatan (charcoal)
- Eyebrow `04 — JEJAK FISIK & KEDAULATAN`. H2: `Siapa yang berhak memutuskan *laptopmu sudah tua?*`
- Paragraf: `Setiap karya digital punya jejak fisik: listrik, air pendingin pusat data, dan limbah elektronik. Saat satu vendor menentukan umur perangkat, pengguna kehilangan kendali. Perangkat lunak terbuka seperti Linux memberi pilihan untuk memakai perangkat lebih lama, dengan kode dan standar yang bisa diperiksa siapa saja.`
- Kotak contoh (hairline, label mono `CONTOH NYATA`): `Pemerintah negara bagian Schleswig-Holstein di Jerman beralih dari Microsoft 365 ke perangkat lunak terbuka dan menghemat sekitar 15 juta euro biaya lisensi. Migrasinya tidak mulus: 44.000 akun email dipindahkan, dan sempat ada email yang salah masuk atau tidak terkirim.` Sumber: heise, Irish Times (tautan di `sources.ts`).
- Kalimat jujur: `Linux bukan tanpa biaya: ada waktu belajar, dan beberapa aplikasi harus diganti. Estafet menunjukkan kedua sisinya.`

### 7.9 CTA akhir (satu-satunya blok biru)
- H2 putih: `Sebelum beli laptop baru, *cek dulu yang lama.*`
- Tombol charcoal dengan teks putih: `Mulai cek · ±3 menit`

### 7.10 Footer (charcoal-950) — termasuk `id="sumber"`
- Wordmark + slogan *Pass the baton, keep it on.*
- Kolom: **Jelajahi** (Cek, Panduan, Tentang) · **Proyek** (nilai dari `site.ts`: mata kuliah, kelompok, anggota. Kalau masih placeholder, tampilkan `—`, jangan teks palsu) · **Sumber** (daftar bernomor dari `sources.ts`, sesuai nomor catatan kaki)
- Catatan kecil: `Estafet adalah proyek edukasi dan tidak berafiliasi dengan Microsoft, Canonical, Linux Mint, atau Zorin. Windows adalah merek dagang Microsoft. Hasil pemeriksaan adalah perkiraan; pemeriksa resmi adalah aplikasi PC Health Check.`
- Catatan privasi: `Situs ini tidak memasang pelacak atau cookie. Video YouTube baru dimuat setelah kamu menekan putar.`
- Baris penutup: *Another lap, not the scrap.*

---

## 8. Video motion graphic (Remotion)

### 8.1 Spesifikasi
- Composition `EstafetExplainer`: 1920×1080, **30 fps**, **2700 frame (90 detik)**.
- Still `OgImage`: 1200×630 (charcoal, wordmark, H1 hero, slogan).
- **Semua komponen video memakai inline style**, bukan class Tailwind.
- **Deterministik:** animasi hanya dari `useCurrentFrame()`, `interpolate()`, `Easing`, dan `spring()` (hemat, hanya untuk stempel). **Dilarang** memakai CSS transition/animation, `setTimeout`, atau `Math.random()`. Gunakan `random(seed)` dari `remotion` kalau butuh variasi.
- Easing: `EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1)`, `EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1)`.
- Transisi antar-adegan: **potongan langsung** atau **wipe panel sand 8 frame**. Tanpa crossfade panjang, zoom, atau putaran.
- Teks muncul per baris dengan mask reveal (translateY 100%→0 di dalam `overflow: hidden`, 14 frame, stagger antarbaris 4 frame).
- Angka memakai `tabular-nums` dan dihitung naik dengan `EASE_OUT`.
- Grain statis (SVG) 5% di atas semua adegan. Grid 12 kolom dengan hairline `line-dark` boleh tampil samar di adegan teknis (S2, S7).
- Palet dan font sama dengan web (`src/video/theme.ts` mengekspor token yang sama dengan 5.1).
- Tanpa audio secara default. Prop `withMusic?: boolean` (default `false`) memutar `staticFile('video/music.mp3')` lewat `<Audio>` hanya jika `true`.
- Tanpa karakter kartun. "Raka" hanya hadir sebagai nama dan label, plus gambar garis laptop.

### 8.2 Storyboard (frame dihitung dari awal video; simpan di `timing.ts` dan pakai `<Series>`)

| Adegan | Frame | Durasi | Isi visual & teks layar |
|---|---|---|---|
| S1 Date | 0–150 | 5 dtk | Charcoal kosong. Angka mono raksasa `14.10.2025` diketik per karakter (2 frame/karakter). Lalu baris: `Hari itu, Windows 10 berhenti menerima update keamanan gratis.` |
| S2 Raka | 150–390 | 8 dtk | Label mono `RAKA · MAHASISWA`. Gambar garis laptop digambar dengan stroke-dashoffset. SpecRows muncul satu per satu: `DIBELI  2017`, `PROSESOR  Intel Core i5-7200U`, `RAM  4 GB`, `KONDISI  Masih sehat`. Lalu: `Tapi laptop ini tidak memenuhi syarat Windows 11.` (frasa terakhir serif italic) |
| S3 Fork | 390–690 | 10 dtk | Judul `Pilihan yang biasanya ditawarkan:`. Dua panel hairline: A `Beli laptop baru` / `Mahal, dan laptop lama jadi limbah.`; B `Tetap pakai tanpa update` / `Gratis, tapi makin rawan diserang.` Garis coret rust menggores tiap panel (kiri→kanan, 12 frame). Penutup: `Dua-duanya merugikan.` |
| S4 Numbers | 690–990 | 10 dtk | Counter `0 → 400 juta` (60 frame) dengan keterangan `komputer bisa tersingkir — perkiraan tertinggi, US PIRG (perkiraan Canalys: 240 juta)`. Lalu `±1,5 juta ton` dengan `calon limbah elektronik — perkiraan US PIRG`. Visual: tumpukan persegi panjang tipis (siluet laptop) warna sand yang bertambah dari bawah. |
| S5 CIA | 990–1710 | 24 dtk | Intro (120 frame): `Kenapa laptop tanpa update berbahaya?` → `Keamanan informasi punya tiga pilar:` + huruf `C · I · A`. **C** (200 frame): `Confidentiality — Kerahasiaan` / `Hanya yang berhak boleh membaca datamu.` Demo: baris dokumen buram yang "terbaca" lewat sorotan lubang kunci. Teks risiko: `Celah yang tidak ditambal bisa membuat file dan password-mu terbaca orang lain.` **I** (200 frame): `Integrity — Integritas` / `Data tidak boleh diubah diam-diam.` Demo: `No. rekening tujuan: 1234 5678` digit-digitnya berganti satu per satu menjadi `9876 5432` (warna rust). **A** (200 frame): `Availability — Ketersediaan` / `Data dan laptop harus bisa dipakai saat dibutuhkan.` Demo: progress bar `Membuka skripsi.docx` macet di 37%, lalu diganti stempel `FILE TERKUNCI — bayar tebusan untuk membuka`. |
| S6 Estafet | 1710–1950 | 8 dtk | Empat garis lintasan. Bar biru (tongkat) bergerak dari lintasan 1 dan diserahkan ke lintasan 2. Wordmark `ESTAFET` muncul. Slogan `Pass the baton, keep it on.` (serif italic). Sub: `Jangan buang laptopmu. Oper ke jalur berikutnya.` |
| S7 How | 1950–2490 | 18 dtk | Judul `Cara kerjanya`. Tiga ketukan @180 frame: **01 CEK**: SpecRows terisi seperti mengetik (mono). **02 PUTUSKAN**: Stamp `SIAP NAIK` berganti ke `PINDAH JALUR`, berhenti di `PINDAH JALUR → Linux Mint`. **03 PINDAH**: Checklist tercentang satu per satu: `Backup data  [A]`, `Cocokkan checksum ISO  [I]`, `Aktifkan enkripsi & 2FA  [C]`. |
| S8 CTA | 2490–2700 | 7 dtk | `Cek laptopmu sebelum membuangnya.` / URL dari `site.ts` (mono, biru-300) / `Gratis · Tanpa login · Datamu tetap di perangkatmu` / baris akhir *Another lap, not the scrap.* |

Total = 150+240+300+300+720+240+540+210 = **2700 frame**. Buat test kecil yang memastikan jumlah durasi di `timing.ts` sama dengan 2700.

### 8.3 Transkrip (tampil di bawah player; teks persis)

```
14 Oktober 2025. Hari itu, Windows 10 berhenti menerima update keamanan gratis.
Kenalkan Raka, mahasiswa. Laptopnya dibeli tahun 2017: Intel Core i5-7200U, RAM 4 GB, kondisinya masih sehat. Tapi laptop ini tidak memenuhi syarat Windows 11.
Pilihan yang biasanya ditawarkan ada dua: beli laptop baru, yang mahal dan membuat laptop lama jadi limbah, atau tetap memakai Windows 10 tanpa update, yang gratis tapi makin rawan diserang. Dua-duanya merugikan.
Hingga 400 juta komputer bisa tersingkir karena syarat Windows 11 (perkiraan US PIRG; Canalys memperkirakan 240 juta). Itu berarti sekitar 1,5 juta ton calon limbah elektronik.
Kenapa laptop tanpa update berbahaya? Keamanan informasi punya tiga pilar: C, I, dan A.
Confidentiality, atau kerahasiaan: hanya yang berhak boleh membaca datamu. Celah yang tidak ditambal bisa membuat file dan password-mu terbaca orang lain.
Integrity, atau integritas: data tidak boleh diubah diam-diam, misalnya nomor rekening tujuan transfer yang ditukar.
Availability, atau ketersediaan: data dan laptop harus bisa dipakai saat dibutuhkan. Ransomware bisa mengunci file, termasuk skripsimu.
Estafet. Pass the baton, keep it on. Jangan buang laptopmu; oper ke jalur berikutnya.
Cara kerjanya: cek spesifikasi laptopmu, putuskan apakah bisa naik ke Windows 11 atau perlu pindah sistem, lalu pindah dengan panduan langkah demi langkah: backup data, cocokkan checksum, aktifkan enkripsi dan 2FA.
Cek laptopmu sebelum membuangnya. Gratis, tanpa login, dan datamu tetap di perangkatmu. Another lap, not the scrap.
```

### 8.4 Integrasi ke landing page
- `LazyExplainerPlayer` mula-mula hanya merender **poster statis** (komponen HTML yang meniru frame S1: `14.10.2025` + tombol play bulat-sudut 4px + label `1:30`).
- Saat tombol diklik, lakukan dynamic import (`React.lazy`) untuk `@remotion/player` dan `Explainer`, lalu render `<Player component={Explainer} durationInFrames={2700} fps={30} compositionWidth={1920} compositionHeight={1080} controls autoPlay style={{ width: '100%', aspectRatio: '16 / 9' }} />`. Bundle Remotion **tidak boleh** masuk chunk awal. Verifikasi lewat output `vite build`.
- Kalau Player menampilkan pemberitahuan lisensi di console, ikuti cara yang ada di dokumentasi Remotion untuk mengakuinya. Jangan menyembunyikan console secara paksa.
- Kalau file `public/video/estafet-explainer.mp4` ada (hasil `npm run video:render`), tampilkan tautan kecil `Unduh MP4`.
- **Font saat render CLI:** import CSS fontsource yang sama di `src/video/index.ts`, lalu tunggu `document.fonts.ready` dengan `delayRender`/`continueRender` di `Explainer`. Kalau font tetap tidak muncul saat render, pakai `@remotion/fonts` → `loadFont()` dengan file `.woff2` yang disalin ke `public/fonts/` dan dipanggil lewat `staticFile()`.
- Cek visual: jalankan `npm run video:studio`, lalu periksa satu frame per adegan (minimal 8 screenshot mental/manual). Tidak boleh ada teks terpotong, font fallback, atau elemen di luar safe area (margin 96px).

---

## 9. Wizard `/cek`

### 9.1 Kerangka
- Satu pertanyaan per layar. Progres berupa **lintasan**: 8 segmen garis. Segmen yang selesai berwarna sand, yang aktif biru, sisanya `line-dark`. Ada label mono `ETAPE 3 / 8`.
- Tombol `Kembali` (teks) dan `Lanjut` (biru). `Enter` = lanjut jika valid. Fokus pindah ke judul langkah setiap kali berganti langkah.
- Setiap langkah punya opsi **`Tidak tahu`**. Wizard tidak pernah memblokir; ketidaktahuan menjadi status `unknown` di hasil.
- Panel bantuan `Di mana aku melihatnya?` terbuka secara default di desktop dan tertutup di mobile. Isinya: langkah bernomor + komponen **`MockWindow`**, yaitu "jendela" HTML sederhana (bukan screenshot) bergaya hairline yang menampilkan baris contoh dengan baris relevan disorot biru dan label `CONTOH`.
- Catatan di setiap panel bantuan: `Label bisa sedikit berbeda tergantung bahasa Windows-mu.`
- State disimpan di `sessionStorage` (`estafet:v1:answers`) supaya hilang saat tab ditutup. Ada tombol `Hapus jawabanku` di langkah ringkasan.

### 9.2 Langkah demi langkah (teks final)

**Langkah 1 — Mulai**
- Judul: `Kita mulai dari laptop yang mana?`
- Kartu `Yang terbaca dari browser-mu` (hasil Bagian 10), berupa baris mono:
  - `Sistem` → `Windows 10` / `Windows 11` / `Windows (10 atau 11 — browser ini tidak bisa membedakan)` / `Bukan Windows`
  - `Arsitektur` → `64-bit (x86)` / `ARM` / `tidak terbaca`
  - `Thread prosesor` → angka / `tidak terbaca`
  - `RAM (perkiraan browser)` → `sekitar X GB` / `8 GB atau lebih` / `tidak terbaca`
  - Catatan: `Info ini dibaca di perangkatmu dan tidak dikirim ke mana pun. Browser tidak bisa melihat jenis prosesor, TPM, atau Secure Boot, jadi itu akan kita cek bersama.`
- Pilihan: `Ya, ini laptop yang mau dicek` / `Bukan, aku mengisi untuk laptop lain`
- Kalau membuka dari HP (`isMobile`) atau versi Windows tidak terbaca, tampilkan pertanyaan tambahan **`Windows apa yang terpasang di laptop itu?`**: `Windows 10` · `Windows 11` · `Windows 7 atau 8` · `Tidak tahu`. Bantuan: `Tekan Windows + R, ketik winver, lalu Enter.`

**Langkah 2 — Prosesor**
- Judul: `Prosesornya apa?`
- Bantuan: `1. Tekan tombol Windows + R. 2. Ketik msinfo32, lalu Enter. 3. Lihat baris "Processor" (Prosesor). Salin teksnya ke sini.`
- MockWindow `System Information`, baris: `OS Name | Microsoft Windows 10 Home`, `System Type | x64-based PC`, **`Processor | Intel(R) Core(TM) i5-7200U CPU @ 2.50GHz, 2701 Mhz, 2 Core(s), 4 Logical Processor(s)`** (disorot), `BIOS Mode | UEFI`, `Secure Boot State | On`, `Installed Physical Memory (RAM) | 4.00 GB`
- Input teks, placeholder: `contoh: Intel Core i5-7200U atau AMD Ryzen 5 3500U`
- Hasil parse langsung di bawah input (`aria-live="polite"`): `Terbaca: Intel Core generasi ke-7` / `Terbaca: AMD Ryzen seri 3000` / `Terbaca: Intel Celeron N4020 — perlu dipastikan` / `Belum kami kenali. Periksa ejaannya, atau lanjut saja.`
- Tombol sekunder: `Aku tidak menemukannya` (= unknown)

**Langkah 3 — RAM**
- Judul: `Berapa RAM-nya?`
- Bantuan: baris `Installed Physical Memory (RAM)` di msinfo32, atau `Settings › System › About › Installed RAM`.
- Chip: `2 GB` `3 GB` `4 GB` `6 GB` `8 GB` `12 GB` `16 GB` `32 GB atau lebih` `Tidak tahu`. Kalau ada perkiraan browser, tampilkan hint `Browser memperkirakan sekitar X GB` tanpa memilihkan otomatis.

**Langkah 4 — Penyimpanan**
- Judul: `Seberapa besar penyimpanannya, dan jenisnya apa?`
- Bantuan: `Tekan Ctrl + Shift + Esc untuk membuka Task Manager → tab Performance (Kinerja) → Disk 0. Kapasitas dan jenisnya (SSD/HDD) tertulis di sana.` Tambahan: `Kalau tertulis sekitar 58–60 GB, pilih 64 GB. Kapasitas yang tampil memang sedikit lebih kecil dari label kemasan.`
- Kapasitas: `32 GB` `64 GB` `128 GB` `256 GB` `500 GB` `1 TB atau lebih` `Tidak tahu`
- Jenis: `SSD` `HDD` `eMMC (laptop murah, penyimpanan menyatu)` `Tidak tahu`

**Langkah 5 — TPM**
- Judul: `Apakah ada TPM 2.0?` (`TPM` dibungkus `<Term>`)
- Bantuan: `Tekan Windows + R, ketik tpm.msc, lalu Enter. Lihat "Specification Version" di bagian TPM Manufacturer Information.`
- MockWindow `Trusted Platform Module (TPM) Management`, baris yang disorot: `Specification Version: 2.0`
- Pilihan: `2.0` · `1.2` · `Muncul tulisan "Compatible TPM cannot be found"` · `Tidak tahu`

**Langkah 6 — UEFI & Secure Boot**
- Judul: `Mode firmware dan Secure Boot`
- Bantuan: dua baris di msinfo32, yaitu `BIOS Mode` dan `Secure Boot State`.
- Pertanyaan A, `BIOS Mode`: `UEFI` · `Legacy` · `Tidak tahu`
- Pertanyaan B, `Secure Boot State`: `On` · `Off` · `Unsupported` · `Tidak tahu`

**Langkah 7 — Tipe sistem**
- Judul: `Tipe sistemnya apa?`
- Bantuan: `Settings › System › About › System type`.
- Pilihan (teks persis dari Windows):
  - `64-bit operating system, x64-based processor`
  - `32-bit operating system, x64-based processor`
  - `32-bit operating system, x86-based processor`
  - `ARM-based processor`
  - `Tidak tahu`
- Kalau deteksi membaca arsitektur x86 dengan bitness 64, pilih opsi pertama sebagai default **dengan label "terbaca otomatis — ubah kalau berbeda"**.

**Langkah 8 — Kebutuhan**
- Judul: `Laptop ini dipakai untuk apa?`
- Multi-pilih: `Kuliah atau kerja kantor (dokumen, browser, video call)` · `Desain/editing dengan Adobe atau CorelDRAW` · `Aplikasi yang hanya ada di Windows (mis. software akuntansi atau aplikasi ujian tertentu)` · `Main game` · `Belajar pemrograman`
- Pilih satu: `Seberapa nyaman kamu mengutak-atik komputer?` → `Pemula` · `Lumayan` · `Mahir`
- Pilih satu: `Mau tampilan yang semirip mungkin dengan Windows?` → `Ya` · `Tidak masalah`

**Ringkasan**
- Judul: `Cek ulang jawabanmu`. Tabel dua kolom, setiap baris punya tautan `Ubah` yang kembali ke langkah terkait. Tombol `Lihat hasil` dan tombol teks `Hapus jawabanku`.

---

## 10. Deteksi otomatis (`src/lib/detect.ts`)

```ts
export type AutoDetect = {
  isMobile: boolean;
  isWindows: boolean | null;
  windowsVersion: '10' | '11' | 'older' | 'ambiguous' | null; // ambiguous = Windows 10/11 tak terbedakan
  architecture: 'x86' | 'arm' | null;
  bitness: '64' | '32' | null;
  logicalCores: number | null;   // navigator.hardwareConcurrency
  approxRamGB: number | null;    // navigator.deviceMemory (kasar, dibulatkan, dibatasi)
  supportsClientHints: boolean;
};
```

Aturan:
- **User-Agent Client Hints** (Chrome/Edge/Opera, hanya HTTPS/localhost): `navigator.userAgentData.getHighEntropyValues(['platformVersion','architecture','bitness'])`. Jika `userAgentData.platform === 'Windows'`, petakan `platformVersion` dengan fungsi murni `windowsFromPlatformVersion(v)`:
  - mayor **≥ 13** → `'11'`
  - mayor **1–10** → `'10'`
  - mayor **0** (`0.1.0` Win7, `0.2.0` Win8, `0.3.0` Win8.1) → `'older'`
- Tanpa Client Hints (Firefox/Safari): kalau UA mengandung `Windows NT 10.0`, set `isWindows = true` dan `windowsVersion = 'ambiguous'`, karena Windows 10 dan 11 sama-sama menulis `10.0`.
- `isMobile`: `userAgentData.mobile` jika ada; selain itu regex `/Android|iPhone|iPad|iPod/i` pada UA.
- `approxRamGB`: `navigator.deviceMemory` jika ada. Nilainya dibulatkan dan dibatasi browser, jadi **hanya hint**, tidak pernah dipakai sebagai jawaban.
- **Jangan** memakai WebGL renderer, `navigator.storage.estimate()`, atau teknik fingerprinting lain.
- Semua pemanggilan dibungkus try/catch. Kegagalan = `null`.

---

## 11. Mesin keputusan

### 11.1 Fakta syarat Windows 11 (sumber: Microsoft, dicek 3 Des 2026)
- Prosesor 1 GHz atau lebih, 2 core atau lebih, 64-bit, **ada di daftar CPU yang didukung**
- RAM **4 GB** · Penyimpanan **64 GB** atau lebih
- Firmware **UEFI, Secure Boot capable** · **TPM 2.0**
- Grafis DirectX 12 / WDDM 2.0 · Layar 720p > 9 inci (tidak ditanyakan karena hampir semua laptop yang lolos CPU juga lolos ini; sebutkan di halaman Tentang)
- Upgrade lewat Windows Update butuh Windows 10 versi 2004 atau lebih baru. Gratis untuk perangkat yang memenuhi syarat.
- Windows 11 Home butuh internet dan akun Microsoft saat setup pertama (relevan untuk instalasi bersih).

### 11.2 Parser CPU (`src/lib/cpu.ts`)

```ts
export type CpuStatus = 'supported' | 'unsupported' | 'uncertain' | 'unrecognized';
export type CpuHint = 'likely-yes' | 'likely-no' | null;
export type CpuInfo = {
  status: CpuStatus;
  hint: CpuHint;
  vendor: 'intel' | 'amd' | 'qualcomm' | 'other' | null;
  family: string | null;      // mis. 'Core i5', 'Ryzen 5', 'Celeron'
  generation: number | null;  // Intel Core gen / seri Ryzen (digit pertama)
  label: string;              // teks Indonesia untuk UI, mis. "Intel Core generasi ke-7"
  note?: string;              // catatan tambahan untuk UI
};
export function parseCpu(input: string): CpuInfo;
```

**Normalisasi:** lowercase; hapus `(r)`, `(tm)`, `®`, `™`; hapus `cpu`, `processor`; potong mulai `@`; potong mulai `with radeon`, `w/ radeon`, `, n compute cores`; rapatkan spasi.

**Aturan, dievaluasi berurutan:**

1. **Intel Core Ultra** `/\bcore\s+ultra\s+[579]\b/` → `supported`.
2. **Intel Core 3/5/7 (penamaan baru)** `/\bcore\s+[357]\s+\d{3}[a-z]*\b/` → `supported`.
3. **Intel N-series** `/\b(?:intel\s+)?(?:processor\s+)?n(?:50|95|97|100|150|200|250|300|355)\b/` atau `/\bi3[-\s]?n30[05]\b/` → `supported` (generasi lebih baru dari daftar; prinsip Microsoft: generasi berikutnya dianggap didukung).
4. **Intel Core i3/i5/i7/i9** `/\bi([3579])\s*(?:cpu\s*)?(?:[a-z]\s+)?[-\s]?(\d{3,5})/`. Ambil angka model `num`, lalu hitung generasi:
   - 3 digit (mis. `520`) → gen **1**
   - 4 digit dan diawali `1` (mis. `1005`, `1135`, `1235`, `1355`) → gen = **dua digit pertama** (10–13)
   - 4 digit lainnya (mis. `2410`, `4510`, `7200`, `8250`) → gen = **digit pertama**
   - 5 digit (mis. `10510`, `12450`, `13700`) → gen = **dua digit pertama**
   - gen **≥ 8** → `supported`; gen **≤ 7** → `unsupported`. Untuk gen 7 tambahkan `note`: `Ada segelintir model generasi ke-7 untuk perangkat khusus yang didukung. Pastikan dengan PC Health Check.`
5. **Intel Core m** `/\bcore\s+m[357]?\s*-?\s*(?:(\d)y\d{2}|(\d)\d{3}y)\b/`. Ada dua format: gen 5–7 berbentuk `m3-7Y30` (grup 1), gen 8 berbentuk `m3-8100Y` (grup 2). Gen = grup yang terisi. **≥ 8** → `supported`; selain itu `unsupported`.
6. **Intel Atom** `/\batom\b/`: jika `/\bx6\d{3}/` → `uncertain` (hint null); selain itu → `unsupported`.
7. **Intel Celeron / Pentium** `/\b(celeron|pentium)\b/` → selalu `uncertain`, dengan hint:
   - `n2\d{3}` atau `n3\d{3}` → `likely-no`
   - Celeron `n4\d{3}`, `n5\d{3}`, `n6\d{3}`; Pentium Silver `n6\d{3}` → `likely-yes`
   - lainnya → `null`
   - `note`: `Daftar resmi Microsoft untuk Celeron/Pentium disusun per seri dan tidak selalu jelas. Pastikan dengan PC Health Check.`
8. **AMD Ryzen AI** `/\bryzen\s+ai\b/` → `supported`.
9. **AMD Ryzen** `/\bryzen\s+(?:pro\s+)?(?:[3579]|threadripper)(?:\s+pro)?\s+(\d)(\d{3})([a-z]{0,3})\b/` → `s` = digit pertama, `suffix` = huruf yang **menempel langsung** pada angka (jadi `2600 six-core` punya suffix kosong):
   - Threadripper → `uncertain`
   - `s = 1`: jika teks mengandung `1600 af` → `uncertain`; selain itu `unsupported`
   - `s = 2`: suffix ∈ {`u`, `h`, `g`, `ge`} → `unsupported` (APU Raven Ridge berarsitektur Zen 1, mis. 2200U/2500U/2700U/2200G/2400G). Selain itu (`2600`, `2700x`, `2500x`, dll.) → `supported`
   - `s ≥ 3` → `supported`
10. **AMD Athlon** `/\bathlon\b/` → `uncertain`. Jika `/\b2[024]0ge\b/` → hint `likely-no`.
11. **AMD lama** `/\b(a4|a6|a8|a9|a10|a12)-\d{4}/`, `/\be[12]-\d{4}/`, `/\b(fx|phenom|sempron|turion)\b/` → `unsupported`.
12. **Qualcomm** `/snapdragon/`: `835` → `unsupported`; `850`, `7c`, `8c`, `8cx`, `x elite`, `x plus`, `x1` → `supported`; lainnya → `uncertain`.
13. Teks kosong atau tidak cocok dengan pola mana pun → `unrecognized`.

### 11.3 Kriteria (`src/lib/verdict.ts`)

```ts
export type CritStatus = 'pass' | 'warn' | 'fixable' | 'fail' | 'unknown';
export type Criterion = { id: CriterionId; status: CritStatus; title: string; detail: string; fixId?: FixId };
type CriterionId = 'cpu' | 'ram' | 'storage' | 'tpm' | 'firmware' | 'systemType';
type FixId = 'enable-tpm' | 'update-tpm-firmware' | 'enable-secure-boot' | 'convert-uefi'
           | 'clean-install-64' | 'add-ram' | 'bigger-storage';
```

| Kriteria | Aturan |
|---|---|
| **cpu** | supported → `pass`; unsupported → `fail`; uncertain/unrecognized/tidak tahu → `unknown` (bawa hint & note) |
| **ram** | ≥ 4 → `pass`, tetapi **tepat 4 → `warn`** (`Bisa, tapi akan terasa berat. 8 GB lebih nyaman.`); < 4 → `fixable` + `add-ram` (`Kadang RAM bisa ditambah, kecuali RAM-nya menyatu/tersolder di papan.`); tidak tahu → `unknown` |
| **storage** | ≥ 64 → `pass`; < 64 dan jenis eMMC → `fail` (`Penyimpanan eMMC menyatu dengan papan dan umumnya tidak bisa diganti.`); < 64 selain eMMC → `fixable` + `bigger-storage`; tidak tahu → `unknown` |
| **tpm** | `2.0` → `pass`; `not-found` → cpu **bukan** `fail` ? `fixable` + `enable-tpm` (`Banyak laptop sejak 2018 punya TPM di dalam prosesor (Intel PTT / AMD fTPM) yang hanya perlu diaktifkan.`) : `fail`; `1.2` → cpu bukan `fail` ? `fixable` + `update-tpm-firmware` : `fail`; tidak tahu → `unknown` |
| **firmware** | UEFI + On → `pass`; UEFI + Off → `pass` + tip `enable-secure-boot` (syaratnya "Secure Boot capable", jadi sudah lolos; tetap disarankan dinyalakan); UEFI + Unsupported → `fail`; Legacy → cpu bukan `fail` ? `fixable` + `convert-uefi` : `fail`; ada yang tidak tahu → `unknown` |

> Penting: "cpu bukan `fail`" berarti CPU yang `unknown` (misalnya Celeron yang perlu dipastikan) tetap dianggap bisa diperbaiki. Jangan sampai TPM yang belum aktif membuat laptop dengan CPU yang belum pasti langsung divonis `switch`.
| **systemType** | `64-bit OS, x64` → `pass`; `32-bit OS, x64` → `fixable` + `clean-install-64` (`Prosesormu 64-bit, tapi Windows-nya 32-bit. Naik ke Windows 11 butuh instalasi bersih; data harus di-backup.`); `32-bit OS, x86` → `fail`; `ARM` → `pass`; tidak tahu → `unknown` |

### 11.4 Putusan akhir

```ts
export type Verdict = 'already-11' | 'ready' | 'almost' | 'check' | 'switch';
```
Urutan evaluasi:
1. `windowsVersion === '11'` → **`already-11`**
2. Ada kriteria `fail` → **`switch`** (fail mengalahkan unknown)
3. Ada kriteria `unknown` → **`check`**
4. Ada kriteria `fixable` → **`almost`**
5. Selain itu → **`ready`** (warn tetap ditampilkan)

Tambahan: kalau `windowsVersion === 'older'` (7/8) dan putusannya `ready`/`almost`, tambahkan catatan: `Upgrade lewat Windows Update butuh Windows 10 versi 2004 atau lebih baru. Dari Windows 7/8, yang bisa dilakukan adalah instalasi bersih.`

### 11.5 Rekomendasi distro (`src/lib/recommend.ts`, data di `src/data/distros.ts`)

Data syarat minimum (dicek 3 Des 2026):

| id | Nama tampil | Syarat minimum yang dipakai | Catatan |
|---|---|---|---|
| `mint-cinnamon` | Linux Mint (Cinnamon) | RAM 2 GB (disarankan 4 GB), disk 20 GB (disarankan 100 GB), 64-bit | Edisi utama, komunitas besar, ramah pemula |
| `mint-xfce` | Linux Mint (Xfce) | sama dengan Mint | Lebih ringan untuk laptop tua atau HDD |
| `zorin-core` | Zorin OS (Core) | CPU 1 GHz dual-core 64-bit, RAM 2 GB, disk 15 GB | Tampilan bisa dibuat mirip Windows |
| `zorin-lite` | Zorin OS (Lite) | anggap sama dengan Core untuk penyaringan | Berbasis Xfce. Seri 18 adalah Lite terakhir; didukung setidaknya sampai Juni 2029 |
| `ubuntu` | Ubuntu 26.04 LTS | CPU 2 GHz dual-core, **RAM 6 GB**, disk 25 GB | Syarat RAM naik dari 4 GB ke 6 GB di 26.04 |

Jangan menulis nomor versi Linux Mint atau Zorin di UI. Tulis "versi terbaru", lalu tautkan ke halaman unduhan resmi.

Aturan (`ram` = GB, `disk` = GB, `type` = ssd/hdd/emmc/unknown):
- Prosesor 32-bit (`32-bit OS, x86`) atau ARM → **daftar kosong** dengan `reason`: `Distro populer kini hanya tersedia untuk prosesor 64-bit x86.` / `Distro di sini dibuat untuk prosesor Intel/AMD, bukan ARM.`
- `ram ≥ 6` → `[mint-cinnamon, zorin-core, ubuntu]`
- `4 ≤ ram < 6` → `type === 'hdd'` ? `[mint-xfce, zorin-lite, mint-cinnamon]` : `[mint-cinnamon, zorin-core, mint-xfce]`
- `2 ≤ ram < 4` → `[mint-xfce, zorin-lite]`
- `ram < 2` → kosong, `reason`: `RAM di bawah syarat minimum distro umum (2 GB).`
- RAM tidak tahu → `[mint-xfce, mint-cinnamon, zorin-core]`, `reason`: `Pilihan aman saat RAM belum diketahui.`
- **Saring syarat disk:** buang Mint kalau disk < 20, Zorin kalau < 15, Ubuntu kalau < 25 atau RAM < 6.
- `prefersWindowsLook === true` → pindahkan Zorin pertama ke urutan teratas.
- Kalau `type === 'hdd'`, tambahkan saran: `Mengganti HDD dengan SSD adalah upgrade dengan dampak paling terasa untuk laptop lama.` (tanpa menyebut harga)

### 11.6 Urutan jalur di halaman hasil
```ts
type PathId = 'windows-11' | 'fix-firmware' | 'linux' | 'esu' | 'oper' | 'secure-11';
```
- `already-11` → `[secure-11]` (mengarah ke `/panduan/windows-11#setelah-upgrade`)
- `ready` → `[windows-11, linux (opsional, label "Kalau ingin mencoba sistem terbuka")]`
- `almost` → `[fix-firmware atau langkah fix terkait, windows-11, linux]`
- `check` → blok PC Health Check (12.3), lalu `[windows-11, linux, esu]` dengan label `tergantung hasil`
- `switch`:
  - default → `[linux, esu, oper]`
  - butuh aplikasi khusus Windows atau desain Adobe/CorelDRAW → `[esu, linux (catatan dual-boot), oper]`
  - daftar distro kosong → `[oper, esu]`
- **ESU tidak ditampilkan** kalau `windowsVersion === 'older'` (ESU butuh Windows 10 22H2).
- `pemula` + `convert-uefi` → beri label `Sebaiknya minta bantuan orang yang berpengalaman.`

---

## 12. Halaman `/hasil`

### 12.1 Header putusan (charcoal)
Stempel mono besar dengan bingkai 2px (warna sesuai status) dan teks:

| Verdict | Stempel | Kalimat |
|---|---|---|
| `ready` | `SIAP NAIK` | `Laptopmu memenuhi syarat Windows 11.` |
| `almost` | `HAMPIR SIAP` | `Ada {n} pengaturan yang perlu diubah dulu.` |
| `check` | `PERLU DIPASTIKAN` | `Ada {n} hal yang belum bisa kami pastikan.` |
| `switch` | `PINDAH JALUR` | `Laptopmu tidak bisa naik ke Windows 11, tapi belum waktunya dibuang.` |
| `already-11` | `SUDAH WINDOWS 11` | `Tinggal pastikan keamanannya.` |

Di sebelah kanan ada **InventoryTag** ringkasan: prosesor, RAM, penyimpanan, dan status (`DIOPER KE WINDOWS 11` / `DIOPER KE LINUX` / `TIDAK JADI LIMBAH` / `MENUNGGU KONFIRMASI`).

### 12.2 Lembar spesifikasi
Tabel kriteria (mono untuk nilai): `Kriteria | Jawabanmu | Syarat | Status | Penjelasan`. Chip status: `LULUS` (biru-300), `PERHATIAN` (amber), `PERLU DIUBAH` (amber), `TIDAK LULUS` (rust), `BELUM TAHU` (amber, ikon tanya). Di mobile, tabel berubah menjadi daftar.

### 12.3 Blok PC Health Check (khusus `check`)
`Satu langkah lagi: jalankan pemeriksa resmi Microsoft.` Langkahnya: unduh PC Health Check (`links.pcHealthCheck`) → buka → klik **Check now** di bagian Windows 11. Lalu tampilkan dua tombol: `Hasilnya: bisa naik` → putusan dihitung ulang dengan cpu = pass; `Hasilnya: tidak bisa` → cpu = fail. Simpan keputusan ini di state.

### 12.4 Jalur yang disarankan
Daftar bernomor bergaya lintasan (bukan kartu identik). Setiap jalur berisi nomor, judul, satu kalimat alasan, info biaya/waktu yang jujur (`Gratis · ±1–2 jam`), dan tombol `Buka panduan`. Untuk Linux, sub-daftar distro hasil 11.5 menampilkan nama, alasan singkat, dan syarat minimum.

### 12.5 Bagian bawah
- Ringkasan CIA tiga baris yang relevan dengan jalur teratas.
- `ShareBar`: `Salin tautan hasil` (hash `#r=` dari base64url JSON jawaban + versi skema; **hash tidak pernah dikirim ke server**), `Simpan sebagai PDF` (`window.print()` dengan stylesheet cetak: latar putih, teks hitam, tanpa grain/nav), `Ulangi pemeriksaan`.
- Catatan: `Hasil ini perkiraan berdasarkan jawabanmu. Pemeriksa resmi adalah aplikasi PC Health Check dari Microsoft.`
- Decode hash divalidasi dengan zod. Kalau tidak valid, tampilkan `Tautan hasil ini rusak atau sudah kedaluwarsa.` dan tombol ke `/cek`.

---

## 13. Panduan (isi final; struktur data di `features/guides/content/*.ts`)

Setiap langkah: `{ id, title, body (paragraf pendek), cia?: 'C'|'I'|'A', warning?, checklist?: boolean, videoKey?, links? }`. Langkah ber-`checklist` punya kotak centang yang disimpan di `localStorage` (`estafet:v1:guide:{slug}`), plus tombol `Reset centang`. Langkah ber-`cia` diberi tag mono `[C]`/`[I]`/`[A]` dengan tooltip penjelasan. Di atas tiap panduan: kotak hairline `Yang kamu butuhkan` + estimasi waktu.

### 13.1 `/panduan/windows-11` — Naik ke Windows 11
Butuh: charger, internet stabil, ±1–2 jam.
1. **Backup dulu** `[A]` ✓: `Salin Dokumen, Foto, dan file tugas ke flashdisk/hard disk eksternal atau penyimpanan cloud. Simpan di dua tempat berbeda kalau bisa.`
2. **Pastikan dengan PC Health Check** ✓ · video `pcHealthCheck`: `Unduh dari tautan resmi Microsoft, buka, lalu klik "Check now".`
3. **Siapkan laptop** ✓: `Colokkan charger. Kosongkan ruang penyimpanan secukupnya; Windows akan memberi tahu kalau ruangnya kurang.`
4. **Mulai upgrade** · video `win11Upgrade`: `Buka Settings › Update & Security › Windows Update, lalu klik "Check for updates". Kalau muncul tawaran Windows 11, klik "Download and install". Kalau tidak muncul, pakai Windows 11 Installation Assistant dari situs resmi Microsoft.` Catatan: `Upgrade lewat Windows Update butuh Windows 10 versi 2004 atau lebih baru.`
5. **Tunggu sampai selesai** ⚠ `Jangan matikan laptop saat proses berjalan. Laptop akan restart beberapa kali.`
6. **`id="setelah-upgrade"` Amankan setelah upgrade** (checklist):
   - `[I]` Jalankan Windows Update sampai tidak ada update tersisa.
   - `[C]` Aktifkan enkripsi perangkat (`Settings › Privacy & security › Device encryption`, atau BitLocker di edisi Pro) dan **simpan recovery key** di tempat aman.
   - `[C]` Pasang PIN Windows Hello dan aktifkan verifikasi dua langkah (2FA) di akun Microsoft, Google, dan email.
   - `[I]` Unduh aplikasi hanya dari situs resmi atau Microsoft Store.
   - `[A]` Atur backup otomatis (File History atau OneDrive).
7. **Ada masalah?**: `Dalam 10 hari pertama setelah upgrade, kamu bisa kembali ke Windows 10 lewat Settings › System › Recovery › Go back.`

### 13.2 `/panduan/siapkan-firmware` — TPM, Secure Boot, UEFI
Peringatan di atas: `Foto setiap layar pengaturan sebelum mengubah apa pun. Ubah hanya opsi yang disebut di sini.`
1. **Masuk ke pengaturan UEFI dari Windows** · video `enableTpm`: `Settings › Update & Security › Recovery › Advanced startup › Restart now → Troubleshoot › Advanced options › UEFI Firmware Settings › Restart.`
2. **Aktifkan TPM** `[C]`: `Cari opsi bernama "Intel PTT" / "Intel Platform Trust Technology" (Intel) atau "fTPM" / "AMD fTPM" (AMD), biasanya di menu Security atau Advanced. Ubah ke Enabled, lalu Save & Exit.` Setelah itu cek lagi dengan `tpm.msc`.
3. **TPM 1.2?**: `Beberapa laptop bisnis bisa memperbarui TPM 1.2 ke 2.0 lewat update firmware dari situs pabrikan. Cari model laptopmu di situs resmi pabrikannya.`
4. **Nyalakan Secure Boot** `[I]`: `Di menu Boot atau Security, ubah Secure Boot ke Enabled. Opsi ini hanya ada di mode UEFI.`
5. **Dari Legacy ke UEFI (lanjutan)** ⚠ `Backup dulu. Kalau BitLocker aktif, tangguhkan dulu. Untuk pemula, sebaiknya minta bantuan.` Isi: `Disk harus diubah dari MBR ke GPT dengan alat resmi Microsoft, MBR2GPT. Buka Command Prompt sebagai administrator, jalankan:` lalu blok kode `mbr2gpt /validate /allowFullOS` → kalau berhasil, `mbr2gpt /convert /allowFullOS`. `Setelah itu masuk ke pengaturan firmware dan ganti mode boot dari Legacy/CSM ke UEFI.` Jelaskan arti tiap bagian perintah dalam satu kalimat.
6. **Cek ulang**: tombol `Cek ulang di Estafet` (kembali ke `/cek` dengan jawaban lain dipertahankan).

### 13.3 `/panduan/linux?distro=…` — Pindah ke Linux
Header menampilkan distro terpilih (nama, alasan, syarat minimum, tautan unduhan resmi) + pemilih distro lain. Butuh: flashdisk ≥ 8 GB (**isinya akan terhapus**), hard disk eksternal untuk backup, ±2 jam.
1. **Backup & catat** `[A]` ✓: `Salin semua file penting. Ekspor bookmark browser atau login sinkronisasi browser. Catat aplikasi yang kamu pakai dan password Wi-Fi.`
2. **Cek enkripsi Windows** `[C][A]` ✓: `Kalau BitLocker/Device encryption aktif, simpan recovery key-nya dulu (lihat di akun Microsoft-mu). Tanpa kunci ini, data bisa terkunci saat partisi diubah.`
3. **Unduh ISO dari situs resmi** `[I]` ✓: tautan sesuai distro dari `links.ts`. `Jangan mengunduh dari situs pihak ketiga atau tautan di grup chat.`
4. **Cocokkan checksum** `[I]` ✓ · video `verifyChecksum`: `Buka Command Prompt, jalankan perintah berikut (ganti lokasi file), lalu cocokkan hasilnya dengan nilai SHA256 di situs resmi. Kalau berbeda satu karakter saja, jangan dipakai.` Blok kode: `certutil -hashfile "C:\Users\NAMAMU\Downloads\nama-file.iso" SHA256`. Jelaskan setiap bagian perintah.
5. **Buat flashdisk bootable** · video `bootableUsb`: `Pakai balenaEtcher (Flash from file → Select target → Flash) atau Rufus. Pastikan yang dipilih benar-benar flashdisk-mu.`
6. **Boot dari flashdisk**: `Cara paling mudah: Settings › Update & Security › Recovery › Advanced startup › Restart now › Use a device → pilih flashdisk. Atau tekan tombol menu boot saat laptop menyala:` tabel `Acer F12 · ASUS Esc · Dell F12 · HP Esc lalu F9 · Lenovo F12 atau Fn+F12 · MSI F11 · Toshiba F12`, dengan catatan `bisa berbeda per model`. Tambahan: `Distro di sini umumnya bisa boot dengan Secure Boot aktif. Kalau flashdisk tidak mau boot, coba nonaktifkan Secure Boot sementara.`
7. **Coba tanpa menginstal** ✓: `Pilih mode "coba" atau live. Periksa Wi-Fi, suara, touchpad, kamera, dan kecerahan layar sebelum memasang.`
8. **Instal** · video sesuai distro (`installMint` / `installZorin` / `installUbuntu`): dua pilihan dijelaskan jujur:
   - `Hapus disk dan instal`: paling sederhana untuk pemula; **semua isi disk terhapus**, jadi pastikan langkah 1 sudah selesai.
   - `Instal di samping Windows (dual-boot)`: Windows tetap ada. Sebelumnya matikan Fast Startup di Windows (`Control Panel › Power Options › Choose what the power buttons do › Change settings that are currently unavailable` → hapus centang `Turn on fast startup`).
   - `[C]` `Kalau penginstal menawarkan enkripsi disk (biasanya di "Advanced features"), aktifkan dan catat passphrase-nya. Kalau passphrase lupa, data tidak bisa dibuka. Ini pertukaran antara Kerahasiaan dan Ketersediaan.`
9. **Setelah terpasang** (checklist): `[I]` Jalankan pembaruan sistem sampai bersih · `[C]` Nyalakan firewall (Linux Mint: aplikasi Firewall Configuration) · `[A]` Atur snapshot/backup (Linux Mint: Timeshift sudah terpasang; distro lain: aplikasi Backups) · `[I]` Pasang aplikasi dari Software Manager/Software Center, bukan dari situs acak.
10. **Pengganti aplikasi** (tabel): Microsoft Office → LibreOffice (bawaan), ONLYOFFICE, atau Microsoft 365 versi web · Photoshop → GIMP, Krita · Illustrator/CorelDRAW → Inkscape · Browser → Firefox (bawaan) atau Chrome untuk Linux · WhatsApp → WhatsApp Web · Zoom → Zoom untuk Linux · VS Code → tersedia untuk Linux. Catatan jujur: `Aplikasi Adobe, CorelDRAW, dan banyak game dengan anti-cheat tidak berjalan di Linux.`

### 13.4 `/panduan/esu` — Jembatan sementara
Hitung mundur besar (mono): `{n} hari lagi menuju 12 Oktober 2027`, dihitung dari tanggal hari ini di perangkat pengguna. Kalimat: `ESU hanya memberi update keamanan. Tidak ada fitur baru. Ini menunda masalah, bukan menyelesaikannya.`
1. **Pastikan Windows 10 versi 22H2**: `Tekan Windows + R, ketik winver. Kalau belum 22H2, jalankan Windows Update dulu.` ESU berlaku untuk edisi Home, Pro, Pro Education, dan Workstations di perangkat pribadi (bukan perangkat kantor yang dikelola).
2. **Masuk dengan akun administrator dan akun Microsoft.**
3. **Daftar** · video `esuEnroll`: `Settings › Update & Security › Windows Update → klik "Enroll now". Kalau tautannya belum muncul, selesaikan semua update dulu. Ketersediaan dan pilihan pendaftaran bisa berbeda di tiap negara.`
4. **Pilih cara daftar**: `sinkronkan pengaturan dengan Windows Backup (tanpa biaya tambahan)`, `tukar 1.000 poin Microsoft Rewards`, atau `bayar sekali (sekitar US$30; harga lokal bisa berbeda)`. Satu lisensi berlaku untuk maksimal 10 perangkat.
5. **Rencanakan langkah berikutnya**: tombol `Unduh pengingat kalender (.ics)` (lihat 13.6) + tautan `Lihat jalur Linux` dan `Cek ulang laptopmu`.

### 13.5 `/panduan/oper` — Oper atau daur ulang dengan aman
1. **Backup** `[A]` ✓.
2. **Keluar dari semua akun** `[C]` ✓: `Logout dari browser, WhatsApp Desktop, dan aplikasi lain. Hapus laptop dari daftar perangkat di akun Microsoft (account.microsoft.com/devices) dan di pengaturan keamanan akun Google.`
3. **Hapus data dengan benar** `[C]` ✓ · video `resetPc`: `Settings › Update & Security › Recovery › Reset this PC › Get started › Remove everything. Di "Change settings", nyalakan "Clean data". Prosesnya bisa memakan beberapa jam, tapi data jauh lebih sulit dipulihkan orang lain.`
4. **Atau pasang Linux dulu** sebelum dioper: tautan ke panduan Linux (pilih "Hapus disk dan instal").
5. **Serahkan ke tangan yang tepat**: `Sekolah, komunitas, atau keluarga yang membutuhkan. Kalau benar-benar rusak, bawa ke titik pengumpulan limbah elektronik resmi di kotamu (tanyakan ke Dinas Lingkungan Hidup setempat). Jangan dibuang ke tempat sampah rumah tangga.`
6. ⚠ **Baterai menggembung**: `Jangan dicas atau ditekan. Bawa ke servis resmi atau titik pengumpulan limbah elektronik.`

### 13.6 Pengingat kalender (`src/lib/ics.ts`)
Buat file `.ics` di browser (Blob + unduh, tanpa server). Baris dipisah `\r\n`:
```
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Estafet//ID
CALSCALE:GREGORIAN
BEGIN:VEVENT
UID:esu-reminder-20270912@estafet
DTSTAMP:{UTC sekarang, format YYYYMMDDTHHMMSSZ}
DTSTART;VALUE=DATE:20270912
DTEND;VALUE=DATE:20270913
SUMMARY:Sebulan lagi ESU Windows 10 berakhir (12 Okt 2027)
DESCRIPTION:Siapkan pindah ke Windows 11 atau Linux. Panduan: {SITE_URL}/panduan/esu
END:VEVENT
END:VCALENDAR
```
Escape koma, titik koma, dan backslash di teks sesuai RFC 5545. Sertakan unit test.

---

## 14. Video YouTube di panduan

### 14.1 Data (`src/data/videos.json`)
```json
{
  "pcHealthCheck":  { "url": "", "title": "", "channel": "", "duration": "", "searchHint": "cara pakai PC Health Check cek Windows 11" },
  "win11Upgrade":   { "url": "", "title": "", "channel": "", "duration": "", "searchHint": "cara upgrade Windows 10 ke Windows 11 resmi" },
  "enableTpm":      { "url": "", "title": "", "channel": "", "duration": "", "searchHint": "cara mengaktifkan TPM 2.0 Intel PTT AMD fTPM di BIOS" },
  "esuEnroll":      { "url": "", "title": "", "channel": "", "duration": "", "searchHint": "cara daftar ESU Windows 10" },
  "verifyChecksum": { "url": "", "title": "", "channel": "", "duration": "", "searchHint": "cara cek SHA256 file ISO di Windows" },
  "bootableUsb":    { "url": "", "title": "", "channel": "", "duration": "", "searchHint": "cara membuat flashdisk bootable Linux balenaEtcher atau Rufus" },
  "installMint":    { "url": "", "title": "", "channel": "", "duration": "", "searchHint": "cara install Linux Mint" },
  "installZorin":   { "url": "", "title": "", "channel": "", "duration": "", "searchHint": "cara install Zorin OS 18" },
  "installUbuntu":  { "url": "", "title": "", "channel": "", "duration": "", "searchHint": "cara install Ubuntu 26.04" },
  "resetPc":        { "url": "", "title": "", "channel": "", "duration": "", "searchHint": "cara reset Windows 10 hapus semua data" }
}
```
**Biarkan `url` kosong. JANGAN mengisi URL atau ID video sendiri.** Tim akan mengisinya.

### 14.2 `src/lib/youtube.ts`
`extractYouTubeId(input)` menerima ID polos atau URL berbentuk `youtube.com/watch?v=`, `youtu.be/`, `youtube.com/shorts/`, `youtube.com/embed/`, `youtube-nocookie.com/embed/`. ID valid hanya jika cocok dengan `/^[A-Za-z0-9_-]{11}$/`. Selain itu kembalikan `null`. Sertakan unit test.

### 14.3 Komponen `YouTubeEmbed`
- **Facade tanpa request ke Google sebelum diklik:** jangan memuat thumbnail dari `i.ytimg.com`. Tampilkan poster buatan sendiri (charcoal, label mono `VIDEO TUTORIAL`, judul, channel, durasi, tombol play) dengan catatan kecil `Video dimuat dari YouTube setelah kamu menekan putar.`
- Setelah diklik: `<iframe src="https://www.youtube-nocookie.com/embed/{id}?autoplay=1&rel=0" title="{judul}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy" />`. **Jangan memakai `referrerPolicy="no-referrer"`**, karena YouTube bisa menolak memutar embed tanpa referrer.
- Ada tautan kecil `Buka di YouTube ↗`.
- Jika `url` kosong atau tidak valid: di **development** tampilkan kotak putus-putus `Slot video "{key}" belum diisi — cari: {searchHint}`; di **production** jangan render apa pun (langkah panduan tetap utuh).
- `scripts/check-videos.mjs` membaca `videos.json` dan mencetak slot yang kosong atau ID-nya tidak valid. Exit code 0 (hanya informasi).

---

## 15. Data, tautan, dan sumber

### 15.1 `src/data/links.ts` (satu-satunya tempat URL eksternal)
```ts
export const links = {
  win11Specs:        'https://www.microsoft.com/windows/windows-11-specifications',
  win11Requirements: 'https://learn.microsoft.com/windows/whats-new/windows-11-requirements',
  intelCpuList:      'https://learn.microsoft.com/windows-hardware/design/minimum/supported/windows-11-supported-intel-processors',
  amdCpuList:        'https://learn.microsoft.com/en-us/windows-hardware/design/minimum/supported/windows-11-supported-amd-processors',
  pcHealthCheck:     'https://aka.ms/GetPCHealthCheckApp',
  win11Download:     'https://www.microsoft.com/software-download/windows11',
  esuSupport:        'https://support.microsoft.com/en-us/windows/windows-10-consumer-extended-security-updates-esu-program-33e17de9-36b3-43bb-874d-6c53d2e4bf42',
  msDevices:         'https://account.microsoft.com/devices',
  mintDownload:      'https://linuxmint.com/download.php',
  zorinDownload:     'https://zorin.com/os/download/',
  zorinLite:         'https://help.zorin.com/docs/getting-started/getting-zorin-os-lite/',
  zorinRequirements: 'https://help.zorin.com/docs/getting-started/system-requirements',
  ubuntuDownload:    'https://ubuntu.com/download/desktop',
  balenaEtcher:      'https://etcher.balena.io',
  rufus:             'https://rufus.ie',
  endOf10:           'https://endof10.org',
} as const;
```
Semua tautan eksternal dirender lewat komponen `ExternalLink` (`target="_blank"`, `rel="noopener noreferrer"`, ikon ↗, `aria-label` yang menyebut "membuka tab baru").

### 15.2 `src/data/sources.ts` (sumber angka di landing page; nomor = catatan kaki)
1. US PIRG — perkiraan hingga 400 juta komputer & temuan 43%: `https://pirg.org/articles/r-i-p-windows-10-and-hundreds-of-millions-of-pcs-that-depended-on-it/`
2. ITPro (Canalys) — perkiraan 240 juta perangkat: `https://www.itpro.com/software/windows/windows-10-end-of-life-could-prompt-torrent-of-e-waste-as-240-million-devices-set-for-scrapheap`
3. ExtremeTech via Yahoo — 1,54 miliar kg e-waste: `https://tech.yahoo.com/computing/articles/loss-windows-10-support-could-170044769.html`
4. Microsoft — program ESU konsumen (diperpanjang sampai 12 Oktober 2027): `links.esuSupport`
5. heise — penghematan ±15 juta euro Schleswig-Holstein: `https://heise.de/-11105459`
6. Irish Times — kendala migrasi email Schleswig-Holstein: `https://www.irishtimes.com/business/2026/04/04/inside-the-german-state-trying-to-break-free-from-microsoft/`
7. End of 10 — kampanye migrasi ke Linux: `links.endOf10`

### 15.3 `src/data/site.ts`
```ts
export const site = {
  name: 'Estafet',
  slogan: 'Pass the baton, keep it on.',
  closingLine: 'Another lap, not the scrap.',
  url: 'https://estafet.vercel.app', // TODO(tim): ganti dengan URL final
  course: '',      // TODO(tim): nama mata kuliah
  group: '',       // TODO(tim): nama/nomor kelompok
  members: [] as string[], // TODO(tim): nama anggota
  photoCredits: [] as { file: string; author: string; source: string; license: string }[],
  checkedAt: '3 Desember 2026',
} as const;
```
Field kosong dirender sebagai `—`, bukan teks contoh.

---

## 16. Privasi, aksesibilitas, performa

**Privasi (sekaligus materi Modul 13.3):**
- Tanpa cookie, analytics, atau pixel. Font self-hosted. YouTube memakai facade + `youtube-nocookie`.
- Jawaban wizard ada di `sessionStorage`. Centang panduan ada di `localStorage`. Semua akses storage dibungkus try/catch (bisa gagal di mode privat).
- Halaman `/tentang` punya bagian **"Privasi by design di Estafet"** yang menjelaskan semua poin di atas dalam bahasa awam.

**Aksesibilitas (WCAG 2.1 AA):**
- Landmark semantik, tautan "Lewati ke konten", satu `h1` per halaman, urutan heading benar.
- Fokus terlihat: outline 2px `blue-300` (di atas gelap) / `blue-700` (di atas sand), offset 2px.
- Chip pilihan memakai pola radio group/checkbox (`role`, `aria-checked`, navigasi panah).
- `<Term>` bisa dibuka dengan keyboard dan ditutup dengan Esc.
- Semua pasangan warna mengikuti 5.1. Tulis test kecil `contrast.test.ts` yang menghitung rasio WCAG untuk pasangan token yang dipakai dan memastikan ≥ 4.5 (teks normal).
- Video punya transkrip; player punya kontrol.

**Performa:**
- Chunk JS awal landing (tanpa Remotion) ≤ ±200 KB gzip. Remotion hanya dimuat saat tombol play diklik.
- Gambar: AVIF/WebP, atribut `width`/`height`, `loading="lazy"` kecuali hero.
- Target Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.

**SEO & meta:** `<title>Estafet — Cek laptop Windows 10 sebelum dibuang</title>`, meta description Indonesia, Open Graph memakai `/og.png`, `favicon.svg`.

---

## 17. Pengujian

### 17.1 `cpu.test.ts`: setiap baris wajib lulus

| Input | status | catatan |
|---|---|---|
| `Intel(R) Core(TM) i5-7200U CPU @ 2.50GHz` | unsupported | gen 7 |
| `Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz` | supported | gen 8 |
| `Intel(R) Core(TM) i3-1005G1 CPU @ 1.20GHz` | supported | gen 10 |
| `11th Gen Intel(R) Core(TM) i5-1135G7 @ 2.40GHz` | supported | gen 11 |
| `12th Gen Intel(R) Core(TM) i5-1235U` | supported | gen 12 |
| `13th Gen Intel(R) Core(TM) i7-13700H` | supported | gen 13 |
| `Intel(R) Core(TM) i7-10510U CPU @ 1.80GHz` | supported | gen 10 |
| `Intel(R) Core(TM) i7-4510U CPU @ 2.00GHz` | unsupported | gen 4 |
| `Intel(R) Core(TM) i5-2410M CPU @ 2.30GHz` | unsupported | gen 2 |
| `Intel(R) Core(TM) i5 CPU       M 520  @ 2.40GHz` | unsupported | gen 1 |
| `i5 7200u` | unsupported | input longgar |
| `Intel(R) Core(TM) m3-7Y30 CPU @ 1.00GHz` | unsupported | Core m gen 7 |
| `Intel(R) Core(TM) m3-8100Y CPU @ 1.10GHz` | supported | Core m gen 8 |
| `Intel(R) Core(TM) Ultra 5 125U` | supported | |
| `Intel(R) Core(TM) 5 120U` | supported | |
| `Intel(R) N100` | supported | |
| `Intel(R) Celeron(R) N4020 CPU @ 1.10GHz` | uncertain | hint likely-yes |
| `Intel(R) Celeron(R) CPU N3350 @ 1.10GHz` | uncertain | hint likely-no |
| `Intel(R) Pentium(R) Silver N6000 @ 1.10GHz` | uncertain | hint likely-yes |
| `Intel(R) Atom(TM) x5-Z8350 CPU @ 1.44GHz` | unsupported | |
| `AMD Ryzen 5 3500U with Radeon Vega Mobile Gfx` | supported | |
| `AMD Ryzen 3 3250U with Radeon Graphics` | supported | |
| `AMD Ryzen 5 2500U with Radeon Vega Mobile Gfx` | unsupported | Raven Ridge |
| `AMD Ryzen 3 2200G with Radeon Vega Graphics` | unsupported | Raven Ridge |
| `AMD Ryzen 5 2600 Six-Core Processor` | supported | Zen+ |
| `AMD Ryzen 7 1700 Eight-Core Processor` | unsupported | Zen 1 |
| `AMD Ryzen 5 PRO 3500U w/ Radeon Vega Mobile Gfx` | supported | PRO |
| `AMD Ryzen 7 7735HS with Radeon Graphics` | supported | |
| `AMD Ryzen AI 9 HX 370 w/ Radeon 890M` | supported | |
| `AMD A9-9425 RADEON R5, 5 COMPUTE CORES 2C+3G` | unsupported | |
| `AMD E2-9000e RADEON R2, 4 COMPUTE CORES 2C+2G` | unsupported | |
| `AMD Athlon Silver 3050U with Radeon Graphics` | uncertain | |
| `Snapdragon (TM) 7c @ 2.40 GHz` | supported | |
| `` (kosong) | unrecognized | |
| `prosesor biasa` | unrecognized | |

### 17.2 `verdict.test.ts`
| Skenario | Harus menghasilkan |
|---|---|
| i5-8250U, RAM 8, 256 SSD, TPM 2.0, UEFI+On, 64-bit, Win10 | `ready` |
| i5-8250U, RAM 4, sisanya sama | `ready` + ram `warn` |
| i5-8250U, TPM not-found, sisanya lulus | `almost`, fix `enable-tpm` |
| i5-8250U, BIOS Legacy, sisanya lulus | `almost`, fix `convert-uefi` |
| i5-8250U, `32-bit OS, x64`, sisanya lulus | `almost`, fix `clean-install-64` |
| i5-8250U, RAM 2, sisanya lulus | `almost`, fix `add-ram` |
| i5-7200U, RAM 4, HDD 500, TPM 2.0, UEFI+On, 64-bit | `switch` |
| Celeron N4020, RAM 4, 64 eMMC, TPM 2.0, UEFI+On, 64-bit | `check` (cpu unknown, hint likely-yes) |
| Celeron N4020, 32 eMMC, sisanya lulus | `switch` (fail mengalahkan unknown) |
| Celeron N4020, TPM not-found, sisanya lulus | `check` (bukan `switch`; tpm `fixable`, cpu `unknown`) |
| apa saja + windowsVersion `11` | `already-11` |
| Ryzen 5 2500U, sisanya lulus | `switch` |
| UEFI + Secure Boot `Off`, sisanya lulus | `ready` + tip `enable-secure-boot` |

### 17.3 `recommend.test.ts`
- RAM 4, HDD 500 → `[mint-xfce, zorin-lite, mint-cinnamon]` + saran SSD
- RAM 4, SSD 256, `prefersWindowsLook` → urutan pertama `zorin-core`
- RAM 8, SSD 256 → berisi `ubuntu`
- RAM 4, SSD 256 → **tidak** berisi `ubuntu`
- RAM 1 → kosong + reason
- `32-bit OS, x86` → kosong + reason
- Disk 16 → tidak berisi Mint maupun Ubuntu
- **Contoh hero** (i5-7200U, RAM 4, HDD) → putusan `switch` dan distro pertama `mint-xfce`; harus cocok dengan InventoryTag di hero

### 17.4 Test lain
- `windowsFromPlatformVersion`: `"15.0.0"`→`11`, `"13.0.0"`→`11`, `"10.0.0"`→`10`, `"1.0.0"`→`10`, `"0.3.0"`→`older`, `"0.0.0"`→`older`
- `extractYouTubeId`: semua format di 14.2 + input tidak valid → `null`
- `share.ts`: encode→decode identik; input rusak → error tertangani
- `ics.ts`: mengandung `DTSTART;VALUE=DATE:20270912` dan memakai `\r\n`
- `countdown.ts`: dari 2026-12-03 ke 2027-10-12 = 313 hari
- `timing.ts`: total frame = 2700
- `contrast.test.ts`: lihat Bagian 16

### 17.5 QA manual sebelum dinyatakan selesai
- [ ] Wizard bisa diselesaikan hanya dengan keyboard
- [ ] Semua jalur hasil (5 verdict) pernah dicoba dan tautan panduannya benar
- [ ] Tampilan 360px, 768px, 1280px, 1920px tidak ada yang pecah
- [ ] `prefers-reduced-motion` dihormati
- [ ] Cetak/PDF halaman hasil rapi
- [ ] Chunk awal tidak memuat Remotion (cek output build)
- [ ] `npm run video:studio` → tiap adegan dicek; `npm run video:og` menghasilkan `public/og.png`
- [ ] Tidak ada satu pun item daftar larangan 5.6
- [ ] Semua tautan di `links.ts` dan `sources.ts` diklik manual oleh tim (catat di README)
- [ ] `npm run check:videos` dijalankan; slot kosong dicatat untuk tim

---

## 18. Deploy

`vercel.json`:
```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```
README berisi: cara menjalankan, cara mengisi `videos.json` dan `site.ts`, cara menambah foto beserta kreditnya, cara render video (`npm run video:render`, butuh internet saat pertama kali karena Remotion mengunduh browser headless), cara deploy ke Vercel, dan bagian **Lisensi** (Remotion: gratis untuk perorangan dan tim maksimal 3 orang; font: SIL Open Font License).

---

## 19. Urutan kerja dan definisi selesai

| Fase | Pekerjaan | Selesai jika |
|---|---|---|
| 1 | Scaffold Vite + TS strict, Tailwind v4, token 5.1, font, router, PageShell (nav, footer, grain, skip link), halaman kosong untuk semua route, `vercel.json` | build lulus, semua route terbuka |
| 2 | `lib/*` + `data/*` + semua unit test Bagian 17.1–17.4 | **semua test hijau** |
| 3 | Wizard `/cek` (Bagian 9) + deteksi (Bagian 10) | keyboard-only lancar, state tersimpan |
| 4 | Halaman `/hasil` (Bagian 12) | 5 verdict tampil benar, share link & print berfungsi |
| 5 | Panduan (Bagian 13) + `YouTubeEmbed` (Bagian 14) + `ics` | semua panduan terbuka, checklist tersimpan, slot video kosong tertangani |
| 6 | Landing page (Bagian 7) | sesuai teks & design system, lolos daftar larangan |
| 7 | Video Remotion (Bagian 8) + lazy player + transkrip + OgImage | studio berjalan, total 2700 frame, chunk awal bersih |
| 8 | `/tentang`, 404, SEO, aksesibilitas, performa, README, QA 17.5 | semua centang QA terpenuhi |

Setelah fase 8, tulis laporan akhir:
1. ringkasan yang dibangun;
2. daftar `TODO(tim)` yang tersisa (site.ts, videos.json, foto);
3. hasil `npm run test` dan `npm run build`;
4. hal yang sengaja tidak dikerjakan beserta alasannya.

---

## 20. Ringkasan larangan (baca ulang sebelum setiap commit)

- Tidak mengarang: ID YouTube, nama tim, testimoni, statistik, URL, nomor versi distro.
- Tidak ada: backend, login, cookie, tracker, Google Fonts CDN, thumbnail YouTube sebelum klik.
- Tidak ada: gradien ungu, glassmorphism, emoji, ikon library, grid 3 kartu berikon, font Inter/Poppins.
- Tidak menyarankan bypass syarat Windows 11.
- Tidak ada CSS animation di komponen Remotion; semua animasi berbasis frame.
- Tidak memakai biru `#2F6BFF` untuk teks kecil; tidak menaruh teks selain putih di atas biru.
- Tidak menyatakan "pasti" untuk CPU berstatus `uncertain`; arahkan ke PC Health Check.
