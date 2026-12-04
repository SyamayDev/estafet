# -*- coding: utf-8 -*-
"""Isi Laporan Akhir Proyek Estafet (Kelompok 6), versi ringkas (target 14–16 halaman).

Versi lengkap sebelumnya tersimpan di riwayat git (commit ad2d2dd).

Markup ringan di dalam teks:
  *teks*      -> miring (istilah asing)
  \\*         -> tanda bintang biasa
  {T:kunci}   -> nomor tabel, mis. "Tabel 3.1"
  {G:kunci}   -> nomor gambar, mis. "Gambar 4.2"

Jenis blok:
  ("h1", teks)  ("h2", teks)  ("h3", teks)  ("p", teks)  ("pn", teks)
  ("ol", [item | (item, [subitem, ...]), ...])
  ("table", kunci, judul, [kepala], [[sel, ...], ...], [lebar_cm, ...])
  ("fig", kunci, berkas, judul, lebar_cm)
  ("figpair", kunci, berkas_a, berkas_b, judul_a, judul_b)
  ("refs", [entri, ...])
  ("toc", "isi")
"""

TITLE = (
    "Estafet: Sistem Web Pemeriksa Kelayakan Windows 11 dan Pemandu Migrasi Sistem Operasi "
    "untuk Keamanan Informasi dan Pengurangan Limbah Elektronik"
)

MEMBERS = [
    ("1", "Syahril Maimubdy", "261401130"),
    ("2", "Gilbert Kindly Maribur Panggabean", "261401127"),
    ("3", "Zafran Ali Ihsan Nasution", "261401071"),
    ("4", "Sabitha Sarah", "261401124"),
    ("5", "Askar Rasyid HA", "261401121"),
    ("6", "Glen Neal", "261401114"),
    ("7", "El Nino Vincitore", "261401117"),
    ("8", "M Faizul Khairi R", "261401026"),
]

D = "dokumentasi/"

# ── Bagian depan ─────────────────────────────────────────────────────────

FRONT = [
    ("h1", "KATA PENGANTAR"),
    ("p", "Puji syukur penulis panjatkan ke hadirat Tuhan Yang Maha Esa karena atas rahmat-Nya laporan akhir "
          "proyek berjudul “" + TITLE + "” dapat diselesaikan. Laporan ini disusun untuk memenuhi tugas proyek "
          "akhir mata kuliah Pengantar Ilmu Komputer di Program Studi S1 Ilmu Komputer, Fakultas Ilmu Komputer "
          "dan Teknologi Informasi, Universitas Sumatera Utara."),
    ("p", "Penulis mengucapkan terima kasih kepada:"),
    ("ol", [
        "Bapak Herriyance, S.T., M.Kom. (NIP 198010242010121002), selaku dosen pengampu mata kuliah Pengantar "
        "Ilmu Komputer;",
        "Kelompok 3 dan Kelompok 4, yang studi kasusnya menjadi dasar proyek ini;",
        "kedua orang tua penulis, atas doa dan dukungannya;",
        "seluruh anggota Kelompok 6, atas kerja sama selama pengerjaan proyek.",
    ]),
    ("p", "Penulis menyadari bahwa laporan ini masih memiliki kekurangan. Oleh karena itu, penulis mengharapkan "
          "kritik dan saran yang membangun. Semoga laporan ini bermanfaat bagi pembaca."),

    ("h1", "DAFTAR ISI"),
    ("toc", "isi"),
]

# ── BAB I ────────────────────────────────────────────────────────────────

