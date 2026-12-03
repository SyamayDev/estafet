# FAKTA — Laporan Akhir Proyek Estafet

Daftar fakta yang boleh dipakai di laporan, beserta asalnya. Laporan hanya memuat fakta dari daftar ini.
Tanggal pemeriksaan: 3 Desember 2026.

## A. Identitas (sumber: PROMPT_LAPORAN.md Bagian 1, dikoreksi pengguna)

| Fakta | Asal |
|---|---|
| Mata kuliah Pengantar Ilmu Komputer; dosen Herriyance, S.T., M.Kom. (NIP 198010242010121002) | PROMPT_LAPORAN.md §1 |
| Program Studi S1 Ilmu Komputer, Fakultas Ilmu Komputer dan Teknologi Informasi, Universitas Sumatera Utara, Medan, 2026 | PROMPT_LAPORAN.md §1 |
| Kelompok 6, delapan anggota (urutan tetap) | PROMPT_LAPORAN.md §1 |
| NIM Glen Neal = **261401114** (bukan 2611401114) | Jawaban pengguna di chat, 3 Des 2026 |
| Judul: "Estafet: Sistem Web Pemeriksa Kelayakan Windows 11 dan Pemandu Migrasi Sistem Operasi untuk Keamanan Informasi dan Pengurangan Limbah Elektronik" | PROMPT_LAPORAN.md §1 (CLAUDE.md tidak punya judul resmi) |

## B. Studi kasus asal (sumber: pesan pengguna, 3 Des 2026)

| Fakta | Asal |
|---|---|
| Kelompok 3: video animasi pembelajaran Modul 12 (CIA Triad) dengan studi kasus seorang mahasiswa yang khawatir akan keamanan digitalnya; judul belum ditetapkan | Pesan pengguna |
| Kelompok 4: studi kasus "Berakhirnya Dukungan Windows 10" (keberlanjutan ekologis & kedaulatan digital, Okt 2025): jejak fisik/e-waste, ketergantungan vendor, green computing & standar terbuka; contoh Schleswig-Holstein dan Tiongkok | Teks studi kasus yang ditempel pengguna |
| Studi kasus Kelompok 4 menulis "sekitar 1,7 juta ton"; konversi 1,54 miliar kg yang benar = ±1,54 juta ton metrik | Teks studi kasus + PROMPT_LAPORAN §8.2 |
| Materi Modul 13 (penulis berkas: Herriyance; dibuat 27 Nov 2026): 4 objektif; poin 3 Privacy by Design & Defense in Depth; poin 4 jejak fisik, vendor lock-in, green computing, keterbukaan standar; contoh kasus 4 (model berat vs solusi tepat guna) | `13-Dampak Sosial  Ketahanan Informasi.pdf` hlm. 2, 7, 9, 10; metadata PDF |

## C. Fakta dari kode (bukti fitur)

