# Estafet

*Pass the baton, keep it on.*

Estafet adalah web statis untuk memeriksa apakah laptop Windows 10 layak naik ke Windows 11. Kalau tidak layak,
Estafet menyarankan sistem pengganti dan memandu migrasinya. Tanpa backend, tanpa login, tanpa cookie, tanpa pelacak.
Semua pemrosesan terjadi di browser.

Proyek akhir mata kuliah Pengantar Ilmu Komputer, Kelompok 6, Program Studi S1 Ilmu Komputer, Fakultas Ilmu Komputer
dan Teknologi Informasi, Universitas Sumatera Utara. Gabungan studi kasus Kelompok 3 (video animasi CIA Triad) dan
Kelompok 4 (berakhirnya dukungan Windows 10).

## Menjalankan

Butuh Node.js 20.19+ (dikembangkan dengan Node 22).

```bash
npm install
npm run dev          # server pengembangan di http://localhost:5173
npm run typecheck    # TypeScript strict
npm run test         # unit test (Vitest)
npm run build        # build produksi ke dist/
npm run preview      # menyajikan dist/ secara lokal
```

## Struktur singkat

| Folder | Isi |
|---|---|
| `src/lib/` | Logika murni: deteksi browser, parser CPU, mesin keputusan, rekomendasi distro, share link, `.ics`, hitung mundur |
| `src/data/` | `links.ts` (semua URL eksternal), `sources.ts`, `distros.ts`, `site.ts`, `videos.json` |
| `src/features/` | Wizard `/cek`, halaman hasil, isi panduan, section landing |
| `src/video/` | Proyek Remotion: komposisi `EstafetExplainer` (2700 frame) dan still `OgImage` |
| `scripts/check-videos.mjs` | Mencetak slot video YouTube yang masih kosong |

## Mengisi `site.ts`

`src/data/site.ts` berisi nama mata kuliah, kelompok, dan anggota (sudah diisi). Yang masih perlu diganti:

- `url`: masih `https://estafet.vercel.app` (bertanda `TODO(tim)`). Ganti dengan URL final setelah deploy. URL ini
  tampil di adegan terakhir video dan di file pengingat `.ics`.

Field yang dikosongkan akan tampil sebagai `—`, bukan teks contoh.

## Mengisi `videos.json`

Semua slot di `src/data/videos.json` sengaja kosong. Untuk mengisi satu slot:

1. Cari video dengan kata kunci di `searchHint`.
2. Isi `url` (format `youtube.com/watch?v=`, `youtu.be/`, `shorts/`, `embed/`, atau ID 11 karakter), `title`,
   `channel`, dan `duration`.
3. Jalankan `npm run check:videos` untuk memastikan ID-nya valid.

Slot kosong tampil sebagai kotak putus-putus di mode development dan tidak dirender sama sekali di production.
Video baru dimuat dari `youtube-nocookie.com` setelah pengguna menekan putar.

## Menambah foto hero

Tanpa foto, hero memakai ilustrasi garis SVG. Untuk memakai foto:

1. Simpan foto berlisensi bebas (Unsplash, Pexels, atau Wikimedia Commons dengan atribusi) sebagai
   `public/images/hero-ewaste.avif` (atau `.webp` / `.jpg`).
2. Tambahkan kreditnya di `src/data/site.ts → photoCredits` (`file`, `author`, `source`, `license`). Kredit tampil di footer.
3. Build ulang. Foto dideteksi saat build lewat `import.meta.glob`, lalu ditampilkan hitam-putih.

## Video (Remotion)

```bash
npm run video:studio   # Remotion Studio untuk melihat tiap adegan
npm run video:render   # render MP4 ke public/video/estafet-explainer.mp4
npm run video:og       # render public/og.png (1200×630)
```

Render pertama butuh internet karena Remotion mengunduh browser headless. Kalau
`public/video/estafet-explainer.mp4` ada saat build, landing page menampilkan tautan "Unduh MP4".

Di landing page, `@remotion/player` dan komposisi video baru dimuat setelah tombol putar ditekan, jadi tidak masuk
chunk awal.

## Deploy ke Vercel

1. Push repo ke GitHub.
2. Di Vercel, pilih *Add New → Project*, impor repo. Framework preset: Vite. Build command `npm run build`, output `dist`.
3. `vercel.json` sudah berisi rewrite SPA supaya rute seperti `/cek` dan `/panduan/linux` bisa dibuka langsung.
4. Setelah dapat URL final, ganti `site.url`, jalankan `npm run video:og`, lalu deploy ulang.

## Catatan desain: kontras Electric Blue

Spesifikasi menyebut putih di atas `#2F6BFF` "pas 4.5:1". Perhitungan WCAG memberi **4,498:1**, sedikit di bawah
ambang 4,5:1 untuk teks normal (lihat `src/lib/contrast.test.ts`). Karena itu:

- tombol utama dan bar pengumuman (teks 15px) memakai latar `blue-600` `#1F55E0` (6,1:1), dengan hover `blue-700`;
- `#2F6BFF` tetap dipakai untuk tongkat estafet, segmen progres aktif, sorotan, indikator pilihan, dan band CTA,
  yang hanya membawa judul besar (ambang 3:1).

## QA (Bagian 17.5)

Hasil pengujian otomatis ada di `laporan/tools/qa-results.json` dan `laporan/tools/qa-results-guides.json`
(Playwright, wizard diisi hanya dengan keyboard).

- [x] Wizard bisa diselesaikan hanya dengan keyboard
- [x] Kelima putusan pernah dicoba dan tautan panduannya benar
- [x] Tampilan 360px, 768px, 1280px, 1920px diperiksa
- [x] `prefers-reduced-motion` dihormati (reveal mati, tongkat diam, video tidak diputar otomatis)
- [x] Cetak/PDF halaman hasil: nav, footer, dan grain disembunyikan, latar putih
- [x] Chunk awal tidak memuat Remotion
- [x] `npm run video:og` menghasilkan `public/og.png`; tiap adegan diperiksa lewat still
- [x] Daftar larangan Bagian 5.6 dicek ulang
- [ ] Semua tautan di `links.ts` dan `sources.ts` diklik manual oleh tim (isi tanggal dan nama pemeriksa di sini)
- [x] `npm run check:videos` dijalankan: 10 slot masih kosong (untuk diisi tim)

## Lisensi

Remotion gratis untuk perorangan dan tim berisi maksimal 3 orang.

Font IBM Plex Sans, IBM Plex Mono, dan Instrument Serif: SIL Open Font License.

Estafet adalah proyek edukasi dan tidak berafiliasi dengan Microsoft, Canonical, Linux Mint, atau Zorin. Windows adalah
merek dagang Microsoft.