BAB1 = [
    ("h1", "BAB I\nPENDAHULUAN"),
    ("h2", "1.1 Latar Belakang"),
    ("p", "Sejak 14 Oktober 2025, Windows 10 tidak lagi mendapat pembaruan keamanan gratis dari Microsoft "
          "(Microsoft, t.t.-b). Pengguna disarankan pindah ke Windows 11, tetapi Windows 11 meminta perangkat "
          "keras yang lebih baru. Akibatnya, banyak laptop yang sebenarnya masih berfungsi baik tidak bisa "
          "naik versi."),
    ("p", "Jumlah laptop yang terdampak sangat besar. Canalys memperkirakan sekitar 240 juta PC (Kelly, 2023), "
          "sedangkan PIRG memperkirakan sampai 400 juta PC (Speed, 2023). Pemiliknya biasanya hanya punya dua "
          "pilihan: membeli laptop baru, yang menambah limbah elektronik, atau tetap memakai Windows 10 tanpa "
          "pembaruan, yang membuat datanya mudah diserang."),
    ("p", "Masalah ini berhubungan dengan Modul 12 tentang CIA Triad dan Modul 13 tentang ketahanan informasi "
          "serta keberlanjutan lingkungan (Herriyance, 2026). Karena itu, Kelompok 6 membuat Estafet, sebuah "
          "situs web yang membantu pemilik laptop Windows 10 memeriksa apakah laptopnya bisa naik ke Windows 11. "
          "Jika tidak bisa, Estafet memberi pilihan lain yang aman agar laptop tidak langsung dibuang."),

    ("h2", "1.2 Rumusan Masalah"),
    ("ol", [
        "Bagaimana cara membantu pengguna memeriksa apakah laptop Windows 10 miliknya bisa naik ke Windows 11?",
        "Apa pilihan yang aman bagi laptop yang tidak bisa naik ke Windows 11 agar tidak langsung dibuang?",
        "Bagaimana menerapkan CIA Triad dan perlindungan privasi di dalam situs tersebut?",
    ]),

    ("h2", "1.3 Tujuan"),
    ("ol", [
        "Membuat situs web untuk memeriksa kelayakan laptop naik ke Windows 11.",
        "Memberi saran jalur pengganti, seperti pindah ke Linux, memakai ESU, atau mengoper laptop dengan aman.",
        "Menerapkan CIA Triad dan perlindungan privasi pada situs dan panduannya.",
    ]),

    ("h2", "1.4 Manfaat"),
    ("ol", [
        "Bagi pengguna: mendapat jawaban cepat dan panduan langkah demi langkah tanpa perlu menginstal aplikasi.",
        "Bagi lingkungan: laptop yang masih layak dapat dipakai lebih lama sehingga limbah elektronik berkurang.",
        "Bagi kelompok: dapat menerapkan materi kuliah pada masalah nyata.",
    ]),

    ("h2", "1.5 Batasan Masalah"),
    ("ol", [
        "Hasil pemeriksaan bersifat perkiraan. Pemeriksa resminya tetap aplikasi PC Health Check dari Microsoft.",
        "Data seperti jenis prosesor dan TPM diisi sendiri oleh pengguna karena tidak dapat dibaca oleh *browser*.",
        "Situs tidak memakai server, akun, atau basis data.",
        "Sistem pengganti yang disarankan dibatasi pada Linux Mint, Zorin OS, dan Ubuntu.",
    ]),
]

# ── BAB II ───────────────────────────────────────────────────────────────

