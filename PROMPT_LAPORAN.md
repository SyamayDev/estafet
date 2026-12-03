# PROMPT — Laporan Akhir Proyek Estafet (Kelompok 6, Pengantar Ilmu Komputer)

> **Cara pakai (untuk manusia):**
> 1. Simpan file ini di root repo Estafet sebagai `PROMPT_LAPORAN.md`.
> 2. Buat folder `laporan/assets/`, lalu simpan `logo-usu.png` di sana.
> 3. (Opsional) Simpan laporan MKWK sebagai `laporan/referensi/Laporan_Akhir_MKWK.docx` sebagai contoh format.
> 4. (Opsional) Kalau sudah punya screenshot sendiri, taruh di `laporan/dokumentasi/` dengan nama file sesuai Bagian 7.
> 5. Di Claude Code ketik: `Baca CLAUDE.md, lalu baca PROMPT_LAPORAN.md sampai habis dan kerjakan sesuai fase di Bagian 11.`

---

## 0. Tugasmu

Buat **laporan akhir proyek** berformat Word (`.docx`) untuk web **Estafet** yang ada di repo ini. Laporan ini adalah tugas proyek akhir mata kuliah **Pengantar Ilmu Komputer**. Hasilnya harus formal, rapi, dan konsisten, dengan format yang meniru laporan akhir MKWK kelompok kami (rinciannya ada di Bagian 4). **Tanpa** lembar pengesahan dan **tanpa** tanda tangan dalam bentuk apa pun.

Aturan wajib:
1. **Baca `CLAUDE.md` lebih dulu**, lalu baca sumber fakta lain sesuai urutan di Bagian 2. Semua isi laporan harus sesuai dengan yang benar-benar ada di repo.
2. **Jangan mengarang.** Ini berlaku untuk fitur yang tidak ada di kode, tanggal kegiatan, pembagian tugas anggota, hasil pengujian, skor, jumlah pengguna, kutipan, maupun sumber pustaka. Kalau ada informasi yang tidak ditemukan, catat di `laporan/CATATAN_KEKURANGAN.md` dan bagian itu dilewati, **jangan diisi placeholder** di dokumen akhir.
3. **Jangan mengubah kode aplikasi.** Semua file baru diletakkan di folder `laporan/`. Alat bantu (script screenshot dan pembuat docx) memakai `package.json` atau virtualenv tersendiri di `laporan/tools/`.
4. Kalau ada pertanyaan penting untukku, kumpulkan semuanya dan tanyakan **sekali** di akhir Fase 1. Kalau tidak dijawab, lanjutkan dan bagian yang belum jelas dihilangkan.
5. Kalau tersedia skill `docx`, baca `SKILL.md`-nya sebelum membangun dokumen.

---

## 1. Data identitas (pakai persis seperti ini)

- **Mata kuliah:** Pengantar Ilmu Komputer
- **Dosen pengampu:** Herriyance, S.T., M.Kom. (NIP 198010242010121002)
- **Program studi:** Program Studi S1 Ilmu Komputer
- **Fakultas:** Fakultas Ilmu Komputer dan Teknologi Informasi
- **Universitas:** Universitas Sumatera Utara, Medan
- **Tahun:** 2026
- **Kelompok:** Kelompok 6
- **Anggota** (urutan ini dipertahankan):

| No | Nama | NIM |
|---|---|---|
| 1 | Gilbert Kindly Maribur Panggabean | 261401127 |
| 2 | Syahril Maimubdy | 261401130 |
| 3 | Zafran Ali Ihsan Nasution | 261401071 |
| 4 | Sabitha Sarah | 261401124 |
| 5 | Askar Rasyid HA | 261401121 |
| 6 | Glen Neal | 2611401114 |
| 7 | El Nino Vincitore | 261401117 |
| 8 | M Faizul Khairi R | 261401026 |

> ⚠ NIM Glen Neal tertulis 10 digit, padahal NIM anggota lain 9 digit. **Tanyakan ke saya di akhir Fase 1** sebelum memakainya di versi final.

- **Asal proyek:** proyek ini adalah **gabungan studi kasus dari Kelompok 3 dan Kelompok 4**. Materi yang terkait adalah Modul 12 (CIA Triad) dan Modul 13 (Dampak Sosial & Ketahanan Informasi, khususnya poin 3: ketahanan informasi, privasi, dan keamanan; serta poin 4: keberlanjutan ekologis dan kedaulatan digital). Ambil rincian studi kasus masing-masing kelompok dari `CLAUDE.md`. Kalau `CLAUDE.md` tidak menjelaskan studi kasus mana yang berasal dari kelompok mana, **tanyakan**, jangan menebak.
- **Judul laporan:** pakai judul resmi dari `CLAUDE.md` jika ada. Kalau tidak ada, gunakan:
  **Estafet: Sistem Web Pemeriksa Kelayakan Windows 11 dan Pemandu Migrasi Sistem Operasi untuk Keamanan Informasi dan Pengurangan Limbah Elektronik**