| Fakta | Asal |
|---|---|
| Stack: React 19.3.1, React Router 7.18.7, Vite 8.4.1, TypeScript 5.9.3 (strict), Tailwind CSS 4.3.5, Remotion 4.0.548 (remotion, @remotion/player, @remotion/cli versi sama), Zod 4.6.7, Vitest 4.1.12, Fontsource 5.3.0 | `package.json`, `node_modules/*/package.json` |
| Deploy target Vercel, rewrite SPA | `vercel.json` |
| Rute: `/`, `/cek`, `/hasil`, `/panduan`, `/panduan/:slug` (windows-11, siapkan-firmware, linux, esu, oper), `/tentang`, `*` (404 "Jalur ini buntu.") | `src/App.tsx`, `src/features/guides/content/index.ts` |
| Halaman `/panduan` (daftar panduan) ditambahkan di luar peta halaman CLAUDE.md | `src/pages/GuidesIndex.tsx` |
| Wizard 8 langkah + ringkasan; jawaban di sessionStorage `estafet:v1:answers`; setiap langkah punya "Tidak tahu"; Enter = lanjut; fokus ke judul tiap ganti langkah | `src/features/check/*`, `src/pages/Check.tsx` |
| Deteksi: Client Hints (platformVersion ≥13 → 11; 1–10 → 10; 0 → 7/8), UA `Windows NT 10.0` → ambigu, `hardwareConcurrency`, `deviceMemory` hanya hint; tanpa fingerprinting | `src/lib/detect.ts` |
| Parser CPU 13 aturan berurutan; status supported/unsupported/uncertain/unrecognized | `src/lib/cpu.ts` |
| Kriteria cpu, ram, storage, tpm, firmware, systemType; status pass/warn/fixable/fail/unknown | `src/lib/verdict.ts` |
| Putusan: already-11 → switch (ada fail) → check (ada unknown) → almost (ada fixable) → ready | `src/lib/verdict.ts` → `evaluate` |
| Hasil PC Health Check (bisa/tidak) menimpa status CPU (pass/fail) | `src/lib/verdict.ts` → `cpuCriterion`, `src/features/result/HealthCheckBlock.tsx` |
| Rekomendasi distro & urutan jalur | `src/lib/recommend.ts`, `src/data/distros.ts` |
| Share link: hash `#r=` base64url JSON + versi skema 1, divalidasi Zod | `src/lib/share.ts` |
| Pengingat `.ics` 12 Sep 2027 (sebulan sebelum ESU berakhir), escape & lipat baris RFC 5545 | `src/lib/ics.ts` |
| Hitung mundur ke 12 Okt 2027 dari tanggal perangkat | `src/lib/countdown.ts` |
| YouTube: facade tanpa request sebelum klik, `youtube-nocookie.com`, slot kosong tidak dirender di production; 10 slot semuanya kosong | `src/components/youtube/YouTubeEmbed.tsx`, `src/data/videos.json`, `laporan/bukti/check-videos.txt` |
| Panduan: 5 panduan, centang di localStorage `estafet:v1:guide:{slug}`, tag [C]/[I]/[A] | `src/features/guides/*` |
| Palet: Charcoal #1E1E1C, Sand #D8CBB3, Electric Blue #2F6BFF + turunan; font IBM Plex Sans/Mono, Instrument Serif (self-hosted) | `src/styles/index.css`, `src/styles/fonts.ts` |
| Kontras putih di atas #2F6BFF = 4,498:1 (< 4,5:1), jadi tombol & bar pengumuman memakai blue-600 #1F55E0 (≈6,1:1) | `src/lib/contrast.test.ts`, `README.md` |
| Video: 1920×1080, 30 fps, 2700 frame (90 detik), 8 adegan (S1Date 150, S2Raka 240, S3Fork 300, S4Numbers 300, S5Cia 720, S6Estafet 240, S7How 540, S8Cta 210) | `src/video/timing.ts`, `src/video/scenes/*` |
| Still OgImage 1200×630 dirender ke `public/og.png`; MP4 dirender ke `public/video/estafet-explainer.mp4` (3,85 MB) | `npm run video:og`, `npm run video:render` |
| Player Remotion dimuat lazy (chunk `ExplainerPlayer`), `acknowledgeRemotionLicense` | `src/components/video/*` |
| Tim di situs: nama saja (NIM tidak ditampilkan) | `src/data/site.ts` |
| URL situs masih placeholder `estafet.vercel.app` (TODO tim) | `src/data/site.ts` |

## D. Hasil yang dijalankan sendiri (3 Des 2026)

| Fakta | Asal |
|---|---|
| `npm run typecheck` exit 0 | `laporan/bukti/typecheck.txt` |
| `npm run test`: 5 berkas test, 140 test, 140 lulus (cpu 41, verdict 20, recommend 16, contrast 28, misc 35) | `laporan/bukti/test.txt` |
| `npm run build` exit 0; chunk awal `index-*.js` 305,55 kB (97,53 kB gzip); `ExplainerPlayer-*.js` 393,77 kB (121,09 kB gzip); CSS 49,42 kB (9,35 kB gzip) | `laporan/bukti/build.txt` |
| Chunk awal berisi 0 string "remotion"; chunk ExplainerPlayer baru diminta setelah tombol putar ditekan | pemeriksaan `grep` + `laporan/tools/qa-misc.mjs` |
| Pengujian skenario Playwright 1.65.2: 30 skenario, 30 sesuai (14 wizard/hasil, 11 panduan/rute/privasi, 5 tata letak/a11y/video) | `laporan/tools/qa-results*.json` |
| Tidak ada scroll horizontal di 11 halaman × 4 lebar (360/768/1280/1920) | `qa-results-misc.json` |
| Hanya host localhost yang diminta selama pengujian panduan & rute; 0 cookie; 0 error console | `qa-results-guides.json`, `qa-results.json` |
| Lighthouse **tidak** dijalankan | — |
| Remotion Studio tidak dibuka; pemeriksaan adegan lewat render still | `laporan/tools/video-stills.mjs` |

## E. Pustaka yang terverifikasi (dibuka 3 Des 2026)