BAB2 = [
    ("h1", "BAB II\nLANDASAN TEORI"),
    ("h2", "2.1 CIA Triad"),
    ("p", "Keamanan informasi bertujuan menjaga tiga hal yang disebut CIA Triad (Nieles dkk., 2017). Penjelasan "
          "singkat ketiganya disajikan pada {T:cia}."),
    ("table", "cia", "Tiga Pilar CIA Triad",
     ["Pilar", "Artinya", "Contoh Ancaman"],
     [
         ["Kerahasiaan (*confidentiality*)", "Data hanya bisa dibaca oleh yang berhak",
          "Kata sandi dicuri lewat celah keamanan"],
         ["Integritas (*integrity*)", "Data tidak boleh diubah diam-diam", "Nomor rekening tujuan transfer ditukar"],
         ["Ketersediaan (*availability*)", "Data dan laptop bisa dipakai saat dibutuhkan",
          "*Ransomware* mengunci berkas tugas"],
     ],
     [4.6, 5.8, 5.52]),
    ("p", "Laptop yang tidak lagi mendapat pembaruan keamanan mengancam ketiga pilar ini, karena celah "
          "keamanannya tidak pernah ditutup."),

    ("h2", "2.2 *Privacy by Design* dan *Defense in Depth*"),
    ("p", "Modul 13 menjelaskan bahwa keamanan dan privasi harus menjadi dasar rancangan sistem sejak awal "
          "(Herriyance, 2026). *Privacy by Design* berarti data pengguna dilindungi sejak awal, misalnya dengan "
          "tidak mengumpulkan data yang tidak perlu. *Defense in Depth* berarti perlindungan dibuat berlapis, "
          "sehingga jika satu lapisan gagal, lapisan lain masih melindungi."),

    ("h2", "2.3 Berakhirnya Windows 10 dan Syarat Windows 11"),
    ("p", "Windows 11 hanya dapat dipasang secara resmi pada perangkat yang memenuhi syarat pada {T:syarat} "
          "(Microsoft, t.t.-b). Syarat yang paling sering tidak terpenuhi oleh laptop lama adalah prosesor "
          "dan TPM."),
    ("table", "syarat", "Syarat Utama Windows 11",
     ["Komponen", "Syarat"],
     [
         ["Prosesor", "64-bit, minimal 2 inti, dan termasuk daftar yang didukung"],
         ["RAM", "Minimal 4 GB"],
         ["Penyimpanan", "Minimal 64 GB"],
         ["Firmware", "UEFI dengan Secure Boot"],
         ["TPM (chip keamanan)", "Versi 2.0"],
     ],
     [5.0, 10.92]),
    ("p", "Bagi yang belum bisa pindah, Microsoft menyediakan *Extended Security Updates* (ESU), yaitu "
          "perpanjangan pembaruan keamanan Windows 10 sampai 12 Oktober 2027 (Microsoft, t.t.-a). ESU hanya "
          "menunda masalah karena tidak membawa fitur baru."),

    ("h2", "2.4 Limbah Elektronik dan Kedaulatan Digital"),
    ("p", "Modul 13 menjelaskan bahwa karya digital punya jejak fisik, salah satunya limbah elektronik dari "
          "pergantian perangkat yang terlalu cepat (Herriyance, 2026). Pada kasus Windows 10, laptop dianggap "
          "usang bukan karena rusak, tetapi karena keputusan satu perusahaan. Kondisi bergantung pada satu "
          "perusahaan ini disebut *vendor lock-in*."),
    ("p", "Salah satu jalan keluarnya adalah perangkat lunak terbuka seperti Linux, yang dapat memperpanjang umur "
          "laptop dan mengurangi limbah elektronik (DeMaio, 2025). Kampanye End of 10 juga mengajak pengguna "
          "memasang Linux di komputer lama yang masih berfungsi (Garn, 2026). Di Jerman, negara bagian "
          "Schleswig-Holstein beralih ke perangkat lunak terbuka dan menghemat sekitar 15 juta euro, walaupun "
          "proses perpindahannya sempat mengalami kendala (Pitel, 2026)."),

    ("h2", "2.5 Studi Kasus Kelompok 3 dan Kelompok 4"),
    ("p", "Kelompok 3 membuat video animasi pembelajaran tentang CIA Triad dengan tokoh seorang mahasiswa yang "
          "khawatir akan keamanan digitalnya. Kelompok 4 membahas berakhirnya dukungan Windows 10 dari sisi "
          "limbah elektronik dan ketergantungan pada satu perusahaan."),
    ("p", "Estafet menggabungkan keduanya. Masalahnya diambil dari studi kasus Kelompok 4, sedangkan cara "
          "penyampaiannya mengikuti Kelompok 3, yaitu melalui tokoh mahasiswa bernama Raka di video penjelasan."),
]

