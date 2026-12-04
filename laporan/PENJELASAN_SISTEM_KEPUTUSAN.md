# Cara Estafet Mengambil Keputusan

Bahan penjelasan lisan untuk dosen. Semua aturan di bawah diambil langsung dari kode
(`src/lib/verdict.ts`, `src/lib/cpu.ts`, `src/lib/recommend.ts`).

## Versi singkat (30 detik)

Estafet bekerja seperti dokter yang memeriksa laptop. Ada enam bagian yang diperiksa, dan setiap bagian
diberi nilai. Setelah itu, semua nilai disimpulkan menjadi satu hasil dengan urutan aturan yang tetap.
Estafet tidak memakai AI. Jadi untuk jawaban yang sama, hasilnya selalu sama dan alasannya bisa ditelusuri.

## Langkah 1: Mengumpulkan data

Pengguna menjawab delapan pertanyaan. Sebagian data dibaca otomatis oleh browser, misalnya versi Windows.
Sisanya diisi pengguna dengan bantuan petunjuk, seperti jenis prosesor dan TPM. Setiap pertanyaan punya
pilihan "Tidak tahu", jadi pengguna tidak pernah terhenti.

## Langkah 2: Menilai enam bagian laptop

Setiap bagian mendapat salah satu dari lima nilai:

| Nilai | Artinya |
|---|---|
| Lulus | Memenuhi syarat Windows 11 |
| Perhatian | Memenuhi, tapi pas-pasan |
| Perlu diubah | Belum memenuhi, tapi bisa diperbaiki |
| Tidak lulus | Tidak memenuhi dan tidak bisa diperbaiki |
| Belum tahu | Datanya belum jelas |

Aturan penilaiannya:

| Bagian | Lulus jika | Selain itu |
|---|---|---|
| Prosesor | Ada di daftar resmi Microsoft | Tidak ada di daftar: tidak lulus. Belum pasti (mis. Celeron): belum tahu |
| RAM | Lebih dari 4 GB | Tepat 4 GB: perhatian. Kurang dari 4 GB: perlu diubah (tambah RAM) |
| Penyimpanan | 64 GB atau lebih | Kurang dari 64 GB dan jenis eMMC: tidak lulus (eMMC menyatu dengan papan). Selain eMMC: perlu diubah (ganti disk) |
| TPM | Versi 2.0 | Tidak ada atau versi 1.2: perlu diubah (diaktifkan atau diperbarui) |
| Firmware | UEFI dan mendukung Secure Boot | Mode Legacy: perlu diubah. Secure Boot tidak didukung: tidak lulus |
| Tipe sistem | Windows 64-bit | Windows 32-bit di prosesor 64-bit: perlu diubah (instal ulang). Prosesor 32-bit: tidak lulus |

Ada satu aturan tambahan. TPM dan mode Legacy hanya dinilai "perlu diubah" kalau prosesornya tidak gagal.
Kalau prosesornya sudah pasti tidak didukung, memperbaiki TPM tidak ada gunanya, jadi nilainya "tidak lulus".
Sebaliknya, kalau prosesornya baru "belum tahu", TPM tetap dianggap bisa diperbaiki. Dengan begitu, laptop
tidak buru-buru divonis.

## Langkah 3: Menyimpulkan hasil

Estafet memeriksa nilai-nilai tadi dengan urutan seperti saringan. Begitu satu pertanyaan terjawab "ya",
hasilnya langsung ditetapkan.

| Urutan | Pertanyaan | Jika "ya", hasilnya |
|---|---|---|
| 1 | Apakah sudah memakai Windows 11? | Sudah Windows 11 |
| 2 | Adakah bagian yang tidak lulus? | Pindah jalur |
| 3 | Adakah bagian yang belum tahu? | Perlu dipastikan |
| 4 | Adakah bagian yang perlu diubah? | Hampir siap |
| 5 | Selain itu | Siap naik |

Kenapa "tidak lulus" diperiksa sebelum "belum tahu"? Kalau sudah pasti ada syarat yang tidak bisa dipenuhi,
hasilnya tidak akan berubah walaupun data lain nanti jelas. Mirip seleksi beasiswa: kalau satu syarat wajib
sudah pasti tidak terpenuhi, panitia tidak perlu menunggu berkas lain.

Nilai "perhatian" tidak menghalangi hasil. Laptop dengan RAM tepat 4 GB tetap bisa "Siap naik", hanya diberi
catatan bahwa Windows 11 akan terasa berat dan 8 GB lebih nyaman. 4 GB adalah batas minimum Microsoft.

Kalau hasilnya "Perlu dipastikan", pengguna diminta menjalankan aplikasi resmi PC Health Check, lalu melaporkan
hasilnya ("bisa naik" atau "tidak bisa"). Laporan itu menggantikan nilai prosesor, lalu hasil dihitung ulang.

## Langkah 4: Menyarankan jalur