- **Tautan** (website yang sudah di-deploy, video di YouTube, repositori GitHub): ambil dari `CLAUDE.md`, README, atau konfigurasi repo. Tautan yang tidak ditemukan **tidak dicantumkan**.

---

## 2. Sumber fakta (urutan prioritas)

1. `CLAUDE.md`
2. Kode aplikasi (`src/`, berkas test, `package.json`, `vercel.json`). Inilah bukti fitur yang benar-benar ada.
3. `ESTAFET_PROMPT.md` dan README (spesifikasi awal). Kalau berbeda dengan kode, **kode yang menang**, dan perbedaannya dicatat di `CATATAN_KEKURANGAN.md`.
4. Hasil yang kamu jalankan sendiri: `npm run test`, `npm run build`, dan screenshot.
5. Sumber pustaka di Bagian 8, setelah diverifikasi.

Sebelum menulis, buat `laporan/FAKTA.md`: daftar fakta proyek beserta asal tiap fakta (nama file/baris atau URL). Laporan hanya boleh memuat fakta dari daftar ini.

---

## 3. Struktur laporan (urutan dan penomoran halaman)

**Bagian depan:** nomor romawi kecil di tengah bawah. Cover dihitung sebagai halaman i tetapi nomornya tidak ditampilkan.
1. **Cover** (tanpa nomor)
2. **KATA PENGANTAR** (ii)
3. **DAFTAR ISI**
4. **DAFTAR TABEL**
5. **DAFTAR GAMBAR**
6. **RINGKASAN**

**Isi:** angka arab mulai 1 di BAB I, tengah bawah, tampil di semua halaman termasuk halaman pertama setiap bab.
- **BAB I PENDAHULUAN**: 1.1 Latar Belakang · 1.2 Rumusan Masalah · 1.3 Tujuan · 1.4 Manfaat · 1.5 Batasan Masalah
- **BAB II LANDASAN TEORI**: 2.1 Keamanan Informasi dan CIA Triad · 2.2 Ketahanan Informasi, Privasi, dan *Privacy by Design* · 2.3 Berakhirnya Dukungan Windows 10 dan Syarat Windows 11 · 2.4 Limbah Elektronik dan *Green Computing* · 2.5 Kedaulatan Digital, *Vendor Lock-in*, dan Perangkat Lunak Sumber Terbuka · 2.6 Studi Kasus Kelompok 3 dan Kelompok 4 · 2.7 Teknologi yang Digunakan
- **BAB III METODE DAN PERANCANGAN**: 3.1 Tahapan Pengerjaan · 3.2 Analisis Kebutuhan · 3.3 Perancangan Alur Sistem · 3.4 Perancangan Mesin Keputusan · 3.5 Perancangan Antarmuka · 3.6 Perancangan Video *Motion Graphic* · 3.7 Alat dan Bahan
- **BAB IV HASIL DAN PEMBAHASAN**: 4.1 Hasil Implementasi (subbab per halaman web) · 4.2 Pengujian · 4.3 Pembahasan
- **BAB V PENUTUP**: 5.1 Kesimpulan · 5.2 Saran
- **DAFTAR PUSTAKA**
- **LAMPIRAN**: Lampiran 1. Dokumentasi Tampilan Website · Lampiran 2. Cuplikan Video *Motion Graphic* · Lampiran 3. Ringkasan Hasil Pengujian Otomatis · Lampiran 4. Tautan Proyek (hanya jika tautannya ada)

Subbab tingkat ketiga (mis. 4.1.1) dipakai bila perlu. Jangan lebih dalam dari tingkat ketiga.

Target panjang BAB I–V: **sekitar 25–35 halaman**. Jangan memanjang-manjangkan isi.

---

## 4. Format (meniru laporan MKWK; ikuti dengan tepat)

### 4.1 Halaman
- Kertas **A4** (21 × 29,7 cm). Margin **2,54 cm** di keempat sisi. Header dan footer berjarak 1,27 cm.
- Dua *section*:
  - Section 1 (cover sampai RINGKASAN): format nomor `lowerRoman` dimulai dari 1, **halaman pertama berbeda** (footer cover kosong).
  - Section 2 (BAB I sampai akhir): format `decimal` dimulai dari 1.
- Footer: field `PAGE` rata tengah, Times New Roman 12. **Tanpa header.**