# ── BAB III ──────────────────────────────────────────────────────────────

BAB3 = [
    ("h1", "BAB III\nMETODE DAN PERANCANGAN"),
    ("h2", "3.1 Tahapan Pengerjaan"),
    ("p", "Pengerjaan dibagi menjadi delapan tahap, yaitu kerangka situs, logika pemeriksaan, halaman cek, "
          "halaman hasil, panduan, halaman utama, video, dan penyelesaian. Setiap tahap baru dianggap selesai "
          "jika situs lulus pemeriksaan kode, pengujian otomatis, dan proses *build* tanpa galat."),

    ("h2", "3.2 Alur Penggunaan"),
    ("p", "Alur penggunaan Estafet dibuat sesederhana mungkin, yaitu sebagai berikut."),
    ("ol", [
        "Pengguna membuka halaman utama dan menekan tombol “Cek laptopku”.",
        "Pengguna menjawab delapan pertanyaan singkat tentang laptopnya, seperti prosesor, RAM, penyimpanan, dan "
        "TPM. Setiap pertanyaan dilengkapi petunjuk cara melihatnya dan pilihan “Tidak tahu”.",
        "Estafet menampilkan hasil pemeriksaan dan jalur yang disarankan.",
        "Pengguna membuka panduan sesuai jalurnya dan mengikuti langkah-langkahnya.",
    ]),

    ("h2", "3.3 Cara Estafet Menentukan Hasil"),
    ("p", "Jawaban pengguna dicocokkan dengan syarat Windows 11 menggunakan aturan yang tetap, bukan kecerdasan "
          "buatan. Hasilnya berupa salah satu dari lima kemungkinan pada {T:hasil}."),
    ("table", "hasil", "Lima Kemungkinan Hasil Pemeriksaan",
     ["Hasil", "Artinya", "Saran Utama"],
     [
         ["Siap naik", "Semua syarat terpenuhi", "Upgrade ke Windows 11"],
         ["Hampir siap", "Ada pengaturan yang perlu diubah, misalnya TPM belum aktif", "Ubah pengaturan, lalu upgrade"],
         ["Perlu dipastikan", "Ada data yang belum jelas", "Cek dengan PC Health Check"],
         ["Pindah jalur", "Ada syarat yang tidak bisa dipenuhi", "Pindah ke Linux, memakai ESU, atau oper laptop"],
         ["Sudah Windows 11", "Laptop sudah memakai Windows 11", "Amankan pengaturannya"],
     ],
     [3.6, 6.6, 5.72]),
    ("p", "Jika laptop harus pindah jalur, Estafet menyarankan versi Linux yang cocok dengan RAM dan "
          "penyimpanannya. Contohnya, Linux Mint (Xfce) disarankan untuk laptop dengan RAM 4 GB dan HDD karena "
          "lebih ringan."),

    ("h2", "3.4 Perancangan Tampilan dan Video"),
    ("p", "Tampilan memakai tiga warna utama, yaitu abu gelap, krem, dan biru terang, dengan tema label daur "
          "ulang elektronik. Semua teks memakai bahasa Indonesia sederhana, dan istilah teknis seperti TPM "
          "diberi penjelasan singkat."),
    ("p", "Video penjelasan berdurasi 90 detik dan dibuat dengan Remotion. Isinya adalah kisah Raka, seorang "
          "mahasiswa dengan laptop tahun 2017 yang tidak bisa naik ke Windows 11. Video lalu menjelaskan CIA "
          "Triad dengan contoh sederhana, memperkenalkan Estafet, dan mengajak penonton memeriksa laptopnya."),

    ("h2", "3.5 Alat yang Digunakan"),
    ("p", "Situs dibuat dengan React, TypeScript, Vite, dan Tailwind CSS. Video dibuat dengan Remotion, pengujian "
          "otomatis memakai Vitest dan Playwright, dan laporan disusun dengan Microsoft Word. Kelompok juga "
          "memakai Claude Code sebagai asisten AI untuk membantu menulis kode dan draf laporan."),
]