| Hasil | Saran |
|---|---|
| Siap naik | Upgrade ke Windows 11 |
| Hampir siap | Perbaiki pengaturan dulu (mis. aktifkan TPM), lalu upgrade |
| Perlu dipastikan | Cek dengan PC Health Check |
| Pindah jalur | Pindah ke Linux, memakai ESU sementara, atau oper laptop dengan aman |
| Sudah Windows 11 | Amankan pengaturannya |

Untuk "Pindah jalur", versi Linux dipilih berdasarkan RAM dan penyimpanan:

| Kondisi laptop | Linux yang disarankan pertama |
|---|---|
| RAM 6 GB atau lebih | Linux Mint (Cinnamon); Ubuntu juga masuk daftar |
| RAM 4–5 GB dengan HDD | Linux Mint (Xfce), karena lebih ringan |
| RAM 4–5 GB dengan SSD | Linux Mint (Cinnamon) |
| RAM 2–3 GB | Linux Mint (Xfce) atau Zorin OS Lite |
| RAM di bawah 2 GB, atau prosesor 32-bit | Tidak ada Linux yang cocok, jadi saran utamanya oper laptop atau ESU |

Kalau pengguna masih butuh aplikasi khusus Windows, ESU ditaruh paling atas. Kalau pengguna ingin tampilan
mirip Windows, Zorin OS ditaruh paling atas.

## Contoh lengkap

**Laptop 2017:** Intel Core i5-7200U, RAM 4 GB, HDD 500 GB, TPM 2.0, UEFI, Windows 64-bit.

1. Prosesor i5-7200U adalah generasi ke-7, tidak ada di daftar resmi: **tidak lulus**.
2. RAM tepat 4 GB: **perhatian**. Bagian lain: **lulus**.
3. Ada yang tidak lulus, jadi hasilnya **Pindah jalur**.
4. RAM 4 GB dan HDD, jadi sarannya **Linux Mint (Xfce)**, ditambah saran mengganti HDD dengan SSD.

**Celeron N4020 dengan eMMC 32 GB:** prosesor belum pasti (belum tahu), tetapi eMMC 32 GB tidak lulus.
Hasilnya **Pindah jalur**, karena "tidak lulus" mengalahkan "belum tahu".

**Core i5-8250U dengan TPM belum aktif:** prosesor generasi ke-8 lulus, TPM perlu diubah. Hasilnya
**Hampir siap**, dengan saran mengaktifkan TPM di pengaturan laptop.

## Cara membaca generasi prosesor

**Intel Core i3/i5/i7/i9**, dilihat dari angka modelnya:

| Angka model | Generasi | Contoh |
|---|---|---|
| 3 digit | 1 | i5 M 520 → generasi 1 |
| 4 digit diawali angka 1 | dua digit pertama | i5-1135G7 → generasi 11 |
| 4 digit lainnya | digit pertama | i5-7200U → 7, i5-8250U → 8 |
| 5 digit | dua digit pertama | i7-10510U → 10, i7-13700H → 13 |

Generasi 8 ke atas didukung, generasi 7 ke bawah tidak.

**AMD Ryzen**, dilihat dari digit pertama seri:
- Seri 1000 tidak didukung.
- Seri 2000 untuk laptop (akhiran U, H, G, GE, mis. 2500U) tidak didukung, karena memakai arsitektur generasi pertama (Raven Ridge).
- Ryzen 2000 desktop seperti 2600 didukung, begitu juga seri 3000 ke atas dan Ryzen AI.

**Celeron, Pentium, dan Athlon** selalu "belum pasti", karena daftar resmi Microsoft untuk prosesor ini disusun
per seri dan tidak selalu jelas. Untuk prosesor seperti ini, pengguna diarahkan ke PC Health Check.

## Kenapa memakai aturan tetap, bukan AI

1. **Transparan:** setiap hasil bisa dijelaskan alasannya, bagian per bagian.
2. **Konsisten:** jawaban yang sama selalu menghasilkan hasil yang sama.
3. **Bisa diuji:** aturannya diuji dengan 140 pengujian otomatis.
4. **Hemat sumber daya:** sesuai Modul 13 tentang *green computing*. Tugas sederhana tidak perlu model komputasi yang berat.

## Pertanyaan yang mungkin muncul

- **"Apakah hasilnya pasti?"** Tidak. Hasilnya perkiraan berdasarkan jawaban pengguna. Pemeriksa resminya tetap PC Health Check dari Microsoft.
- **"Kenapa RAM 4 GB hanya 'perhatian', bukan 'tidak lulus'?"** Karena 4 GB memenuhi syarat minimum Microsoft. Windows 11 bisa berjalan, hanya terasa berat.
- **"Apa yang terjadi kalau pengguna menjawab 'Tidak tahu' di semua pertanyaan?"** Semua bagian bernilai "belum tahu", jadi hasilnya "Perlu dipastikan" dan pengguna diarahkan ke PC Health Check.
- **"Data spesifikasi dikirim ke mana?"** Tidak ke mana-mana. Semua perhitungan berjalan di browser pengguna.