### 4.2 Huruf dan paragraf
- Semua teks **Times New Roman**, **hitam (#000000)**. **Tidak ada warna lain di mana pun**: judul tidak biru, tautan tidak biru dan tanpa garis bawah. Bayangan, garis dekoratif, dan *shading* berwarna juga tidak boleh. Satu-satunya pengecualian adalah *fill* abu-abu muda `D9D9D9` di baris judul tabel.
- **Paragraf isi:** 12 pt, spasi baris **1,5**, rata kiri-kanan (*justify*), menjorok baris pertama **1,27 cm**, spasi sebelum/sesudah 0.
- Istilah asing dicetak *miring* (mis. *e-waste*, *vendor lock-in*, *open source*, *checksum*), kecuali nama produk/merek (Windows, Linux Mint, React).
- *Widow/orphan control* aktif.

### 4.3 Judul
- **Heading 1** (judul bab dan judul halaman depan): 14 pt **tebal**, rata tengah, HURUF KAPITAL, spasi sesudah 18 pt, `pageBreakBefore`. Judul bab ditulis dua baris dengan *line break* di dalam paragraf yang sama: `BAB I` ↵ `PENDAHULUAN`.
- **Heading 2** (mis. `1.1 Latar Belakang`): 12 pt tebal, rata kiri, spasi sebelum 6 pt, spasi baris 1,5, Title Case.
- **Heading 3** (mis. `4.1.1 Halaman Utama`): 12 pt tebal, rata kiri, spasi sebelum 3 pt.
- Semua heading memakai *keep with next*. Pakai style Heading 1/2/3 yang asli (outline level 0/1/2) supaya Daftar Isi bisa dibuat otomatis. Nomor subbab diketik sebagai teks, bukan *auto-numbering* Word.
- Judul tidak berwarna, tidak bergaris bawah, tidak miring, dan tidak memakai ikon atau simbol.

### 4.4 Daftar bernomor
- Pakai angka (`1.`, `2.`), lalu huruf (`a.`, `b.`) untuk tingkat kedua, seperti di laporan MKWK. **Jangan memakai bullet (•).**
- Indentasi kiri 0,63 cm dengan *hanging* 0,63 cm (tingkat dua: kiri 1,27 cm). Spasi 1,5, *justify*.
- Butir daftar berupa kalimat atau frasa lengkap yang diakhiri titik atau titik koma, sesuai kaidah EYD.

### 4.5 Tabel
- Keterangan tabel **di atas** tabel: `Tabel 3.1 Kriteria Kelayakan Windows 11` (12 pt **tebal**, rata tengah, spasi sebelum/sesudah 6 pt, *keep with next*). Nomor mengikuti bab (Tabel 3.1, 3.2, 4.1, dst.).
- Isi tabel 11 pt, spasi tunggal. Garis tepi hitam 0,5 pt. Baris judul tebal dengan *fill* `D9D9D9` dan diulang di halaman berikutnya. Baris tidak boleh terpotong antarhalaman. Lebar tabel penuh (15,92 cm) kecuali tabel kecil.
- Paragraf pertama setelah tabel diberi spasi sebelum 6 pt. Setiap tabel harus dirujuk di teks sebelum tabel itu muncul ("…disajikan pada Tabel 3.1.").

### 4.6 Gambar
- Gambar rata tengah. Lebar maksimal **15 cm** untuk satu gambar. Untuk dua gambar berdampingan, pakai tabel 2 kolom tanpa garis (masing-masing ±7,5 cm).
- Keterangan gambar **di bawah** gambar: `Gambar 4.1 Tampilan Halaman Utama Estafet` (12 pt **tebal**, rata tengah, spasi sebelum 3 pt dan sesudah 12 pt). Untuk gambar berpasangan, satu baris keterangan dengan format `Gambar 4.2 (a) …; (b) …`, seperti laporan MKWK.
- Paragraf gambar diberi *keep with next* supaya gambar tidak terpisah dari keterangannya.
- Setiap gambar dirujuk di teks ("…ditunjukkan pada Gambar 4.1.").
- Gambar di Lampiran tidak diberi nomor. Keterangannya pendek, 11 pt *miring* rata tengah, dan memakai style tersendiri sehingga tidak masuk Daftar Gambar.

### 4.7 Daftar Isi, Daftar Tabel, Daftar Gambar
- **Daftar Isi:** field Word `TOC \o "1-3" \h \z \u`. Style `TOC 1` dan `TOC 2` memakai Times New Roman 12, spasi 1,5, tab kanan dengan *dot leader* di 15,92 cm. TOC 2 menjorok 0,63 cm, TOC 3 menjorok 1,27 cm.
- **Daftar Tabel:** buat style paragraf khusus `Keterangan Tabel` untuk semua keterangan tabel, lalu pakai field `TOC \h \z \t "Keterangan Tabel,1"`.
- **Daftar Gambar:** sama, dengan style `Keterangan Gambar` dan field `TOC \h \z \t "Keterangan Gambar,1"`.
- Isi awal (hasil) ketiga field harus **sudah terisi** daftar entri, lalu nomor halamannya diperbarui pada Fase 5 (Bagian 10). Aktifkan juga `w:updateFields` di `settings.xml`.

### 4.8 Cover (satu halaman, semua rata tengah, spasi 1,15)
```
LAPORAN AKHIR PROYEK                                   ← 14 pt tebal
MATA KULIAH PENGANTAR ILMU KOMPUTER                     ← 14 pt tebal

[Judul laporan, Title Case]                             ← 12 pt tebal, maks. 4 baris

[logo-usu.png, 4 × 4 cm]

Disusun oleh:                                           ← 12 pt
Kelompok 6                                              ← 12 pt tebal
[tabel No | Nama | NIM, 8 baris, 11 pt, garis hitam 0,5 pt,
 baris judul tebal tanpa fill, lebar ±12 cm, di tengah]

Dosen Pengampu:                                         ← 12 pt
Herriyance, S.T., M.Kom.                                ← 12 pt tebal

PROGRAM STUDI S1 ILMU KOMPUTER                          ← 12 pt tebal
FAKULTAS ILMU KOMPUTER DAN TEKNOLOGI INFORMASI
UNIVERSITAS SUMATERA UTARA
MEDAN
2026
```
Atur jarak antarblok dengan *spacing before/after*, bukan dengan paragraf kosong. Cover **wajib muat satu halaman**. Tautan proyek tidak ditaruh di cover; tempatnya di Lampiran 4.

---

## 5. Isi per bagian

### Kata Pengantar (maksimal 1 halaman)
- Buka dengan: `Puji syukur penulis panjatkan ke hadirat Tuhan Yang Maha Esa…`. Sebut judul laporan dan bahwa laporan disusun untuk memenuhi tugas proyek akhir mata kuliah Pengantar Ilmu Komputer.
- Ucapan terima kasih dalam daftar bernomor:
  1. Bapak Herriyance, S.T., M.Kom. (NIP 198010242010121002), selaku dosen pengampu mata kuliah Pengantar Ilmu Komputer;
  2. Kelompok 3 dan Kelompok 4, yang studi kasusnya menjadi dasar proyek ini;
  3. kedua orang tua penulis;
  4. seluruh anggota Kelompok 6.
- Tutup dengan pengakuan kekurangan dan harapan atas kritik dan saran.
- **Tanpa** tempat/tanggal, nama penulis, dan tanda tangan di akhir.

### Ringkasan (maksimal 1 halaman)
Lima paragraf pendek: latar belakang, tujuan, metode, hasil (pakai angka nyata dari pengujian), dan kesimpulan. Akhiri dengan `Kata kunci:` berisi 4–6 istilah.

### BAB I Pendahuluan
- **1.1 Latar Belakang:** berakhirnya dukungan Windows 10 pada 14 Oktober 2025; syarat perangkat keras Windows 11; perkiraan jumlah perangkat yang tersingkir dan *e-waste*; risiko sistem tanpa pembaruan keamanan dari sudut CIA Triad; ketergantungan pada satu vendor; kaitannya dengan Modul 12 dan Modul 13; studi kasus Kelompok 3 dan 4; lalu alasan kelompok membuat Estafet. Angka wajib bersumber (Bagian 8).
- **1.2 Rumusan Masalah:** 3–4 pertanyaan bernomor.
- **1.3 Tujuan:** menjawab rumusan masalah satu per satu.
- **1.4 Manfaat:** bagi pengguna laptop, bagi lingkungan, dan bagi kelompok sebagai mahasiswa (daftar bernomor + huruf, seperti MKWK).
- **1.5 Batasan Masalah:** hasil pemeriksaan bersifat perkiraan (pemeriksa resmi adalah PC Health Check); browser tidak bisa membaca model CPU, TPM, atau Secure Boot sehingga sebagian data diisi pengguna; tanpa *backend*; distro yang dicakup; bahasa antarmuka. Tulis sesuai kode.

### BAB II Landasan Teori
Teori singkat dan relevan, dengan sitasi APA di teks (mis. `(Anderson, 2020)`). Subbab 2.3 memuat tabel syarat minimum Windows 11 dan informasi ESU. Subbab 2.6 merangkum studi kasus Kelompok 3 dan 4 dari `CLAUDE.md`. Subbab 2.7 hanya membahas teknologi yang benar-benar ada di `package.json`, masing-masing 1 paragraf.

### BAB III Metode dan Perancangan
- **3.1:** tahapan sesuai yang tertulis di `CLAUDE.md` (tanpa tanggal karangan).
- **3.2:** tabel kebutuhan fungsional dan nonfungsional.
- **3.3:** alur pengguna (landing → cek → hasil → panduan). Buat diagram alir hitam-putih **hanya jika** ada alat untuk menggambarnya (mis. Graphviz atau Mermaid CLI). Kalau tidak ada, cukup uraian bernomor.
- **3.4:** tabel kriteria (CPU, RAM, penyimpanan, TPM, firmware, tipe sistem), tabel putusan akhir, dan tabel rekomendasi distro. Ambil **dari kode** (`src/lib/*`), bukan dari spesifikasi awal.
- **3.5:** prinsip antarmuka: palet Charcoal `#1E1E1C`, Sand `#D8CBB3`, Electric Blue `#2F6BFF` dan alasannya (tema *e-waste*), tipografi, aksesibilitas. Ini menjelaskan desain web; dokumen laporannya sendiri tetap hitam-putih.
- **3.6:** tabel storyboard video (adegan, durasi, isi), diambil dari kode `src/video/`.
- **3.7:** tabel alat dan bahan: perangkat lunak dan layanan yang benar-benar dipakai (dari `package.json`, `CLAUDE.md`, konfigurasi deploy), termasuk alat bantu pengembangan seperti asisten AI jika memang dipakai. Perangkat keras hanya dicantumkan jika disebut di `CLAUDE.md`.

### BAB IV Hasil dan Pembahasan
- **4.1 Hasil Implementasi:** satu subbab per halaman/fitur (Halaman Utama, Video Penjelasan, Halaman Pemeriksaan, Halaman Hasil, Halaman Panduan, Tampilan Seluler). Setiap subbab berisi 1–3 paragraf penjelasan + gambar screenshot dari Bagian 7.
- **4.2 Pengujian:**
  - 4.2.1 Pengujian unit: jalankan `npm run test`, lalu laporkan jumlah berkas test, jumlah test, dan jumlah yang lulus **apa adanya**.
  - 4.2.2 Pengujian skenario (*black-box*): tabel `No | Skenario | Langkah | Hasil yang Diharapkan | Hasil | Status`. Hanya skenario yang **benar-benar kamu jalankan** (mis. lewat Playwright) yang boleh berstatus "Sesuai".
  - 4.2.3 Pemeriksaan build: ukuran *bundle* dari output `npm run build`, termasuk bukti bahwa Remotion tidak masuk chunk awal, jika memang demikian.
- **4.3 Pembahasan:** tabel pemetaan fitur → materi (CIA: C/I/A, *Privacy by Design*, *e-waste*, kedaulatan digital, *green computing*), uraian per aspek, dan **keterbatasan** yang jujur.

### BAB V Penutup
- **5.1 Kesimpulan:** daftar bernomor yang menjawab setiap rumusan masalah secara berurutan.
- **5.2 Saran:** pengembangan lanjutan yang realistis (mis. versi bahasa daerah/Inggris, uji pengguna dengan responden nyata, menambah distro).

---

## 6. Gaya bahasa (supaya tidak terkesan buatan AI)

- Bahasa Indonesia baku sesuai EYD V. Subjek di isi laporan: "kelompok" atau "Kelompok 6". Di Kata Pengantar: "penulis". Jangan memakai "kami/kita".
- Panjang paragraf 3–6 kalimat, kalimat maksimal ±30 kata, panjangnya bervariasi.
- **Dilarang** membuka paragraf dengan "Di era digital saat ini", "Seiring perkembangan teknologi", "Dalam dunia yang semakin…", atau "Tidak dapat dipungkiri".
- **Hindari** kata dan frasa: krusial, holistik, komprehensif, inovatif, revolusioner, memainkan peran penting, sangat penting untuk dicatat, menariknya, lebih lanjut lagi, secara keseluruhan dapat disimpulkan. Kata "signifikan" hanya dipakai untuk makna statistik.
- **Jangan memakai tanda pisah panjang (—)** di dalam kalimat; pakai koma atau titik. Tanda pisah pendek (–) hanya untuk rentang angka.
- Jangan menebalkan kata di tengah paragraf. Jangan ada emoji, simbol dekoratif, atau pertanyaan retoris.
- Setiap subbab tidak perlu diakhiri ringkasan yang mengulang isinya.
- Setiap angka disertai sumber atau berasal dari hasil pengujian. Keterbatasan ditulis apa adanya, seperti di laporan MKWK ("…dibaca sebagai indikasi awal, bukan bukti…").

---

## 7. Dokumentasi screenshot

### 7.1 Cara mengambil
1. Gunakan dulu file yang sudah ada di `laporan/dokumentasi/` (buatan kami).
2. File yang belum ada diambil sendiri: `npm run build`, lalu `npm run preview -- --port 4173`. Jalankan script Playwright di `laporan/tools/screenshots.mjs` dengan dependensi terpisah di `laporan/tools/package.json`.
   - Context: `viewport 1440×900`, `deviceScaleFactor: 2`, `reducedMotion: 'reduce'`, `locale: 'id-ID'`.
   - Tunggu `document.fonts.ready` dan `networkidle` sebelum memotret.
   - Untuk halaman hasil dengan putusan tertentu, isi wizard lewat Playwright atau buat tautan hash memakai fungsi encode yang ada di `src/lib/share.ts`.
   - Versi seluler memakai `viewport 390×844`, `deviceScaleFactor: 3`, `isMobile: true`.
3. Cuplikan video diambil dengan `npx remotion still src/video/index.ts EstafetExplainer laporan/dokumentasi/<nama>.png --frame=<n>`. Pilih frame dari tengah setiap adegan, berdasarkan `src/video/timing.ts`.
4. Kompres semua gambar ke JPEG kualitas 85 dengan lebar maksimal 2000 px supaya ukuran `.docx` di bawah ±20 MB.

### 7.2 Daftar screenshot (nama file → tempat di laporan)
| File | Isi | Tempat |
|---|---|---|
| `01-landing-hero.jpg` | Hero halaman utama | 4.1.1 |
| `02-landing-masalah.jpg` | Section "Masalahnya" | Lampiran 1 |
| `03-landing-cara-kerja.jpg` | Section "Cara kerja" | 4.1.1 |
| `04-landing-cia.jpg` | Section CIA Triad | 4.1.1 |
| `05-landing-kedaulatan.jpg` | Section jejak fisik & kedaulatan | Lampiran 1 |
| `06-video-poster.jpg` | Section video sebelum diputar | 4.1.2 |
| `07-cek-mulai.jpg` | Wizard langkah 1 (deteksi otomatis) | 4.1.3 |
| `08-cek-prosesor.jpg` | Langkah prosesor + hasil parse | 4.1.3 |
| `09-cek-tpm.jpg` | Langkah TPM + panel bantuan | 4.1.3 |
| `10-cek-ringkasan.jpg` | Ringkasan jawaban | Lampiran 1 |
| `11-hasil-siap.jpg` | Hasil "SIAP NAIK" | 4.1.4 |
| `12-hasil-pindah.jpg` | Hasil "PINDAH JALUR" + daftar distro | 4.1.4 |
| `13-hasil-perlu-dipastikan.jpg` | Hasil "PERLU DIPASTIKAN" + blok PC Health Check | 4.1.4 |
| `14-panduan-linux.jpg` | Panduan Linux | 4.1.5 |
| `15-panduan-esu.jpg` | Panduan ESU + hitung mundur | 4.1.5 |
| `16-youtube-embed.jpg` | Embed YouTube sebelum diklik | 4.1.5 |
| `17-tentang.jpg` | Halaman Tentang | Lampiran 1 |
| `18-mobile-landing.jpg`, `19-mobile-hasil.jpg` | Tampilan seluler | 4.1.6 (berdampingan) |
| `video-s1.jpg` … `video-s8.jpg` | Cuplikan 8 adegan video | 4.1.2 (2–4 terpilih) + Lampiran 2 (semua, grid 2 kolom) |

Kalau ada halaman atau fitur yang tidak ada di kode, lewati screenshot-nya dan catat di `CATATAN_KEKURANGAN.md`.

---

## 8. Daftar Pustaka (APA edisi ke-7, bahasa Indonesia)

### 8.1 Aturan
- Hanya sumber yang **dikutip di teks**, dan setiap kutipan di teks **ada** di daftar pustaka.
- Urut abjad. Spasi tunggal, spasi sesudah 12 pt, *hanging indent* 1,27 cm. Judul buku, laporan, dan nama jurnal beserta volumenya dicetak *miring*. URL ditulis hitam tanpa garis bawah.
- Halaman web tanpa tanggal: `(t.t.)`, lalu `Diakses pada 3 Desember 2026, dari https://…`.
- **Buka setiap URL** (WebFetch) untuk memastikan judul, penulis/organisasi, dan tanggal. Sumber yang tidak bisa diverifikasi **tidak dipakai**. Jangan menulis DOI yang belum kamu cek.

### 8.2 Sumber yang boleh dipakai (setelah diverifikasi)
**Studi kasus Windows 10 dan e-waste**
- US PIRG: perkiraan hingga 400 juta komputer dan temuan 43%. https://pirg.org/articles/r-i-p-windows-10-and-hundreds-of-millions-of-pcs-that-depended-on-it/
- ITPro: perkiraan 240 juta perangkat (Canalys). https://www.itpro.com/software/windows/windows-10-end-of-life-could-prompt-torrent-of-e-waste-as-240-million-devices-set-for-scrapheap
- ExtremeTech via Yahoo: lebih dari 1,54 miliar kg *e-waste* (= ±1,5 juta ton metrik; **jangan** menulis 1,7 juta ton). https://tech.yahoo.com/computing/articles/loss-windows-10-support-could-170044769.html
- SUSE: pilihan ESU atau penggantian perangkat keras. https://www.suse.com/c/prepare-your-fleet-for-windows-10-eol-with-open-optionality
- TechTarget: kampanye End of 10. https://www.techtarget.com/enterprise-software/feature/The-End-of-10-How-Linux-could-help-Windows-10-PCs-live-on
- openSUSE: Linux memperpanjang umur perangkat. https://news.opensuse.org/2025/09/15/cantillon-lessons-guide-shift-to-open-source
- heise: penghematan ±15 juta euro di Schleswig-Holstein. https://heise.de/-11105459
- Irish Times: kendala migrasi email Schleswig-Holstein. https://www.irishtimes.com/business/2026/04/04/inside-the-german-state-trying-to-break-free-from-microsoft/
- Nextcloud: kisah Schleswig-Holstein. https://nextcloud.com/c/uploads/2026/10/schleswig-holstein-success-story.pdf
- Slashdot: laporan kebijakan Tiongkok (tulis sebagai laporan media yang belum dikonfirmasi resmi). https://linux.slashdot.org/story/26/08/21/2158246/china-joins-europe-in-scrapping-windows-for-linux

**Dokumentasi resmi**
- Microsoft: syarat Windows 11. https://learn.microsoft.com/windows/whats-new/windows-11-requirements dan https://www.microsoft.com/windows/windows-11-specifications
- Microsoft: daftar prosesor Intel yang didukung Windows 11. https://learn.microsoft.com/windows-hardware/design/minimum/supported/windows-11-supported-intel-processors
- Microsoft: program ESU Windows 10 untuk konsumen (diperpanjang sampai 12 Oktober 2027). https://support.microsoft.com/en-us/windows/windows-10-consumer-extended-security-updates-esu-program-33e17de9-36b3-43bb-874d-6c53d2e4bf42
- Canonical: catatan rilis Ubuntu 26.04 LTS (syarat RAM 6 GB). Cari URL resminya di documentation.ubuntu.com.
- Linux Mint dan Zorin OS: halaman unduhan dan syarat sistem resmi (URL ada di `src/data/links.ts`).
- Dokumentasi resmi teknologi yang dipakai (React, Vite, Remotion, dll.), **hanya jika dikutip**.

**Rujukan ilmiah dari modul**
- Anderson, R. (2020). *Security engineering: A guide to building dependable distributed systems* (3rd ed.). Wiley.
- Cavoukian, A. (2011). *Privacy by design: The 7 foundational principles*. Information and Privacy Commissioner of Ontario.
- Friedman, B., & Hendry, D. G. (2019). *Value sensitive design: Shaping technology with moral imagination*. MIT Press.
- Strubell, E., Ganesh, A., & McCallum, A. (2020). Energy and policy considerations for modern deep learning research. *Proceedings of the AAAI Conference on Artificial Intelligence*. (Verifikasi volume, halaman, dan DOI sebelum dicantumkan.)
- Association for Computing Machinery. (2018). *ACM code of ethics and professional conduct*. https://www.acm.org/code-of-ethics
- Nieles, M., Dempsey, K., & Pillitteri, V. Y. (2017). *An introduction to information security* (NIST Special Publication 800-12 Rev. 1). National Institute of Standards and Technology. (Verifikasi DOI sebelum dicantumkan.)

Sumber tambahan di luar daftar ini hanya boleh dipakai jika sudah kamu buka, relevan, dan berasal dari lembaga resmi, jurnal, atau media teknologi tepercaya. Catat semuanya di `FAKTA.md`.

---

## 9. Teknis pembuatan `.docx`

- Pilih salah satu: `python-docx` (dengan manipulasi XML untuk field dan section) **atau** paket npm `docx`. Instal di `laporan/tools/`, bukan di root.
- Simpan isi laporan sebagai sumber yang mudah diedit (mis. `laporan/src/*.md` atau `laporan/src/content.py`), lalu buat `.docx` dengan satu script: `laporan/tools/build_report.*`. Jalankan ulang script ini setiap kali ada revisi.
- Definisikan semua style sekali (Normal, Heading 1–3, TOC 1–3, Keterangan Tabel, Keterangan Gambar, Keterangan Lampiran, Daftar Pustaka, Isi Tabel). Jangan memakai format manual per paragraf kalau bisa lewat style.
- Bahasa dokumen diatur ke Indonesia (`id-ID`) supaya pemeriksa ejaan Word sesuai.
- Properti dokumen: Title = judul laporan, Author = `Kelompok 6`.
- Output: `laporan/Laporan_Akhir_Kelompok6_Estafet.docx`.

---

## 10. Verifikasi (wajib sebelum menyatakan selesai)

### 10.1 Perbarui field dan buat PDF
- **Di Windows dengan Microsoft Word terpasang** (cara utama): jalankan PowerShell berikut untuk memperbarui Daftar Isi/Tabel/Gambar, menyimpan, dan mengekspor PDF.
```powershell
$path = (Resolve-Path "laporan\Laporan_Akhir_Kelompok6_Estafet.docx").Path
$pdf  = [System.IO.Path]::ChangeExtension($path, ".pdf")
$word = New-Object -ComObject Word.Application
$word.Visible = $false
$doc = $word.Documents.Open($path)
$doc.Fields.Update() | Out-Null
foreach ($t in $doc.TablesOfContents) { $t.Update() }
$doc.Save()
$doc.ExportAsFixedFormat($pdf, 17)
$doc.Close()
$word.Quit()
```
- **Kalau tidak ada Word, tapi ada LibreOffice (`soffice`):** konversi ke PDF hanya untuk pemeriksaan visual (`soffice --headless --convert-to pdf`). Beri tahu saya bahwa nomor halaman Daftar Isi perlu diperbarui di Word (klik kanan → *Update Field* → *Update entire table*).
- Kalau tidak ada keduanya, beri tahu saya. Jangan menyatakan nomor halaman sudah benar.

### 10.2 Periksa halaman demi halaman
Render PDF ke gambar (mis. `pdftoppm -r 60`), lalu lihat setiap halaman. Pastikan:
- [ ] Cover muat satu halaman, tanpa nomor, logo tajam, tabel anggota rapi
- [ ] Bagian depan bernomor ii, iii, … dan BAB I mulai dari 1
- [ ] Tidak ada halaman kosong
- [ ] Tidak ada judul subbab yang tertinggal sendirian di dasar halaman
- [ ] Setiap gambar satu halaman dengan keterangannya; setiap keterangan tabel satu halaman dengan tabelnya
- [ ] Nomor di Daftar Isi, Daftar Tabel, dan Daftar Gambar cocok dengan halaman sebenarnya
- [ ] Semua teks hitam; tidak ada judul atau tautan berwarna
- [ ] Penomoran Tabel dan Gambar urut tanpa lompat
- [ ] Setiap sitasi di teks ada di Daftar Pustaka, dan sebaliknya
- [ ] Tidak ada placeholder, "TODO", "lorem", atau tanda kurung kosong
- [ ] Tidak ada lembar pengesahan atau tanda tangan
- [ ] Cari tanda "—" di seluruh dokumen; hasilnya harus nol

Perbaiki, bangun ulang, dan periksa lagi sampai semua butir terpenuhi.

---

## 11. Fase kerja

| Fase | Pekerjaan | Hasil |
|---|---|---|
| 1 | Baca `CLAUDE.md`, kode, dan spesifikasi; jalankan `npm run test` dan `npm run build`; susun `laporan/FAKTA.md` dan `laporan/OUTLINE.md`; **ajukan semua pertanyaan sekaligus** (termasuk NIM Glen Neal, studi kasus Kelompok 3/4, dan tautan) | FAKTA.md, OUTLINE.md, daftar pertanyaan |
| 2 | Ambil screenshot dan cuplikan video (Bagian 7) | `laporan/dokumentasi/*` |
| 3 | Verifikasi sumber pustaka (Bagian 8); tulis seluruh isi laporan | `laporan/src/*` |
| 4 | Bangun `.docx` sesuai format (Bagian 4 dan 9) | `.docx` |
| 5 | Perbarui field, buat PDF, dan periksa halaman demi halaman (Bagian 10) | `.docx` dan `.pdf` final |

Laporan akhir untukku (di chat, singkat): lokasi file, jumlah halaman, daftar hal yang dilewati karena datanya tidak ada (isi `CATATAN_KEKURANGAN.md`), dan apakah nomor Daftar Isi sudah diperbarui oleh Word.

---

## 12. Ringkasan larangan

- Tidak ada lembar pengesahan dan tanda tangan.
- Tidak ada warna selain hitam (kecuali fill abu-abu di baris judul tabel); judul tidak biru, tautan tidak biru.
- Tidak mengarang fitur, angka, tanggal, pembagian tugas, hasil uji, atau pustaka.
- Tidak mengubah kode aplikasi.
- Tidak ada bullet (•), emoji, atau tanda pisah panjang di dalam kalimat.
- Tidak ada placeholder di dokumen akhir.