# ── BAB IV ───────────────────────────────────────────────────────────────

BAB4 = [
    ("h1", "BAB IV\nHASIL DAN PEMBAHASAN"),
    ("h2", "4.1 Hasil"),
    ("p", "Halaman utama menampilkan judul “Windows 10 berhenti. Laptopmu belum.”, tombol untuk mulai memeriksa, "
          "video penjelasan, serta penjelasan masalah dan CIA Triad. Tampilannya ditunjukkan pada {G:hero}."),
    ("fig", "hero", D + "01-landing-hero.jpg", "Halaman Utama Estafet", 14),
    ("p", "Halaman pemeriksaan menampilkan satu pertanyaan per layar beserta petunjuknya. Setelah semua "
          "pertanyaan dijawab, halaman hasil menampilkan putusan dan jalur yang disarankan, seperti pada "
          "{G:cekhasil}."),
    ("figpair", "cekhasil", D + "08-cek-prosesor.jpg", D + "12-hasil-pindah.jpg",
     "Halaman Pemeriksaan", "Saran Jalur pada Halaman Hasil"),
    ("p", "Estafet juga menyediakan lima panduan, yaitu upgrade ke Windows 11, menyiapkan TPM dan Secure Boot, "
          "pindah ke Linux, mendaftar ESU, dan mengoper laptop dengan aman. Contoh panduan dan cuplikan video "
          "ditunjukkan pada {G:panduan}."),
    ("figpair", "panduan", D + "14-panduan-linux.jpg", D + "video-s5.jpg",
     "Panduan Pindah ke Linux", "Cuplikan Video Bagian CIA Triad"),

    ("h2", "4.2 Pembahasan"),
    ("p", "Setiap fitur Estafet dibuat agar sesuai dengan materi kuliah. Hubungan fitur dengan materi disajikan "
          "pada {T:materi}."),
    ("table", "materi", "Hubungan Fitur Estafet dengan Materi Kuliah",
     ["Fitur Estafet", "Materi"],
     [
         ["Data pengguna tidak dikirim ke server dan tidak ada *cookie*", "*Privacy by Design*; kerahasiaan"],
         ["Panduan menyarankan enkripsi dan verifikasi dua langkah (2FA)", "Kerahasiaan"],
         ["Panduan mengajarkan cara mengecek keaslian berkas (*checksum*)", "Integritas"],
         ["Pencadangan data selalu menjadi langkah pertama", "Ketersediaan"],
         ["Perlindungan berlapis: Secure Boot, TPM, enkripsi, dan 2FA", "*Defense in Depth*"],
         ["Saran pindah ke Linux agar laptop tidak dibuang", "Limbah elektronik dan kedaulatan digital"],
         ["Aturan sederhana tanpa kecerdasan buatan", "*Green computing* (hemat sumber daya)"],
         ["Video kisah Raka tentang CIA Triad", "Modul 12 (studi kasus Kelompok 3)"],
     ],
     [9.4, 6.52]),
    ("p", "Estafet tetap memiliki keterbatasan. Hasilnya hanya perkiraan, sehingga untuk beberapa prosesor "
          "pengguna tetap perlu memakai PC Health Check. Situs juga belum di-*deploy*, video tutorial di panduan "
          "belum diisi, dan belum diuji oleh pengguna sungguhan. Selain itu, lisensi gratis Remotion hanya untuk "
          "tim berisi paling banyak tiga orang (Remotion AG, t.t.), sehingga statusnya perlu dipastikan karena "
          "kelompok ini beranggotakan delapan orang."),
]