| Sumber | Data terverifikasi | Cara |
|---|---|---|
| Microsoft Learn, "Windows 11 requirements" (ms.date 14 Jul 2026) | syarat CPU/RAM/storage/UEFI/TPM/DirectX/720p; upgrade dari Win10 2004+; Home butuh internet & akun Microsoft | web-fetch |
| Microsoft, "Windows 11 Specs and System Requirements" (t.t.) | syarat sama; "Support for Windows 10 ended on 14 October, 2025" | web-fetch |
| Microsoft Learn, "Windows 11 supported Intel processors" (ms.date 16 Okt 2025) | daftar mulai 8th Gen; generasi berikutnya dianggap didukung | web-fetch |
| Microsoft, "Windows 10 Consumer Extended Security Updates (ESU)" (t.t.; URL support lama dialihkan ke microsoft.com/windows/extended-security-updates) | berakhir 14 Okt 2025; ESU sampai 12 Okt 2027; 3 cara daftar; 10 perangkat; 22H2; edisi | web-fetch |
| Kelly, R. (21 Des 2023), ITPro | Canalys: hingga 240 juta PC | web-fetch |
| Speed, R. (27 Okt 2023), The Register, "PIRG petitions Microsoft to extend the life of Windows 10" | "400 million PCs can't make the jump to Windows 11" | web-fetch |
| Mahiques, R. (8 Okt 2025), SUSE | pilihan ESU atau refresh hardware | web-fetch |
| Garn, D. (18 Mar 2026), TechTarget | End of 10 mendorong migrasi ke Linux | web-fetch |
| DeMaio, D. (15 Sep 2025), openSUSE News | Linux memperpanjang umur hardware & mengurangi e-waste | web-fetch |
| End of 10 (t.t.), endof10.org | ajakan memasang Linux di komputer pasca-2010 | web-fetch |
| Krempl, S. (7 Des 2025), heise online | hemat >15 juta euro lisensi (proyeksi tahun berikutnya) | web-fetch |
| Pitel, L. (4 Apr 2026), The Irish Times | 44.000 akun, ±110 juta item; email salah kotak; sebagian hakim & polisi tidak menerima email; €15 juta | web-fetch |
| Nextcloud (2026), "From dependency to sovereignty" (PDF, dibuat 29 Okt 2026) | €15 juta hemat 2025; 44.000 mailbox; ±30.000 pegawai; kutipan CLOUD Act | PDF dibaca |
| Slashdot (21 Agu 2026), "China Joins Europe In Scrapping Windows For Linux" | laporan Bloomberg (via ZDNet) soal instansi pemerintah Tiongkok; belum dikonfirmasi resmi | web-fetch |
| Canonical (23 Apr 2026), Ubuntu 26.04 LTS release notes | 2 GHz dual-core, RAM 6 GB, 25 GB | web-fetch |
| Clem (20 Des 2025), Linux Mint Blog, "Linux Mint 22.3 "Zena" – BETA Release" | RAM 2 GB (4 GB disarankan), disk 20 GB (100 GB disarankan) | web-fetch |
| Zorin Group (2026), System Requirements; Getting Zorin OS Lite | Core: 1 GHz dual-core 64-bit, RAM 2 GB, 15 GB; Lite didukung setidaknya sampai Juni 2029 | web-fetch |
| Nieles, Dempsey, & Pillitteri (2017), NIST SP 800-12 Rev. 1, doi 10.6028/NIST.SP.800-12r1 | definisi confidentiality, integrity, availability | CSRC + PDF dibaca |
| Anderson (2020), Security Engineering 3rd ed., Wiley | judul, edisi, tahun, penerbit | Wiley |
| Strubell, Ganesh, & McCallum (2020), AAAI 34(09), 13693–13696, doi 10.1609/aaai.v34i09.7123 | metadata | mlanthology.org |
| W3C (2025), WCAG 2.1 (Recommendation 6 Mei 2025) | SC 1.4.3: 4,5:1; teks besar 3:1 | web-fetch |
| Desruisseaux (Ed.) (2009), RFC 5545 | format iCalendar | web-fetch |
| Remotion AG (t.t.), Licensing | gratis untuk perorangan & perusahaan hingga 3 orang; selain itu Company License | web-fetch |
| Vite, TypeScript, Tailwind CSS, Vitest, Playwright (dokumentasi resmi, t.t.) | deskripsi singkat alat | web-fetch |
| Herriyance (2026), Modul 13 (PDF di repo) | materi Modul 13 | dibaca langsung |

## F. Sumber yang TIDAK dipakai (gagal diverifikasi) → lihat CATATAN_KEKURANGAN.md
US PIRG (403), ExtremeTech via Yahoo (403; extremetech.com memblokir perayap), ACM Code of Ethics (403), Cavoukian PbD (404/403),
Friedman & Hendry (403), react.dev (404), remotion.dev/docs (404).
