# Catatan Kekurangan — Laporan Akhir Proyek Estafet

Hal yang dilewati atau dibatasi karena datanya tidak ada atau tidak bisa diverifikasi (3 Desember 2026).

## 0. Perubahan atas permintaan pengguna (4 Desember 2026)

Laporan diringkas menjadi 14 halaman dengan bahasa yang lebih sederhana. Bagian yang dihapus dari versi
lengkap: Daftar Tabel, Daftar Gambar, Ringkasan, dan Lampiran 1–3. Tabel dan gambar dikurangi menjadi 4 tabel
dan 3 gambar, dan Daftar Pustaka menjadi 10 sumber (semuanya terverifikasi). Penomoran halaman: cover tidak
dihitung, Kata Pengantar dimulai dari halaman i. Bagian 1–4 di bawah ini ditulis untuk versi lengkap; isinya
tetap berlaku sebagai latar belakang.

## 1. Sumber pustaka yang tidak dipakai

| Sumber | Masalah | Dampak di laporan |
|---|---|---|
| US PIRG, "R.I.P. Windows 10 — and hundreds of millions of PCs…" | Halaman mengembalikan HTTP 403 ke alat pengambil web | Angka 400 juta dikutip lewat The Register (Speed, 2023) yang terverifikasi. Temuan 43% tidak dipakai sebagai fakta; hanya disebut sebagai isi materi studi kasus Kelompok 4 dan isi tampilan situs. |
| ExtremeTech via Yahoo (1,54 miliar kg) | HTTP 403; extremetech.com memblokir perayap | Angka limbah hanya disebut sebagai isi studi kasus Kelompok 4 dan isi tampilan situs, dengan catatan bahwa angkanya belum diverifikasi kelompok. |
| ACM Code of Ethics (2018) | HTTP 403 | Tidak dikutip. |
| Cavoukian, *Privacy by design: The 7 foundational principles* | URL lama 404, situs IPC 403 | Tidak dikutip. Konsep Privacy by Design dirujuk ke Modul 13 (Herriyance, 2026). |
| Friedman & Hendry, *Value sensitive design* | HTTP 403 | Tidak dikutip. |
| react.dev, remotion.dev/docs | HTTP 404 dari alat pengambil web | React dijelaskan tanpa sitasi; Remotion dirujuk ke halaman lisensinya yang terverifikasi. |

Percobaan membuka halaman yang memblokir dengan browser otomatis dan *user-agent* lain tidak dilanjutkan karena
termasuk mengakali pembatasan akses situs.

## 2. Bagian/berkas yang dilewati

- **Lampiran 4 (Tautan Proyek)**: tidak dibuat. Belum ada URL deploy, video YouTube, atau repositori GitHub. `site.url`
  di kode masih placeholder `estafet.vercel.app`.
- **Screenshot `16-youtube-embed.jpg`**: tidak diambil. Semua slot di `src/data/videos.json` masih kosong, dan di build
  production slot kosong memang tidak dirender. Mengisi ID video sendiri dilarang (CLAUDE.md §14.1).
- **Laporan MKWK (`laporan/referensi/Laporan_Akhir_MKWK.docx`)**: tidak tersedia. Format mengikuti uraian PROMPT_LAPORAN
  Bagian 4 saja.
- **Pembagian tugas anggota dan tanggal kegiatan**: tidak ada datanya, jadi tidak ditulis.
- **Skor Lighthouse**: tidak dijalankan, jadi tidak dilaporkan.
- **Diagram alir**: Graphviz/Mermaid CLI tidak terpasang; alur ditulis sebagai uraian bernomor.
- **Remotion Studio**: tidak dibuka secara interaktif; tiap adegan diperiksa lewat render still.

## 3. Perbedaan spesifikasi dan kode (kode yang menang)

- Kontras: spesifikasi menyebut putih di atas `#2F6BFF` "pas 4.5:1", perhitungan memberi 4,498:1. Tombol utama dan bar
  pengumuman memakai `blue-600` (#1F55E0).
- Halaman `/panduan` (indeks panduan) ditambahkan supaya tautan "Panduan" di navigasi dan footer punya tujuan.
- Data tim di `site.ts` diisi dengan data Kelompok 6 (CLAUDE.md semula mengosongkannya). NIM tidak ditampilkan.
- Teks S2 video: hanya "tidak memenuhi syarat" yang serif italic; "Windows 11" tetap sans karena angka "11" di Instrument
  Serif mirip "ll".
- Mesin aturan: hasil PC Health Check hanya menimpa status CPU (sesuai spesifikasi 12.3). Jika ada kriteria lain yang
  "Tidak tahu", putusan bisa tetap "Perlu dipastikan".

## 4. Hal untuk tim

- Lisensi Remotion gratis untuk perorangan dan perusahaan hingga 3 orang (Remotion AG, t.t.). Kelompok 6 beranggotakan
  8 orang; status lisensi sebaiknya dipastikan ke Remotion sebelum video dipakai di luar keperluan tugas.
- Semua tautan di `links.ts` dan `sources.ts` perlu diklik manual oleh tim (README, QA 17.5).
- 10 slot video YouTube masih kosong (`npm run check:videos`).