# ── BAB V ────────────────────────────────────────────────────────────────

BAB5 = [
    ("h1", "BAB V\nPENUTUP"),
    ("h2", "5.1 Kesimpulan"),
    ("ol", [
        "Estafet berhasil dibuat untuk membantu pengguna memeriksa kelayakan laptop Windows 10 naik ke Windows 11 "
        "dengan cepat, langsung di *browser*.",
        "Laptop yang tidak memenuhi syarat diberi pilihan aman, yaitu pindah ke Linux, memakai ESU sementara, atau "
        "dioper dengan benar, sehingga tidak langsung menjadi limbah elektronik.",
        "CIA Triad dan *Privacy by Design* diterapkan melalui daftar periksa keamanan di setiap panduan dan situs "
        "yang tidak mengumpulkan data pengguna.",
    ]),
    ("h2", "5.2 Saran"),
    ("ol", [
        "Menguji Estafet dengan pengguna sungguhan, misalnya mahasiswa yang memiliki laptop lama.",
        "Men-*deploy* situs dan mengisi video tutorial di setiap panduan.",
        "Menambah pilihan bahasa dan versi Linux lainnya.",
    ]),
]

# ── Daftar Pustaka (APA 7, urut abjad) ─────────────────────────────────

REFS = [
    "DeMaio, D. (2025, 15 September). *Cantillon lessons guide shift to open-source*. openSUSE News. "
    "https://news.opensuse.org/2025/09/15/cantillon-lessons-guide-shift-to-open-source",
    "Garn, D. (2026, 18 Maret). *The End of 10: How Linux could help Windows 10 PCs live on*. TechTarget. "
    "https://www.techtarget.com/enterprise-software/feature/The-End-of-10-How-Linux-could-help-Windows-10-PCs-live-on",
    "Herriyance. (2026). *Modul 13: Dampak sosial & ketahanan informasi* [Materi kuliah Pengantar Ilmu Komputer]. "
    "Program Studi S1 Ilmu Komputer, Universitas Sumatera Utara.",
    "Kelly, R. (2023, 21 Desember). *Windows 10 end of life could prompt torrent of e-waste as 240 million devices "
    "set for scrapheap*. ITPro. https://www.itpro.com/software/windows/windows-10-end-of-life-could-prompt-torrent-"
    "of-e-waste-as-240-million-devices-set-for-scrapheap",
    "Microsoft. (t.t.-a). *Windows 10 consumer extended security updates (ESU)*. Diakses pada 3 Desember 2026, "
    "dari https://www.microsoft.com/windows/extended-security-updates",
    "Microsoft. (t.t.-b). *Windows 11 specs and system requirements*. Diakses pada 3 Desember 2026, dari "
    "https://www.microsoft.com/windows/windows-11-specifications",
    "Nieles, M., Dempsey, K., & Pillitteri, V. Y. (2017). *An introduction to information security* (NIST Special "
    "Publication 800-12 Rev. 1). National Institute of Standards and Technology. "
    "https://doi.org/10.6028/NIST.SP.800-12r1",
    "Pitel, L. (2026, 4 April). *Inside the German state trying to break free from Microsoft*. The Irish Times. "
    "https://www.irishtimes.com/business/2026/04/04/inside-the-german-state-trying-to-break-free-from-microsoft/",
    "Remotion AG. (t.t.). *Licensing*. Diakses pada 3 Desember 2026, dari https://www.remotion.dev/license",
    "Speed, R. (2023, 27 Oktober). *PIRG petitions Microsoft to extend the life of Windows 10*. The Register. "
    "https://www.theregister.com/2023/10/27/microsoft_petitioned_to_keep_windows/",
]

BACK = [
    ("h1", "DAFTAR PUSTAKA"),
    ("refs", REFS),
]

MAIN = BAB1 + BAB2 + BAB3 + BAB4 + BAB5 + BACK
