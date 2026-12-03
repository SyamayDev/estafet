# -*- coding: utf-8 -*-
"""Isi Laporan Akhir Proyek Estafet (Kelompok 6).

Markup ringan di dalam teks:
  *teks*      -> miring (istilah asing)
  {T:kunci}   -> nomor tabel, mis. "Tabel 3.1"
  {G:kunci}   -> nomor gambar, mis. "Gambar 4.2"

Jenis blok:
  ("h1", teks)  ("h2", teks)  ("h3", teks)  ("p", teks)  ("pn", teks)  -> paragraf tanpa indentasi
  ("ol", [item | (item, [subitem, ...]), ...])
  ("table", kunci, judul, [kepala], [[sel, ...], ...], [lebar_cm, ...])
  ("fig", kunci, berkas, judul, lebar_cm)
  ("figpair", kunci, berkas_a, berkas_b, judul_a, judul_b)
  ("lampfig", berkas, keterangan, lebar_cm)
  ("lamppair", berkas_a, berkas_b, keterangan_a, keterangan_b)
  ("lamptable", keterangan, [kepala], [[sel, ...], ...], [lebar_cm, ...])
  ("refs", [entri, ...])
  ("toc", "isi" | "tabel" | "gambar")
"""

TITLE = (
    "Estafet: Sistem Web Pemeriksa Kelayakan Windows 11 dan Pemandu Migrasi Sistem Operasi "
    "untuk Keamanan Informasi dan Pengurangan Limbah Elektronik"
)

MEMBERS = [
    ("1", "Gilbert Kindly Maribur Panggabean", "261401127"),
    ("2", "Syahril Maimubdy", "261401130"),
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
    ("p", "Proyek ini tidak akan selesai tanpa bantuan berbagai pihak. Oleh karena itu, penulis mengucapkan "
          "terima kasih kepada:"),
    ("ol", [
        "Bapak Herriyance, S.T., M.Kom. (NIP 198010242010121002), selaku dosen pengampu mata kuliah Pengantar "
        "Ilmu Komputer;",
        "Kelompok 3 dan Kelompok 4, yang studi kasusnya menjadi dasar proyek ini;",
        "kedua orang tua penulis, atas doa dan dukungannya;",
        "seluruh anggota Kelompok 6, atas kerja sama selama pengerjaan proyek.",
    ]),
    ("p", "Penulis menyadari bahwa laporan ini masih memiliki kekurangan, baik dari sisi isi maupun penyajian. "
          "Oleh karena itu, penulis mengharapkan kritik dan saran yang membangun. Semoga laporan ini bermanfaat "
          "bagi pembaca, terutama bagi pemilik laptop yang sedang menimbang nasib perangkatnya setelah "
          "dukungan Windows 10 berakhir."),

    ("h1", "DAFTAR ISI"),
    ("toc", "isi"),
    ("h1", "DAFTAR TABEL"),
    ("toc", "tabel"),
    ("h1", "DAFTAR GAMBAR"),
    ("toc", "gambar"),

    ("h1", "RINGKASAN"),
    ("p", "Microsoft menghentikan dukungan gratis Windows 10 pada 14 Oktober 2025, sedangkan Windows 11 "
          "mensyaratkan prosesor yang didukung, TPM 2.0, dan firmware UEFI yang mendukung Secure Boot. Akibatnya, "
          "banyak laptop yang masih berfungsi tidak bisa naik versi dan terancam dipakai tanpa pembaruan keamanan "
          "atau dibuang menjadi limbah elektronik. Kondisi ini menyentuh dua materi kuliah sekaligus, yaitu CIA "
          "Triad pada Modul 12 serta ketahanan informasi dan keberlanjutan ekologis pada Modul 13."),
    ("p", "Proyek ini bertujuan membangun Estafet, sebuah situs web statis yang membantu pemilik laptop "
          "Windows 10 memeriksa kelayakan naik ke Windows 11, memilih jalur pengganti bila tidak layak, dan "
          "berpindah dengan aman. Proyek ini juga bertujuan menyampaikan konsep CIA Triad kepada pengguna awam "
          "melalui video *motion graphic*."),
    ("p", "Pengerjaan dilakukan dalam delapan fase berurutan, dan setiap fase harus lulus pemeriksaan tipe, "
          "pengujian unit, dan proses *build* sebelum fase berikutnya dimulai. Estafet dibangun dengan React, "
          "TypeScript, Vite, dan Tailwind CSS, sedangkan videonya dibuat dengan Remotion. Keputusan kelayakan "
          "dibuat oleh mesin aturan deterministik yang berjalan sepenuhnya di *browser*, tanpa *backend*, "
          "*cookie*, atau pelacak."),
    ("p", "Hasilnya adalah situs dengan pemeriksaan delapan langkah, halaman hasil dengan lima kemungkinan "
          "putusan, lima panduan migrasi, dan video penjelasan berdurasi 90 detik. Sebanyak 140 kasus uji unit "
          "pada lima berkas lulus seluruhnya, dan 30 skenario pengujian *black-box* dengan Playwright memberikan "
          "hasil sesuai harapan. *Chunk* JavaScript awal berukuran 97,53 kB setelah dikompresi, dan pustaka video "
          "baru dimuat setelah pengguna menekan tombol putar."),
    ("p", "Estafet menunjukkan bahwa keputusan tentang nasib sebuah laptop dapat dibantu dengan alat yang ringan, "
          "menjaga privasi, dan menerapkan CIA Triad di setiap jalurnya. Hasil pemeriksaannya tetap bersifat "
          "perkiraan, sehingga aplikasi resmi PC Health Check masih diperlukan untuk prosesor yang statusnya "
          "belum pasti."),
    ("pn", "Kata kunci: CIA Triad; *Privacy by Design*; limbah elektronik; Windows 11; Linux; kedaulatan digital."),
]

# ── BAB I ────────────────────────────────────────────────────────────────

BAB1 = [
    ("h1", "BAB I\nPENDAHULUAN"),
    ("h2", "1.1 Latar Belakang"),
    ("p", "Microsoft menghentikan dukungan untuk Windows 10 pada 14 Oktober 2025 (Microsoft, t.t.-b). Sejak "
          "tanggal itu, perangkat yang tetap memakai Windows 10 tidak lagi menerima pembaruan keamanan gratis, "
          "kecuali pemiliknya mendaftar program *Extended Security Updates* (ESU). Bagi pengguna rumahan, ESU "
          "hanya berlaku sampai 12 Oktober 2027 dan hanya memberi pembaruan keamanan (Microsoft, t.t.-a). Jalan "
          "keluar jangka panjang yang ditawarkan adalah naik ke Windows 11."),
    ("p", "Windows 11 menetapkan syarat perangkat keras yang lebih ketat. Prosesor harus 64-bit, memiliki "
          "minimal dua inti, dan termasuk dalam daftar yang didukung, sedangkan RAM minimal 4 GB dan penyimpanan "
          "minimal 64 GB. Firmware harus UEFI yang mendukung Secure Boot, dan perangkat harus memiliki *Trusted "
          "Platform Module* (TPM) versi 2.0 (Microsoft, 2026). Untuk prosesor Intel, daftar yang didukung dimulai "
          "dari generasi ke-8 (Microsoft, 2025), sehingga banyak laptop lama yang masih berfungsi baik tidak bisa "
          "naik versi secara resmi."),
    ("p", "Jumlah perangkat yang terdampak tidak kecil, walaupun perkiraannya berbeda-beda. Analis Canalys "
          "memperkirakan hingga 240 juta PC di seluruh dunia bisa tersingkir akibat peralihan ke Windows 11 "
          "(Kelly, 2023). Kelompok advokasi PIRG memperkirakan sekitar 400 juta PC tidak bisa beralih ke "
          "Windows 11 (Speed, 2023). Angka-angka ini adalah estimasi, tetapi arahnya sama: keputusan perangkat "
          "lunak dapat mendorong perangkat keras yang masih layak menuju tempat pembuangan."),
    ("p", "Pemilik laptop yang tidak memenuhi syarat biasanya hanya ditawari dua pilihan yang sama-sama "
          "merugikan. Pilihan pertama adalah membeli perangkat baru, yang memerlukan biaya dan menambah limbah "
          "elektronik (*e-waste*). Pilihan kedua adalah tetap memakai Windows 10 tanpa pembaruan, sehingga celah "
          "keamanan tidak lagi ditambal. Dari sudut CIA Triad, sistem tanpa pembaruan mengancam kerahasiaan, "
          "integritas, dan ketersediaan informasi penggunanya (Nieles dkk., 2017)."),
    ("p", "Situasi ini juga memperlihatkan ketergantungan pada satu vendor. Organisasi pada dasarnya dihadapkan "
          "pada pilihan melanjutkan ESU dengan biaya yang terus naik atau mengganti perangkat keras (Mahiques, "
          "2025). Di sisi lain, distribusi Linux dapat memperpanjang umur perangkat keras dan mengurangi "
          "*e-waste* (DeMaio, 2025). Kampanye End of 10 secara khusus mengajak pengguna memindahkan komputer lama "
          "yang masih berfungsi ke Linux (Garn, 2026)."),
    ("p", "Persoalan di atas berkaitan langsung dengan materi mata kuliah Pengantar Ilmu Komputer. Modul 12 "
          "membahas CIA Triad, sedangkan Modul 13 membahas ketahanan informasi, privasi, dan keamanan sebagai "
          "tanggung jawab sosial, serta keberlanjutan ekologis dan kedaulatan digital (Herriyance, 2026). "
          "Kelompok 3 mengangkat CIA Triad melalui video animasi tentang seorang mahasiswa yang khawatir akan "
          "keamanan digitalnya. Kelompok 4 mengangkat studi kasus berakhirnya dukungan Windows 10 dari sisi "
          "limbah elektronik dan ketergantungan vendor."),
    ("p", "Kelompok 6 menggabungkan kedua studi kasus tersebut ke dalam satu proyek bernama Estafet. Estafet "
          "adalah situs web statis yang membantu pemilik laptop Windows 10 memeriksa kelayakan naik ke Windows 11, "
          "memilih jalur pengganti bila tidak layak, lalu berpindah dengan panduan yang memuat daftar periksa "
          "keamanan. Namanya diambil dari lari estafet. Laptop diperlakukan sebagai pelari yang belum selesai, "
          "sehingga tongkatnya dioper ke jalur berikutnya, bukan dibuang."),

    ("h2", "1.2 Rumusan Masalah"),
    ("p", "Berdasarkan latar belakang tersebut, rumusan masalah proyek ini adalah sebagai berikut."),
    ("ol", [
        "Bagaimana merancang sistem web yang dapat memperkirakan kelayakan laptop Windows 10 untuk naik ke "
        "Windows 11 berdasarkan syarat resmi Microsoft tanpa mengirim data pengguna ke server?",
        "Bagaimana sistem tersebut menentukan jalur pengganti yang aman bagi laptop yang tidak memenuhi syarat, "
        "agar laptop tidak langsung menjadi limbah elektronik?",
        "Bagaimana prinsip CIA Triad dan *Privacy by Design* diterapkan pada rancangan sistem dan panduan "
        "migrasinya?",
        "Bagaimana konsep CIA Triad dan studi kasus berakhirnya dukungan Windows 10 disampaikan kepada pengguna "
        "awam melalui video *motion graphic*?",
    ]),

    ("h2", "1.3 Tujuan"),
    ("p", "Tujuan proyek ini adalah sebagai berikut."),
    ("ol", [
        "Membangun sistem web yang memperkirakan kelayakan laptop Windows 10 untuk naik ke Windows 11 dengan "
        "mesin aturan deterministik yang berjalan sepenuhnya di *browser*.",
        "Menyusun aturan rekomendasi jalur pengganti, yaitu Windows 11, Linux, ESU, atau mengoper laptop dengan "
        "aman, yang disesuaikan dengan spesifikasi dan kebutuhan pengguna.",
        "Menerapkan CIA Triad dan *Privacy by Design* dalam bentuk daftar periksa keamanan, verifikasi "
        "*checksum*, pencadangan data, serta arsitektur tanpa *backend* dan pelacak.",
        "Membuat video *motion graphic* berdurasi 90 detik yang menjelaskan CIA Triad dan masalah Windows 10 "
        "melalui kisah seorang mahasiswa pemilik laptop lama.",
    ]),

    ("h2", "1.4 Manfaat"),
    ("p", "Manfaat yang diharapkan dari proyek ini adalah sebagai berikut."),
    ("ol", [
        ("Bagi pengguna laptop:", [
            "mendapat perkiraan kelayakan Windows 11 dalam waktu singkat tanpa menginstal aplikasi;",
            "mendapat panduan langkah demi langkah untuk jalur yang paling sesuai dengan laptopnya;",
            "memahami langkah keamanan dasar, seperti pencadangan, enkripsi, dan verifikasi *checksum*.",
        ]),
        ("Bagi lingkungan:", [
            "membantu memperpanjang umur pakai laptop yang masih berfungsi;",
            "mengurangi kemungkinan perangkat yang masih layak dibuang menjadi limbah elektronik.",
        ]),
        ("Bagi kelompok sebagai mahasiswa:", [
            "menerapkan materi CIA Triad dan dampak sosial komputasi pada masalah nyata;",
            "berlatih merancang perangkat lunak yang menghormati privasi dan aksesibilitas;",
            "berlatih menguji perangkat lunak secara otomatis dan mendokumentasikan hasilnya.",
        ]),
    ]),

    ("h2", "1.5 Batasan Masalah"),
    ("p", "Agar pembahasan tetap terarah, proyek ini dibatasi sebagai berikut."),
    ("ol", [
        "Hasil pemeriksaan Estafet bersifat perkiraan. Pemeriksa resmi kelayakan Windows 11 adalah aplikasi "
        "PC Health Check dari Microsoft.",
        "*Browser* tidak dapat membaca model prosesor, keberadaan TPM, atau status Secure Boot, sehingga data "
        "tersebut diisi sendiri oleh pengguna dengan bantuan panduan bergambar.",
        "Syarat grafis DirectX 12 dan layar 720p tidak ditanyakan karena hampir semua laptop yang lolos syarat "
        "prosesor juga lolos kedua syarat tersebut.",
        "Sistem tidak memiliki *backend*, basis data, akun pengguna, *cookie*, maupun pelacak, sehingga seluruh "
        "pemrosesan terjadi di *browser*.",
        "Distribusi Linux yang dicakup terbatas pada Linux Mint (Cinnamon dan Xfce), Zorin OS (Core dan Lite), "
        "dan Ubuntu 26.04 LTS untuk prosesor x86 64-bit.",
        "Antarmuka berbahasa Indonesia, kecuali slogan dan label yang memang tampil berbahasa Inggris di layar "
        "Windows.",
        "Sistem tidak menyarankan cara mengakali syarat Windows 11 dalam bentuk apa pun.",
    ]),
]

# ── BAB II ───────────────────────────────────────────────────────────────

BAB2 = [
    ("h1", "BAB II\nLANDASAN TEORI"),
    ("h2", "2.1 Keamanan Informasi dan CIA Triad"),
    ("p", "Keamanan informasi adalah perlindungan informasi dan sistem informasi dari akses, penggunaan, "
          "pengungkapan, gangguan, perubahan, atau perusakan yang tidak sah, dengan tujuan menjaga kerahasiaan, "
          "integritas, dan ketersediaan (Nieles dkk., 2017). Ketiga tujuan itu dikenal sebagai CIA Triad, dari "
          "*confidentiality*, *integrity*, dan *availability*. CIA Triad menjadi kerangka dasar untuk menilai "
          "apakah suatu kontrol keamanan sudah memadai."),
    ("p", "Kerahasiaan berarti menjaga batasan yang sah atas akses dan pengungkapan informasi (Nieles dkk., "
          "2017). Contoh pelanggarannya adalah kata sandi atau dokumen pribadi yang terbaca oleh pihak yang tidak "
          "berhak. Kontrol yang umum dipakai untuk menjaga kerahasiaan adalah enkripsi dan autentikasi dua "
          "langkah (2FA)."),
    ("p", "Integritas berarti mencegah perubahan atau perusakan informasi secara tidak sah, termasuk menjamin "
          "keaslian dan nirsangkal informasi (Nieles dkk., 2017). Integritas data berarti data tidak diubah tanpa "
          "izin, baik saat disimpan, diproses, maupun dikirim. Contohnya adalah nomor rekening tujuan transfer "
          "yang ditukar diam-diam, atau penginstal sistem operasi palsu yang disisipi program jahat."),
    ("p", "Ketersediaan berarti menjamin akses dan pemakaian informasi secara tepat waktu dan andal (Nieles "
          "dkk., 2017). Ancaman yang paling dikenal terhadap ketersediaan adalah *ransomware*, yaitu program jahat "
          "yang mengunci berkas lalu meminta tebusan. Pencadangan data secara teratur adalah kontrol dasar untuk "
          "menjaga ketersediaan."),
    ("p", "Anderson (2020) memandang rekayasa keamanan sebagai upaya membangun sistem yang tetap dapat "
          "diandalkan ketika menghadapi niat jahat, kesalahan, maupun kecelakaan. Dalam kerangkanya, keamanan "
          "dibentuk oleh kebijakan, mekanisme, jaminan, dan insentif. Pada sistem operasi yang tidak lagi "
          "menerima pembaruan keamanan, mekanisme perlindungannya berhenti berkembang, sementara teknik serangan "
          "terus bertambah. Karena itu, sistem operasi tanpa pembaruan menjadi ancaman bagi ketiga unsur CIA "
          "Triad sekaligus."),

    ("h2", "2.2 Ketahanan Informasi, Privasi, dan *Privacy by Design*"),
    ("p", "Modul 13 menjelaskan bahwa ketahanan informasi (*information resilience*) tidak hanya berarti sistem "
          "tetap menyala saat terjadi serangan siber. Ketahanan informasi juga mencakup integritas kebenaran "
          "informasi, ketersediaan layanan esensial, dan perlindungan data pribadi masyarakat (Herriyance, 2026). "
          "Kebocoran data dan arsitektur autentikasi yang lemah dapat merugikan kelompok rentan secara tidak "
          "proporsional."),
    ("p", "Modul yang sama memperkenalkan *Privacy by Design* dan *Defense in Depth* sebagai pendekatan yang "
          "menempatkan keamanan dan privasi sebagai fondasi arsitektur sistem sejak awal (Herriyance, 2026). "
          "*Privacy by Design* berarti perlindungan privasi dirancang sejak tahap awal dan menjadi pengaturan "
          "bawaan, bukan tambalan setelah produk dirilis. Dalam praktik, prinsip ini dapat diwujudkan dengan "
          "mengumpulkan data seminimal mungkin dan memproses data di perangkat pengguna."),
    ("p", "*Defense in Depth* adalah prinsip keamanan yang melindungi informasi dan sistem dengan menerapkan "
          "penangkal berlapis (Nieles dkk., 2017). Kegagalan satu lapisan tidak langsung membuat seluruh sistem "
          "terbuka. Pada sebuah laptop, lapisan itu dapat berupa Secure Boot yang memastikan hanya sistem "
          "tepercaya yang dijalankan, TPM yang menyimpan kunci enkripsi, enkripsi disk, 2FA pada akun, dan "
          "pencadangan data. Setiap lapisan melindungi unsur CIA yang berbeda, sehingga gabungannya lebih tahan "
          "daripada satu kontrol tunggal."),

    ("h2", "2.3 Berakhirnya Dukungan Windows 10 dan Syarat Windows 11"),
    ("p", "Windows 10 mencapai akhir dukungan pada 14 Oktober 2025 (Microsoft, t.t.-b). Perangkat yang ingin "
          "tetap aman memiliki dua jalan resmi, yaitu naik ke Windows 11 atau mendaftar ESU. Syarat minimum "
          "perangkat keras Windows 11 menurut Microsoft (2026) disajikan pada {T:syarat11}."),
    ("table", "syarat11", "Syarat Minimum Perangkat Keras Windows 11",
     ["Komponen", "Syarat Minimum"],
     [
         ["Prosesor", "1 GHz atau lebih cepat, minimal 2 inti, 64-bit, dan termasuk dalam daftar prosesor yang didukung"],
         ["RAM", "4 GB atau lebih"],
         ["Penyimpanan", "64 GB atau lebih"],
         ["Firmware sistem", "UEFI, mendukung Secure Boot"],
         ["TPM", "*Trusted Platform Module* versi 2.0"],
         ["Kartu grafis", "Kompatibel dengan DirectX 12 atau lebih baru, dengan *driver* WDDM 2.0"],
         ["Layar", "Resolusi 720p, lebih besar dari 9 inci, 8 bit per kanal warna"],
     ],
     [4.0, 11.92]),
    ("p", "Daftar prosesor yang didukung menjadi syarat yang paling sering menggagalkan laptop lama. Untuk "
          "Intel, daftar resmi dimulai dari prosesor Core generasi ke-8, dan generasi berikutnya yang memenuhi "
          "prinsip yang sama dianggap didukung walaupun belum tercantum (Microsoft, 2025). Upgrade melalui "
          "Windows Update mensyaratkan Windows 10 versi 2004 atau lebih baru. Windows 11 Home juga memerlukan "
          "koneksi internet dan akun Microsoft saat penyiapan pertama (Microsoft, 2026)."),
    ("p", "ESU untuk konsumen menyediakan pembaruan keamanan sampai 12 Oktober 2027 bagi perangkat Windows 10 "
          "versi 22H2 edisi Home, Pro, Pro Education, dan Workstations (Microsoft, t.t.-a). Pendaftaran dapat "
          "dilakukan tanpa biaya tambahan dengan menyinkronkan pengaturan PC, menukar 1.000 poin Microsoft "
          "Rewards, atau membayar sekali sebesar US$30 atau setara mata uang lokal. Satu lisensi ESU dapat "
          "dipakai untuk paling banyak 10 perangkat. ESU tidak membawa fitur baru, sehingga sifatnya hanya "
          "menunda masalah."),

    ("h2", "2.4 Limbah Elektronik dan *Green Computing*"),
    ("p", "Modul 13 menegaskan bahwa karya digital memiliki jejak fisik yang nyata, yaitu konsumsi listrik "
          "pusat data, kebutuhan air untuk pendinginan, dan limbah elektronik dari siklus pembaruan perangkat "
          "keras yang cepat (Herriyance, 2026). Berakhirnya dukungan Windows 10 adalah contoh siklus semacam itu. "
          "Penyebab perangkat dianggap tidak layak bukan kerusakan fisik, melainkan keputusan perangkat lunak."),
    ("p", "Canalys memperkirakan hingga 240 juta PC di seluruh dunia bisa tersingkir akibat peralihan ke "
          "Windows 11, dan banyak di antaranya diperkirakan berakhir di tempat pembuangan (Kelly, 2023). PIRG "
          "memberi perkiraan yang lebih tinggi, yaitu sekitar 400 juta PC yang tidak bisa beralih ke Windows 11 "
          "(Speed, 2023). Kedua angka adalah estimasi dari analis dan kelompok advokasi, sehingga dibaca sebagai "
          "gambaran skala, bukan hitungan pasti."),
    ("p", "*Green computing* menuntut ilmuwan komputer memilih arsitektur yang proporsional dengan kebutuhan "
          "(Herriyance, 2026). Strubell dkk. (2020) menunjukkan bahwa pelatihan dan penyetelan model pembelajaran "
          "mendalam memiliki biaya finansial dan lingkungan yang besar, sehingga perlu dipertimbangkan sejak "
          "tahap riset. Modul 13 memberi contoh bahwa memakai model komputasi berat untuk tugas sederhana, "
          "seperti aturan bisnis deterministik, menambah beban energi tanpa manfaat sepadan (Herriyance, 2026). "
          "Prinsip ini menjadi alasan Estafet memakai mesin aturan sederhana, bukan model kecerdasan buatan."),

    ("h2", "2.5 Kedaulatan Digital, *Vendor Lock-in*, dan Perangkat Lunak Sumber Terbuka"),
    ("p", "Ketergantungan penuh pada infrastruktur atau format tertutup milik pihak ketiga dapat memengaruhi "
          "kedaulatan data dan kemandirian teknologi suatu komunitas atau negara (Herriyance, 2026). Kondisi ini "
          "dikenal sebagai *vendor lock-in*. Dalam kasus Windows 10, keputusan tentang kapan perangkat dianggap "
          "usang berada di tangan satu vendor. Bagi organisasi, pilihannya adalah melanjutkan ESU dengan biaya "
          "yang terus naik atau mengganti perangkat keras dengan biaya awal yang besar (Mahiques, 2025)."),
    ("p", "Perangkat lunak sumber terbuka (*open source*) menawarkan jalan lain. Distribusi Linux dapat "
          "memperpanjang umur perangkat keras yang ada dan mengurangi *e-waste* (DeMaio, 2025). Kampanye End of 10 "
          "menyatakan bahwa komputer yang dibeli setelah 2010 kemungkinan besar tidak perlu dibuang, cukup "
          "dipasangi sistem operasi Linux yang mutakhir (End of 10, t.t.). Inisiatif ini mendorong pengguna dan "
          "organisasi memindahkan perangkat keras yang ada ke Linux untuk menghindari biaya penggantian (Garn, "
          "2026)."),
    ("p", "Contoh berskala pemerintahan datang dari negara bagian Schleswig-Holstein, Jerman. Pemerintah "
          "setempat mengganti Microsoft Office, Exchange, SharePoint, dan Teams dengan ruang kerja digital berbasis "
          "perangkat lunak terbuka (Nextcloud, 2026). Alasan awalnya adalah biaya lisensi yang naik dan sulit "
          "diprediksi, lalu berkembang ke soal kendali data, termasuk kekhawatiran akses dari Amerika Serikat "
          "melalui CLOUD Act. Penghematan biaya lisensinya diperkirakan lebih dari 15 juta euro per tahun "
          "(Krempl, 2025), dan laporan berikutnya menyebut penghematan sekitar 15 juta euro pada 2025 "
          "(Nextcloud, 2026; Pitel, 2026)."),
    ("p", "Migrasi tersebut tidak berjalan tanpa hambatan. Migrasi email mencakup 44.000 akun dan sekitar 110 "
          "juta item, termasuk email dan entri kalender. Pada prosesnya, sempat ada email yang masuk ke kotak yang "
          "salah, dan sebagian hakim serta polisi tidak menerima email sama sekali (Pitel, 2026). Pengalaman ini "
          "menunjukkan bahwa keluar dari ketergantungan vendor memerlukan biaya transisi yang nyata."),
    ("p", "Di Tiongkok, sebuah laporan media yang mengutip Bloomberg menyebut sebagian instansi pemerintah "
          "diperintahkan beralih dari Windows 10 ke distribusi Linux buatan dalam negeri (*China joins Europe*, "
          "2026). Laporan ini belum dikonfirmasi secara resmi, sehingga diperlakukan sebagai indikasi, bukan "
          "fakta yang sudah pasti."),
    ("p", "Bagi pengguna perorangan, beberapa distribusi Linux populer memiliki syarat perangkat keras yang "
          "ringan. Syarat minimum distribusi yang dicakup Estafet disajikan pada {T:distro}. Zorin OS Lite, yang "
          "berbasis Xfce, didukung setidaknya sampai Juni 2029 (Zorin Group, 2026a)."),
    ("table", "distro", "Syarat Minimum Distribusi Linux yang Dicakup Estafet",
     ["Distribusi", "RAM", "Penyimpanan", "Catatan", "Sumber"],
     [
         ["Linux Mint (Cinnamon dan Xfce)", "2 GB", "20 GB", "Disarankan RAM 4 GB dan disk 100 GB", "Clem (2025)"],
         ["Zorin OS Core", "2 GB", "15 GB", "Prosesor 1 GHz dual-core, Intel/AMD 64-bit", "Zorin Group (2026b)"],
         ["Zorin OS Lite", "2 GB", "15 GB", "Dianggap sama dengan Core dalam penyaringan Estafet", "Zorin Group (2026a)"],
         ["Ubuntu 26.04 LTS", "6 GB", "25 GB", "Prosesor 2 GHz dual-core", "Canonical (2026)"],
     ],
     [3.1, 1.6, 2.9, 4.7, 3.62]),

    ("h2", "2.6 Studi Kasus Kelompok 3 dan Kelompok 4"),
    ("p", "Kelompok 3 mengangkat Modul 12 melalui proyek video animasi pembelajaran tentang CIA Triad. Video "
          "tersebut memakai studi kasus seorang mahasiswa yang khawatir akan keamanan digitalnya. Judul akhir "
          "proyek Kelompok 3 belum ditetapkan ketika laporan ini disusun. Gagasan tokoh mahasiswa inilah yang "
          "dipakai Estafet untuk video penjelasannya."),
    ("p", "Kelompok 4 mengangkat studi kasus berakhirnya dukungan Windows 10 dari sudut keberlanjutan ekologis "
          "dan kedaulatan digital. Studi kasus itu menghubungkan tiga poin, yaitu jejak fisik karya digital, "
          "ketergantungan pada vendor, serta *green computing* dan keterbukaan standar. Ringkasan keterkaitan "
          "ketiga poin tersebut disajikan pada {T:kel4}."),
    ("table", "kel4", "Keterkaitan Tiga Poin dalam Studi Kasus Kelompok 4",
     ["Poin", "Fakta dalam Kasus", "Implikasi"],
     [
         ["Jejak fisik", "Ratusan juta PC tidak bisa naik ke Windows 11 dan terancam menjadi limbah elektronik.",
          "Keputusan perangkat lunak dapat memicu limbah fisik berskala besar."],
         ["Ketergantungan", "Vendor menentukan masa pakai; pelanggan membayar pembaruan lanjutan atau mengganti "
          "perangkat.", "Kedaulatan teknologi dan anggaran terbatas bila bergantung pada satu vendor."],
         ["*Green computing* dan standar terbuka", "Linux memperpanjang umur perangkat; Schleswig-Holstein "
          "menghemat sekitar 15 juta euro.", "Efisiensi dan keterbukaan standar mengurangi limbah dan "
          "ketergantungan, dengan biaya transisi."],
     ],
     [3.6, 6.2, 6.12]),
    ("p", "Studi kasus Kelompok 4 juga mencantumkan perkiraan US PIRG bahwa limbah yang dihasilkan bisa melebihi "
          "1,54 miliar kg, serta temuan tahun 2022 bahwa 43% komputer Windows 10 tidak dapat naik ke Windows 11. "
          "Kelompok 6 tidak dapat membuka halaman sumber asli kedua angka tersebut saat verifikasi, sehingga "
          "keduanya dibaca sebagai klaim sekunder. Studi kasus itu juga menuliskan 1,54 miliar kg sebagai sekitar "
          "1,7 juta ton, padahal hasil konversinya adalah sekitar 1,5 juta ton metrik. Estafet memakai angka "
          "±1,5 juta ton dan menandainya sebagai perkiraan."),
    ("p", "Estafet menggabungkan kedua studi kasus itu. Dari Kelompok 3, Estafet mengambil pendekatan edukasi "
          "CIA Triad melalui tokoh mahasiswa, yang dalam video Estafet bernama Raka. Dari Kelompok 4, Estafet "
          "mengambil persoalan Windows 10, limbah elektronik, dan ketergantungan vendor. Hasilnya adalah alat "
          "praktis yang tidak hanya menjelaskan masalah, tetapi juga memandu pengguna mengambil keputusan."),

    ("h2", "2.7 Teknologi yang Digunakan"),
    ("p", "React adalah pustaka JavaScript untuk membangun antarmuka pengguna dari komponen-komponen kecil. "
          "Estafet memakai React 19.3.1 untuk seluruh halaman, dan React Router 7.18.7 untuk mengatur rute "
          "seperti /cek, /hasil, dan /panduan tanpa memuat ulang halaman. Halaman selain halaman utama dimuat "
          "terpisah agar muatan awal tetap ringan."),
    ("p", "TypeScript menambahkan sistem tipe pada JavaScript. Estafet memakai TypeScript 5.9.3 dalam mode "
          "*strict*, sehingga kesalahan tipe pada mesin aturan dan model jawaban dapat ditemukan sebelum program "
          "dijalankan. Pemeriksaan tipe menjadi salah satu syarat kelulusan setiap fase pengerjaan."),
    ("p", "Vite 8.4.1 dipakai sebagai alat pengembangan dan *build*. Vite menyediakan server pengembangan dan "
          "menghasilkan berkas produksi yang dipecah menjadi beberapa *chunk*. Dengan pemecahan ini, pustaka "
          "besar seperti pemutar video hanya dimuat ketika dibutuhkan."),
    ("p", "Tailwind CSS 4.3.5 dipakai untuk menulis gaya tampilan. Token desain seperti warna dan jenis huruf "
          "ditulis sekali dalam satu berkas, lalu dipakai di seluruh komponen. Jenis huruf IBM Plex Sans, IBM "
          "Plex Mono, dan Instrument Serif dipasang melalui paket Fontsource 5.3.0 sehingga disajikan dari server "
          "situs sendiri, bukan dari layanan pihak ketiga."),
    ("p", "Remotion 4.0.548 adalah *framework* untuk membuat video dengan komponen React. Setiap *frame* video "
          "dihitung dari nomor *frame*, sehingga hasil render selalu sama. Paket @remotion/player dipakai untuk "
          "memutar video langsung di halaman, sedangkan @remotion/cli dipakai untuk merender berkas MP4 dan "
          "gambar statis. Lisensi gratis Remotion berlaku untuk perorangan dan perusahaan dengan paling banyak "
          "tiga orang (Remotion AG, t.t.)."),
    ("p", "Zod 4.6.7 adalah pustaka validasi skema data. Estafet memakainya untuk memeriksa data yang dibaca "
          "dari tautan hasil dan dari penyimpanan sesi *browser*. Data yang rusak atau diubah secara tidak sah "
          "ditolak dengan pesan yang jelas."),
    ("p", "Vitest 4.1.12 dipakai untuk pengujian unit. Seluruh logika inti, seperti pengurai nama prosesor, "
          "mesin keputusan, rekomendasi distribusi, dan pembuat berkas kalender, diuji dengan Vitest. Pengujian "
          "skenario di luar pengujian unit dilakukan dengan Playwright, yang dibahas pada BAB IV."),
]

# ── BAB III ──────────────────────────────────────────────────────────────

BAB3 = [
    ("h1", "BAB III\nMETODE DAN PERANCANGAN"),
    ("h2", "3.1 Tahapan Pengerjaan"),
    ("p", "Pengerjaan Estafet mengikuti delapan fase berurutan yang ditetapkan dalam spesifikasi proyek. Setiap "
          "fase dianggap selesai hanya jika tiga pemeriksaan lulus tanpa galat, yaitu pemeriksaan tipe, "
          "pengujian unit, dan *build* produksi. Urutan fase dan kriteria selesainya disajikan pada {T:fase}."),
    ("table", "fase", "Tahapan Pengerjaan Proyek",
     ["Fase", "Pekerjaan", "Kriteria Selesai"],
     [
         ["1", "Kerangka proyek Vite dan TypeScript *strict*, Tailwind CSS, token warna, jenis huruf, rute, "
               "kerangka halaman, dan konfigurasi Vercel", "*Build* lulus dan semua rute dapat dibuka"],
         ["2", "Pustaka logika dan data, beserta seluruh pengujian unit", "Semua pengujian unit lulus"],
         ["3", "Halaman pemeriksaan /cek dan deteksi otomatis", "Dapat diselesaikan hanya dengan papan ketik; "
               "jawaban tersimpan"],
         ["4", "Halaman hasil /hasil", "Lima putusan tampil benar; tautan berbagi dan cetak berfungsi"],
         ["5", "Lima panduan, sematan YouTube, dan pengingat kalender", "Semua panduan terbuka, centang "
               "tersimpan, slot video kosong tertangani"],
         ["6", "Halaman utama", "Sesuai teks dan sistem desain"],
         ["7", "Video Remotion, pemutar *lazy*, transkrip, dan gambar Open Graph", "Total 2.700 *frame*; "
               "*chunk* awal tanpa Remotion"],
         ["8", "Halaman Tentang, halaman 404, SEO, aksesibilitas, README, dan pemeriksaan mutu", "Semua butir "
               "pemeriksaan mutu terpenuhi"],
     ],
     [1.3, 8.4, 6.22]),
    ("p", "Setelah kedelapan fase selesai, pengujian skenario dijalankan dengan Playwright terhadap hasil "
          "*build* produksi. Pengujian ini menggantikan pemeriksaan manual untuk butir yang dapat diotomatisasi, "
          "seperti pengisian pemeriksaan hanya dengan papan ketik dan pemeriksaan tata letak di berbagai lebar "
          "layar."),

    ("h2", "3.2 Analisis Kebutuhan"),
    ("p", "Kebutuhan sistem dibagi menjadi kebutuhan fungsional dan nonfungsional. Kebutuhan fungsional "
          "menjelaskan apa yang harus dapat dilakukan sistem, sedangkan kebutuhan nonfungsional menjelaskan mutu "
          "yang harus dipenuhi. Kebutuhan fungsional disajikan pada {T:kf}, dan kebutuhan nonfungsional pada "
          "{T:knf}."),
    ("table", "kf", "Kebutuhan Fungsional",
     ["Kode", "Kebutuhan"],
     [
         ["F-01", "Sistem membaca informasi yang tersedia di *browser*, yaitu versi Windows bila dapat dibedakan, "
                  "arsitektur, jumlah *thread* prosesor, dan perkiraan RAM."],
         ["F-02", "Sistem memandu pengguna mengisi delapan langkah pemeriksaan dengan panduan bergambar dan "
                  "pilihan “Tidak tahu” di setiap langkah."],
         ["F-03", "Sistem mengenali nama prosesor yang diketik pengguna dan menampilkan hasil pembacaannya."],
         ["F-04", "Sistem menilai enam kriteria dan menghasilkan satu dari lima putusan."],
         ["F-05", "Sistem merekomendasikan distribusi Linux dan mengurutkan jalur sesuai putusan serta kebutuhan "
                  "pengguna."],
         ["F-06", "Sistem menyediakan blok PC Health Check untuk putusan “Perlu dipastikan” dan menghitung ulang "
                  "putusan dari hasil yang dilaporkan pengguna."],
         ["F-07", "Sistem membagikan hasil melalui tautan yang datanya disimpan di bagian *hash* alamat, serta "
                  "mencetak hasil sebagai PDF."],
         ["F-08", "Sistem menyediakan lima panduan migrasi dengan daftar periksa yang tersimpan di *browser*."],
         ["F-09", "Sistem membuat berkas pengingat kalender (.ics) untuk batas akhir ESU."],
         ["F-10", "Sistem menampilkan video penjelasan beserta transkripnya."],
     ],
     [1.8, 14.12]),
    ("table", "knf", "Kebutuhan Nonfungsional",
     ["Kode", "Aspek", "Kebutuhan"],
     [
         ["NF-01", "Privasi", "Tidak ada *backend*, basis data, akun, *cookie*, atau pelacak; jawaban hanya "
                              "disimpan di penyimpanan sesi *browser*."],
         ["NF-02", "Keamanan konten", "Tidak menyarankan cara mengakali syarat Windows 11; tautan eksternal "
                                      "mengarah ke sumber resmi."],
         ["NF-03", "Aksesibilitas", "Memenuhi WCAG 2.1 tingkat AA, termasuk kontras teks minimal 4,5:1 dan "
                                    "navigasi penuh dengan papan ketik."],
         ["NF-04", "Kinerja", "*Chunk* JavaScript awal halaman utama paling besar sekitar 200 kB setelah "
                              "dikompresi, dan Remotion tidak termasuk di dalamnya."],
         ["NF-05", "Bahasa", "Antarmuka berbahasa Indonesia yang mudah dipahami pengguna awam."],
         ["NF-06", "Keandalan", "Kode TypeScript *strict*, dan seluruh logika inti memiliki pengujian unit."],
         ["NF-07", "Responsif", "Tampilan tidak pecah pada lebar layar 360, 768, 1280, dan 1920 piksel."],
     ],
     [1.8, 3.2, 10.92]),

    ("h2", "3.3 Perancangan Alur Sistem"),
    ("p", "Alat penggambar diagram alir tidak tersedia di lingkungan pengerjaan, sehingga alur pengguna "
          "diuraikan secara bernomor. Alur utama Estafet adalah sebagai berikut."),
    ("ol", [
        "Pengguna membuka halaman utama, membaca masalah dan cara kerja Estafet, lalu dapat menonton video "
        "penjelasan.",
        "Pengguna menekan tombol “Cek laptopku” dan masuk ke halaman /cek.",
        "Pada langkah pertama, sistem menampilkan informasi yang terbaca dari *browser*, lalu menanyakan apakah "
        "laptop yang dicek adalah perangkat yang sedang dipakai.",
        "Pengguna mengisi tujuh langkah berikutnya, yaitu prosesor, RAM, penyimpanan, TPM, mode firmware dan "
        "Secure Boot, tipe sistem, serta kebutuhan pemakaian.",
        "Sistem menampilkan ringkasan jawaban, dan pengguna dapat mengubah jawaban atau menghapus semuanya.",
        "Pada halaman /hasil, mesin aturan menghitung status setiap kriteria, putusan akhir, rekomendasi "
        "distribusi, dan urutan jalur.",
        "Jika putusannya “Perlu dipastikan”, pengguna diarahkan menjalankan PC Health Check, melaporkan hasilnya, "
        "lalu putusan dihitung ulang.",
        "Pengguna membuka panduan jalur yang dipilih, mengikuti langkah-langkahnya, dan mencentang daftar "
        "periksa keamanan.",
    ]),
    ("p", "Seluruh alur di atas terjadi di *browser*. Jawaban pemeriksaan disimpan di sessionStorage sehingga "
          "hilang ketika tab ditutup, sedangkan centang panduan disimpan di localStorage. Ketika pengguna "
          "membagikan hasil, jawaban dikodekan ke bagian *hash* alamat dalam bentuk #r= diikuti data terkode. "
          "Bagian *hash* tidak pernah dikirim *browser* ke server."),

    ("h2", "3.4 Perancangan Mesin Keputusan"),
    ("h3", "3.4.1 Pengurai Nama Prosesor"),
    ("p", "*Browser* tidak dapat membaca model prosesor, sehingga pengguna menyalin teks prosesor dari jendela "
          "System Information (msinfo32). Teks itu dinormalisasi terlebih dahulu: huruf dikecilkan, simbol merek "
          "dagang dihapus, dan bagian setelah tanda @ dibuang. Pengurai kemudian mencocokkan teks dengan tiga "
          "belas aturan yang dievaluasi berurutan, mulai dari Intel Core Ultra sampai Qualcomm Snapdragon."),
    ("p", "Untuk Intel Core i3, i5, i7, dan i9, generasi dihitung dari angka model. Angka tiga digit berarti "
          "generasi pertama, sedangkan angka empat digit yang diawali angka 1 berarti dua digit pertama, misalnya "
          "1135 adalah generasi ke-11. Angka empat digit lainnya berarti digit pertama, dan angka lima digit "
          "berarti dua digit pertama. Generasi ke-8 ke atas dinilai didukung, sedangkan generasi ke-7 ke bawah "
          "dinilai tidak didukung."),
    ("p", "Prosesor Celeron, Pentium, dan Athlon selalu diberi status belum pasti karena daftar resminya disusun "
          "per seri. Walaupun begitu, sistem tetap memberi petunjuk kemungkinan, misalnya Celeron seri N4000 "
          "kemungkinan didukung dan seri N3000 kemungkinan tidak. Hasil pengurai adalah salah satu dari empat "
          "status, yaitu didukung, tidak didukung, belum pasti, atau tidak dikenali."),
    ("h3", "3.4.2 Kriteria dan Putusan"),
    ("p", "Mesin keputusan menilai enam kriteria. Setiap kriteria diberi salah satu status, yaitu lulus, "
          "perhatian, perlu diubah, tidak lulus, atau belum tahu. Aturan setiap kriteria diambil dari kode mesin "
          "keputusan dan disajikan pada {T:kriteria}."),
    ("table", "kriteria", "Kriteria Kelayakan Windows 11",
     ["Kriteria", "Aturan Status"],
     [
         ["Prosesor", "Didukung: lulus. Tidak didukung: tidak lulus. Belum pasti, tidak dikenali, atau tidak "
                      "tahu: belum tahu. Hasil PC Health Check yang dilaporkan pengguna menimpa status ini."],
         ["RAM", "Lebih dari 4 GB: lulus. Tepat 4 GB: perhatian. Kurang dari 4 GB: perlu diubah (tambah RAM). "
                 "Tidak tahu: belum tahu."],
         ["Penyimpanan", "64 GB atau lebih: lulus. Kurang dari 64 GB dengan jenis eMMC: tidak lulus. Kurang dari "
                         "64 GB selain eMMC: perlu diubah. Tidak tahu: belum tahu."],
         ["TPM", "Versi 2.0: lulus. Tidak ditemukan atau versi 1.2: perlu diubah bila prosesor tidak gagal, "
                 "selain itu tidak lulus. Tidak tahu: belum tahu."],
         ["Firmware dan Secure Boot", "UEFI dengan Secure Boot On: lulus. UEFI dengan Secure Boot Off: lulus "
                 "dengan saran menyalakan Secure Boot. UEFI dengan Secure Boot Unsupported: tidak lulus. Legacy: "
                 "perlu diubah bila prosesor tidak gagal, selain itu tidak lulus. Tidak tahu: belum tahu."],
         ["Tipe sistem", "Sistem 64-bit pada prosesor x64, atau prosesor ARM: lulus. Sistem 32-bit pada prosesor "
                         "x64: perlu diubah (instalasi bersih). Sistem 32-bit pada prosesor x86: tidak lulus. "
                         "Tidak tahu: belum tahu."],
     ],
     [3.6, 12.32]),
    ("p", "Frasa “prosesor tidak gagal” berarti prosesor yang statusnya belum tahu tetap dianggap bisa "
          "diperbaiki. Dengan aturan ini, laptop yang prosesornya belum pasti dan TPM-nya belum aktif tidak "
          "langsung divonis harus pindah sistem. Putusan akhir ditentukan dari status keenam kriteria dengan "
          "urutan evaluasi pada {T:putusan}."),
    ("table", "putusan", "Urutan Evaluasi Putusan Akhir",
     ["Urutan", "Kondisi", "Putusan", "Stempel di Layar"],
     [
         ["1", "Windows yang terpasang adalah Windows 11", "already-11", "SUDAH WINDOWS 11"],
         ["2", "Ada kriteria tidak lulus", "switch", "PINDAH JALUR"],
         ["3", "Ada kriteria belum tahu", "check", "PERLU DIPASTIKAN"],
         ["4", "Ada kriteria perlu diubah", "almost", "HAMPIR SIAP"],
         ["5", "Selain kondisi di atas", "ready", "SIAP NAIK"],
     ],
     [1.8, 6.6, 3.0, 4.52]),
    ("p", "Urutan ini membuat status tidak lulus mengalahkan status belum tahu. Contohnya, laptop dengan "
          "prosesor Celeron N4020 yang statusnya belum pasti, tetapi penyimpanannya eMMC 32 GB, tetap mendapat "
          "putusan pindah jalur karena penyimpanan eMMC umumnya tidak dapat diganti. Jika Windows yang terpasang "
          "adalah Windows 7 atau 8 dan putusannya siap atau hampir siap, sistem menambahkan catatan bahwa yang "
          "bisa dilakukan adalah instalasi bersih."),
    ("h3", "3.4.3 Rekomendasi Distribusi dan Urutan Jalur"),
    ("p", "Jika laptop tidak bisa naik ke Windows 11, sistem merekomendasikan distribusi Linux berdasarkan RAM, "
          "kapasitas, dan jenis penyimpanan. Aturannya disajikan pada {T:rekom}. Setelah daftar awal ditentukan, "
          "distribusi yang syarat penyimpanannya tidak terpenuhi dibuang. Zorin OS dipindahkan ke urutan pertama "
          "bila pengguna menginginkan tampilan yang mirip Windows, dan saran mengganti HDD dengan SSD ditambahkan "
          "bila penyimpanannya HDD."),
    ("table", "rekom", "Aturan Rekomendasi Distribusi Linux",
     ["Kondisi", "Rekomendasi Awal"],
     [
         ["Sistem 32-bit pada prosesor x86, atau prosesor ARM", "Tidak ada; distribusi yang dicakup hanya untuk "
                                                                  "prosesor x86 64-bit"],
         ["RAM tidak diketahui", "Linux Mint (Xfce), Linux Mint (Cinnamon), Zorin OS (Core)"],
         ["RAM 6 GB atau lebih", "Linux Mint (Cinnamon), Zorin OS (Core), Ubuntu 26.04 LTS"],
         ["RAM 4 GB sampai kurang dari 6 GB dengan HDD", "Linux Mint (Xfce), Zorin OS (Lite), Linux Mint (Cinnamon)"],
         ["RAM 4 GB sampai kurang dari 6 GB selain HDD", "Linux Mint (Cinnamon), Zorin OS (Core), Linux Mint (Xfce)"],
         ["RAM 2 GB sampai kurang dari 4 GB", "Linux Mint (Xfce), Zorin OS (Lite)"],
         ["RAM kurang dari 2 GB", "Tidak ada; di bawah syarat minimum distribusi umum"],
         ["Penyaring penyimpanan", "Linux Mint dibuang bila kurang dari 20 GB, Zorin OS bila kurang dari 15 GB, "
                                   "dan Ubuntu bila kurang dari 25 GB atau RAM kurang dari 6 GB"],
     ],
     [6.4, 9.52]),
    ("p", "Urutan jalur di halaman hasil bergantung pada putusan, seperti disajikan pada {T:jalur}. ESU tidak "
          "ditampilkan untuk Windows 7 atau 8 karena ESU memerlukan Windows 10 versi 22H2. Bila pengguna pemula "
          "harus mengubah mode Legacy ke UEFI, jalur penyiapan firmware diberi catatan agar meminta bantuan orang "
          "yang berpengalaman."),
    ("table", "jalur", "Urutan Jalur Berdasarkan Putusan",
     ["Putusan", "Urutan Jalur"],
     [
         ["Sudah Windows 11", "Amankan Windows 11"],
         ["Siap naik", "Naik ke Windows 11; Linux sebagai pilihan bila ingin mencoba sistem terbuka"],
         ["Hampir siap", "Siapkan firmware (bila perbaikannya terkait firmware); naik ke Windows 11; Linux"],
         ["Perlu dipastikan", "Blok PC Health Check, lalu Windows 11, Linux, dan ESU dengan label “tergantung "
                              "hasil”"],
         ["Pindah jalur", "Linux, ESU, oper. Bila butuh aplikasi khusus Windows atau desain Adobe/CorelDRAW: ESU, "
                          "Linux dengan catatan *dual-boot*, oper. Bila tidak ada distribusi yang cocok: oper, ESU"],
     ],
     [3.6, 12.32]),

    ("h2", "3.5 Perancangan Antarmuka"),
    ("p", "Antarmuka Estafet dirancang dengan arah visual industrial-editorial, yaitu perpaduan lembar "
          "spesifikasi teknis, label inventaris pusat daur ulang elektronik, dan *zine* cetak di kertas daur "
          "ulang. Tema limbah elektronik muncul lewat motif label inventaris dan garis lintasan lari sebagai "
          "pembatas bagian. Palet warnanya dibatasi pada tiga warna inti dan beberapa turunannya, seperti "
          "disajikan pada {T:palet}."),
    ("table", "palet", "Palet Warna Estafet",
     ["Nama", "Kode", "Pemakaian"],
     [
         ["Charcoal", "#1E1E1C", "Latar bagian bernuansa industri; warna teks di atas Sand"],
         ["Sand", "#D8CBB3", "Latar bagian bernuansa kertas; warna teks di atas Charcoal"],
         ["Electric Blue", "#2F6BFF", "Aksen terbatas: tongkat estafet, segmen progres aktif, sorotan data, dan "
                                     "satu blok ajakan di akhir halaman utama"],
         ["Blue-600", "#1F55E0", "Latar tombol utama dan bar pengumuman yang membawa teks berukuran normal"],
         ["Amber", "#E3A33B", "Status perhatian, perlu diubah, dan belum tahu"],
         ["Rust", "#E2704F", "Status tidak lulus"],
     ],
     [3.2, 2.6, 10.12]),
    ("p", "Charcoal dan Sand dipilih untuk menghadirkan kesan bengkel dan kertas daur ulang, sesuai tema "
          "perangkat yang diperbaiki alih-alih dibuang. Electric Blue dibatasi sekitar sepuluh persen luas layar "
          "agar perhatian pengguna tertuju pada tombol utama dan data penting. Gradien warna, efek kaca, "
          "bayangan, emoji, dan pustaka ikon tidak dipakai. Kedalaman tampilan dibuat dengan garis tipis satu "
          "piksel dan perbedaan warna permukaan."),
    ("p", "Tipografi memakai IBM Plex Sans untuk judul dan isi, IBM Plex Mono untuk label dan angka, serta "
          "Instrument Serif miring untuk satu frasa aksen di setiap judul. Ukuran teks isi adalah 17 piksel di "
          "layar lebar dan 16 piksel di ponsel, dengan lebar baris paling banyak 68 karakter. Istilah teknis "
          "seperti TPM, Secure Boot, UEFI, ESU, ISO, dan *checksum* diberi penjelasan awam yang dapat dibuka "
          "dengan papan ketik dan ditutup dengan tombol Esc."),
    ("p", "Aksesibilitas mengikuti WCAG 2.1 tingkat AA, yang mensyaratkan rasio kontras teks minimal 4,5:1 dan "
          "3:1 untuk teks berukuran besar (World Wide Web Consortium [W3C], 2025). Pengujian kontras menemukan "
          "bahwa teks putih di atas Electric Blue hanya mencapai 4,498:1. Karena itu, tombol utama dan bar "
          "pengumuman memakai Blue-600 dengan rasio sekitar 6,1:1, sedangkan Electric Blue hanya membawa judul "
          "berukuran besar. Fokus papan ketik ditandai garis tepi dua piksel, dan animasi dimatikan bila "
          "pengguna mengaktifkan pengaturan pengurangan gerak (*prefers-reduced-motion*)."),
    ("p", "Pengingat kalender ESU dibuat sebagai berkas iCalendar di *browser* tanpa server. Teks di dalamnya "
          "di-*escape* dan baris yang lebih dari 75 oktet dilipat sesuai RFC 5545 (Desruisseaux, 2009). Acara "
          "pengingat dijadwalkan pada 12 September 2027, sebulan sebelum ESU berakhir."),

    ("h2", "3.6 Perancangan Video *Motion Graphic*"),
    ("p", "Video penjelasan dibuat dengan Remotion dalam resolusi 1920×1080 piksel, 30 *frame* per detik, dan "
          "2.700 *frame* atau 90 detik. Semua animasi dihitung dari nomor *frame* dengan fungsi interpolasi, tanpa "
          "animasi CSS atau angka acak, sehingga hasil render selalu sama. Video terdiri atas delapan adegan yang "
          "disajikan pada {T:storyboard}."),
    ("table", "storyboard", "Storyboard Video Penjelasan",
     ["Adegan", "*Frame*", "Durasi", "Isi"],
     [
         ["S1 Tanggal", "0–150", "5 detik", "Tanggal 14.10.2025 diketik per karakter, lalu kalimat bahwa Windows 10 "
                                            "berhenti menerima pembaruan keamanan gratis."],
         ["S2 Raka", "150–390", "8 detik", "Tokoh Raka, mahasiswa; gambar garis laptop; baris spesifikasi (dibeli "
                                           "2017, Intel Core i5-7200U, RAM 4 GB, masih sehat); laptop tidak "
                                           "memenuhi syarat Windows 11."],
         ["S3 Pilihan", "390–690", "10 detik", "Dua pilihan yang biasa ditawarkan, yaitu beli laptop baru dan tetap "
                                               "memakai tanpa pembaruan, dicoret satu per satu; penutup "
                                               "“Dua-duanya merugikan.”"],
         ["S4 Angka", "690–990", "10 detik", "Penghitung naik sampai 400 juta komputer dan ±1,5 juta ton calon "
                                             "limbah, dengan tumpukan siluet laptop."],
         ["S5 CIA", "990–1710", "24 detik", "Pengantar tiga pilar, lalu demo kerahasiaan (dokumen terbaca lewat "
                                            "sorotan lubang kunci), integritas (nomor rekening berubah diam-diam), "
                                            "dan ketersediaan (berkas skripsi terkunci *ransomware*)."],
         ["S6 Estafet", "1710–1950", "8 detik", "Tongkat biru berpindah dari lintasan 1 ke lintasan 2, lalu muncul "
                                                "logo ESTAFET dan slogan “Pass the baton, keep it on.”"],
         ["S7 Cara kerja", "1950–2490", "18 detik", "Tiga ketukan: cek (spesifikasi diketik), putuskan (stempel "
                                                    "berganti menjadi PINDAH JALUR menuju Linux Mint), dan pindah "
                                                    "(daftar periksa C, I, A tercentang)."],
         ["S8 Ajakan", "2490–2700", "7 detik", "Ajakan memeriksa laptop sebelum membuangnya, alamat situs, dan baris "
                                               "penutup “Another lap, not the scrap.”"],
     ],
     [2.6, 2.4, 1.9, 9.02]),
    ("p", "Tokoh Raka dihadirkan sebagai nama, label, dan gambar garis laptop, tanpa karakter kartun. Perpindahan "
          "antaradegan memakai potongan langsung atau sapuan panel berwarna Sand selama delapan *frame*. Jenis "
          "huruf dan palet warna video sama dengan situs, dan transkrip lengkap ditampilkan di bawah pemutar."),

    ("h2", "3.7 Alat dan Bahan"),
    ("p", "Alat dan bahan yang dipakai dalam pengerjaan proyek disajikan pada {T:alat}. Daftar ini diambil dari "
          "berkas package.json, konfigurasi proyek, dan alat yang benar-benar dijalankan selama pengerjaan."),
    ("table", "alat", "Alat dan Bahan",
     ["No", "Alat atau Bahan", "Versi", "Kegunaan"],
     [
         ["1", "Node.js", "22.19.0", "Lingkungan untuk menjalankan alat pengembangan"],
         ["2", "npm", "10.9.3", "Pengelola paket"],
         ["3", "React dan React DOM", "19.3.1", "Pustaka antarmuka"],
         ["4", "React Router", "7.18.7", "Pengaturan rute"],
         ["5", "TypeScript", "5.9.3", "Bahasa pemrograman bertipe"],
         ["6", "Vite", "8.4.1", "Server pengembangan dan *build*"],
         ["7", "Tailwind CSS", "4.3.5", "Gaya tampilan"],
         ["8", "Remotion (remotion, @remotion/player, @remotion/cli)", "4.0.548", "Video *motion graphic*"],
         ["9", "Zod", "4.6.7", "Validasi data"],
         ["10", "Vitest", "4.1.12", "Pengujian unit"],
         ["11", "Fontsource (IBM Plex Sans, IBM Plex Mono, Instrument Serif)", "5.3.0", "Jenis huruf yang "
                                                                                     "disajikan sendiri"],
         ["12", "Playwright dengan Chromium", "1.65.2", "Pengujian skenario dan tangkapan layar"],
         ["13", "Python dan python-docx", "3.11.9 dan 1.2.0", "Penyusunan dokumen laporan"],
         ["14", "Microsoft Word", "16.0", "Pembaruan daftar isi dan ekspor PDF laporan"],
         ["15", "Claude Code (model Claude Opus 5.5)", "Tidak dicatat", "Asisten AI untuk menulis kode, "
                                                                        "menjalankan pengujian, dan menyusun draf "
                                                                        "laporan"],
         ["16", "Vercel", "Tidak berlaku", "Target layanan hosting statis; konfigurasi tersedia, situs belum "
                                           "di-*deploy*"],
     ],
     [1.2, 6.0, 2.8, 5.92]),
]

# ── BAB IV ───────────────────────────────────────────────────────────────

SKENARIO = [
    ["1", "Laptop memenuhi syarat", "Isi pemeriksaan: Core i5-8250U, RAM 8 GB, SSD 256 GB, TPM 2.0, UEFI, Secure Boot On",
     "SIAP NAIK; jalur 1 Naik ke Windows 11", "SIAP NAIK; jalur 1 Naik ke Windows 11", "Sesuai"],
    ["2", "TPM belum aktif", "Seperti no. 1, TPM “Compatible TPM cannot be found”",
     "HAMPIR SIAP, 1 pengaturan; jalur 1 Siapkan firmware", "HAMPIR SIAP, 1 pengaturan; jalur 1 Siapkan firmware", "Sesuai"],
    ["3", "Prosesor Celeron", "Celeron N4020, RAM 4 GB, eMMC 64 GB",
     "Prosesor terbaca perlu dipastikan; PERLU DIPASTIKAN", "Terbaca Intel Celeron N4020, perlu dipastikan; PERLU DIPASTIKAN, 1 hal", "Sesuai"],
    ["4", "PC Health Check bisa naik", "Pada hasil no. 3, tekan “Hasilnya: bisa naik”",
     "Blok tampil; putusan SIAP NAIK", "Blok tampil; SIAP NAIK", "Sesuai"],
    ["5", "PC Health Check tidak bisa", "Tekan “Hasilnya: tidak bisa”", "PINDAH JALUR", "PINDAH JALUR", "Sesuai"],
    ["6", "Laptop 2017", "Core i5-7200U, RAM 4 GB, HDD 500 GB",
     "PINDAH JALUR; jalur 1 Linux; distribusi 1 Linux Mint (Xfce)", "PINDAH JALUR; jalur 1 Pindah ke Linux; Linux Mint (Xfce)", "Sesuai"],
    ["7", "Salin tautan hasil", "Salin tautan, buka di tab tanpa data sesi",
     "Putusan sama; data di #r=", "Tautan berisi #r=; PINDAH JALUR", "Sesuai"],
    ["8", "Simpan sebagai PDF", "Emulasi media cetak di halaman hasil",
     "Navigasi, kaki halaman, tekstur tersembunyi; latar putih", "Ketiganya tersembunyi; latar putih", "Sesuai"],
    ["9", "Sudah Windows 11", "Pilih Windows 11 di langkah 1", "SUDAH WINDOWS 11; jalur Amankan Windows 11",
     "SUDAH WINDOWS 11; jalur 1 Amankan Windows 11-mu", "Sesuai"],
    ["10", "Tautan hasil rusak", "Buka /hasil#r=bukan-data-valid", "Pesan tautan rusak dan tombol ke /cek",
     "Pesan tautan rusak; tombol Mulai cek", "Sesuai"],
    ["11", "Jawaban tersimpan", "Isi langkah 1 dan 2, lalu muat ulang", "Kembali ke langkah prosesor dengan teks sama",
     "Langkah prosesor; teks i5 7200u tetap", "Sesuai"],
    ["12", "Lanjut tanpa jawaban", "Tekan Lanjut di langkah 1 tanpa memilih", "Tetap di langkah 1 dengan pesan",
     "Pesan agar memilih jawaban atau “Tidak tahu”", "Sesuai"],
    ["13", "Tanpa *cookie*", "Periksa *cookie* setelah skenario 1–12", "0 *cookie*", "0 *cookie*", "Sesuai"],
    ["14", "Console bersih (pemeriksaan)", "Kumpulkan galat console skenario 1–13", "0 galat", "0 galat", "Sesuai"],
    ["15", "Semua rute terbuka", "Buka 12 alamat, termasuk 2 alamat salah", "Satu judul utama per halaman; alamat salah ke 404",
     "Semua sesuai; 404 “Jalur ini buntu.”", "Sesuai"],
    ["16", "Panduan Linux ikut parameter", "Buka /panduan/linux?distro=zorin-lite", "Distribusi terpilih Zorin OS (Lite)",
     "Zorin OS (Lite)", "Sesuai"],
    ["17", "Centang tersimpan", "Centang 2 butir panduan, lalu muat ulang", "Centang bertahan", "2 centang bertahan", "Sesuai"],
    ["18", "Reset centang", "Tekan Reset centang", "Centang dan data terhapus", "Centang dan data terhapus", "Sesuai"],
    ["19", "Slot video kosong", "Buka panduan pada *build* produksi", "Tanpa placeholder dan iframe; langkah utuh",
     "0 placeholder, 0 iframe, 7 langkah", "Sesuai"],
    ["20", "Hitung mundur ESU", "Buka /panduan/esu pada 3 Desember 2026", "313 hari", "313 hari", "Sesuai"],
    ["21", "Pengingat kalender", "Tekan tombol unduh .ics", "Berkas .ics dengan tanggal 20270912 dan baris CRLF",
     "Berkas terunduh; tanggal dan CRLF ada", "Sesuai"],
    ["22", "Cek ulang dari panduan firmware", "Tekan “Cek ulang di Estafet”", "Langkah TPM; jawaban lain tetap",
     "Langkah TPM; prosesor dan RAM tetap; TPM kosong", "Sesuai"],
    ["23", "Istilah dengan papan ketik", "Fokus ke istilah TPM, Enter, lalu Esc", "Terbuka, tertutup, fokus kembali",
     "Terbuka, tertutup, fokus kembali", "Sesuai"],
    ["24", "Tanpa permintaan pihak ketiga", "Catat *host* selama skenario 15–23", "Hanya localhost", "Hanya localhost", "Sesuai"],
    ["25", "Console bersih (panduan)", "Kumpulkan galat console skenario 15–24", "0 galat", "0 galat", "Sesuai"],
    ["26", "Tata letak responsif", "11 halaman pada lebar 360, 768, 1280, 1920 piksel", "Tanpa gulir horizontal",
     "44 kombinasi tanpa gulir horizontal", "Sesuai"],
    ["27", "Pengurangan gerak", "Emulasi *prefers-reduced-motion*", "Konten langsung tampil; tongkat diam",
     "0 elemen tertunda; tanpa transisi", "Sesuai"],
    ["28", "Video dimuat *lazy*", "Hitung *chunk* video sebelum dan sesudah tombol putar", "0 lalu 1; video tampil; 0 galat",
     "0 lalu 1; video tampil; 0 galat", "Sesuai"],
    ["29", "Aksesibilitas dasar", "Periksa 11 halaman", "Satu h1, lang id, alt, nama tombol, meta, *landmark*",
     "11 halaman memenuhi", "Sesuai"],
    ["30", "Tautan lewati ke konten", "Tekan Tab lalu Enter di halaman utama", "Fokus pertama “Lewati ke konten”",
     "Fokus pertama sesuai; menuju #konten", "Sesuai"],
]

BAB4 = [
    ("h1", "BAB IV\nHASIL DAN PEMBAHASAN"),
    ("h2", "4.1 Hasil Implementasi"),
    ("p", "Kedelapan fase pengerjaan telah selesai, dan setiap fase lulus pemeriksaan tipe, pengujian unit, dan "
          "*build*. Bagian ini menjelaskan hasil implementasi setiap halaman beserta tangkapan layarnya. "
          "Tangkapan layar diambil dari *build* produksi dengan Playwright pada lebar layar 1440 piksel, kecuali "
          "tampilan seluler yang diambil pada lebar 390 piksel."),
    ("h3", "4.1.1 Halaman Utama"),
    ("p", "Halaman utama dibuka dengan bar pengumuman tentang perpanjangan ESU, navigasi, dan bagian hero "
          "berjudul “Windows 10 berhenti. Laptopmu belum.” Bagian hero memuat tombol “Cek laptopku”, baris "
          "statistik dengan nomor catatan kaki, dan ilustrasi garis laptop yang dibongkar. Label inventaris di "
          "pojok ilustrasi menampilkan contoh hasil untuk laptop tahun 2017 dengan Core i5-7200U, RAM 4 GB, dan "
          "HDD. Contoh ini diuji agar selalu sama dengan keluaran mesin aturan, seperti ditunjukkan pada "
          "{G:hero}."),
    ("fig", "hero", D + "01-landing-hero.jpg", "Tampilan Bagian Hero pada Halaman Utama Estafet", 13),
    ("p", "Di bawah hero terdapat bagian video, Masalahnya, Cara kerja, CIA Triad, Jejak fisik dan kedaulatan, "
          "serta ajakan akhir berlatar biru. Bagian Cara kerja menampilkan tiga etape sebagai lintasan lari, "
          "dengan tongkat biru yang berpindah antarlintasan saat halaman digulir. Bagian CIA Triad menjelaskan "
          "setiap pilar beserta risiko dan cara Estafet menjaganya. Kedua bagian ini ditunjukkan pada {G:cara}, "
          "sedangkan bagian lainnya dilampirkan pada Lampiran 1."),
    ("figpair", "cara", D + "03-landing-cara-kerja.jpg", D + "04-landing-cia.jpg",
     "Bagian Cara Kerja", "Bagian CIA Triad"),

    ("h3", "4.1.2 Video Penjelasan"),
    ("p", "Bagian video menampilkan poster statis yang meniru adegan pertama, lengkap dengan tanggal 14.10.2025, "
          "tombol putar, dan durasi 1:30, seperti ditunjukkan pada {G:poster}. Pustaka Remotion dan komposisi "
          "video baru diunduh setelah tombol putar ditekan. Di bawah pemutar tersedia transkrip lengkap dalam "
          "elemen yang dapat dibuka dan ditutup."),
    ("fig", "poster", D + "06-video-poster.jpg", "Bagian Video Penjelasan Sebelum Diputar", 9.5),
    ("p", "Selain diputar langsung di halaman, video dirender menjadi berkas MP4 berukuran 3,85 MB dan gambar "
          "Open Graph berukuran 1200×630 piksel untuk pratinjau tautan. Cuplikan adegan Raka dan adegan "
          "integritas pada bagian CIA Triad ditunjukkan pada {G:cuplikan}. Cuplikan kedelapan adegan "
          "dilampirkan pada Lampiran 2."),
    ("figpair", "cuplikan", D + "video-s2.jpg", D + "video-s5.jpg",
     "Adegan S2 Raka", "Adegan S5 Bagian Integritas"),

    ("h3", "4.1.3 Halaman Pemeriksaan"),
    ("p", "Halaman /cek menampilkan satu pertanyaan per layar dengan indikator progres berupa delapan segmen "
          "lintasan. Langkah pertama menampilkan kartu informasi yang terbaca dari *browser*, berisi versi sistem, "
          "arsitektur, jumlah *thread* prosesor, dan perkiraan RAM. Pada langkah prosesor, hasil pembacaan muncul "
          "langsung di bawah kolom isian. Untuk Celeron N4020, sistem menandai bahwa prosesor ini perlu "
          "dipastikan, seperti ditunjukkan pada {G:cek}."),
    ("figpair", "cek", D + "07-cek-mulai.jpg", D + "08-cek-prosesor.jpg",
     "Langkah Pertama Pemeriksaan", "Langkah Prosesor dengan Hasil Pembacaan"),
    ("p", "Setiap langkah dilengkapi panel “Di mana aku melihatnya?” yang berisi langkah bernomor dan tiruan "
          "jendela Windows yang dibuat dengan HTML, bukan tangkapan layar. Baris yang relevan pada tiruan jendela "
          "disorot biru. Panel ini terbuka secara bawaan di layar lebar dan tertutup di ponsel. Contohnya pada "
          "langkah TPM ditunjukkan pada {G:tpm}."),
    ("fig", "tpm", D + "09-cek-tpm.jpg", "Langkah TPM dengan Panel Bantuan", 12),
    ("p", "Pemeriksaan dapat diselesaikan hanya dengan papan ketik. Tombol panah memindahkan pilihan, tombol "
          "spasi memilih, dan tombol Enter melanjutkan ke langkah berikutnya. Setiap kali langkah berganti, fokus "
          "dipindahkan ke judul langkah agar pembaca layar ikut berpindah. Langkah ringkasan menyediakan tautan "
          "“Ubah” untuk setiap jawaban dan tombol “Hapus jawabanku”."),

    ("h3", "4.1.4 Halaman Hasil"),
    ("p", "Halaman /hasil dibuka dengan stempel putusan, kalimat penjelasan, dan label inventaris berisi "
          "ringkasan prosesor, RAM, penyimpanan, dan status. Di bawahnya terdapat lembar spesifikasi yang "
          "membandingkan jawaban dengan syarat resmi untuk setiap kriteria. Contoh putusan “Siap naik” untuk "
          "laptop dengan Core i5-8250U, RAM 8 GB, dan SSD 256 GB ditunjukkan pada {G:siap}."),
    ("fig", "siap", D + "11-hasil-siap.jpg", "Halaman Hasil dengan Putusan Siap Naik", 10.5),
    ("p", "Untuk laptop yang tidak memenuhi syarat, halaman hasil menampilkan jalur yang disarankan dalam bentuk "
          "daftar bernomor. Pada contoh laptop 2017 dengan Core i5-7200U, RAM 4 GB, dan HDD 500 GB, jalur pertama "
          "adalah pindah ke Linux. Sub-daftar distribusinya dimulai dari Linux Mint (Xfce) dan disertai saran "
          "mengganti HDD dengan SSD, seperti ditunjukkan pada {G:pindah}."),
    ("fig", "pindah", D + "12-hasil-pindah.jpg", "Daftar Jalur pada Halaman Hasil dengan Putusan Pindah Jalur", 11),
    ("p", "Jika ada kriteria yang belum bisa dipastikan, halaman hasil menampilkan blok PC Health Check, seperti "
          "ditunjukkan pada {G:pastikan}. Pengguna menjalankan aplikasi resmi Microsoft, lalu menekan “Hasilnya: "
          "bisa naik” atau “Hasilnya: tidak bisa”. Putusan kemudian dihitung ulang dari jawaban tersebut."),
    ("fig", "pastikan", D + "13-hasil-perlu-dipastikan.jpg", "Halaman Hasil dengan Putusan Perlu Dipastikan", 11),
    ("p", "Bagian bawah halaman hasil memuat ringkasan tiga baris CIA Triad untuk jalur teratas, serta tombol "
          "“Salin tautan hasil”, “Simpan sebagai PDF”, dan “Ulangi pemeriksaan”. Saat halaman dicetak, navigasi, "
          "kaki halaman, dan tekstur latar disembunyikan, dan latar berubah menjadi putih."),

    ("h3", "4.1.5 Halaman Panduan"),
    ("p", "Estafet menyediakan lima panduan, yaitu naik ke Windows 11, menyiapkan firmware, pindah ke Linux, "
          "mendaftar ESU, serta mengoper atau mendaur ulang laptop. Setiap panduan diawali kotak “Yang kamu "
          "butuhkan” dan estimasi waktu. Langkah yang berkaitan dengan CIA diberi tag [C], [I], atau [A], dan "
          "langkah tertentu dapat dicentang. Centang disimpan di localStorage *browser* dan dapat direset."),
    ("p", "Panduan Linux menampilkan distribusi terpilih beserta syarat minimum dan tautan unduhan resminya. "
          "Langkah verifikasi *checksum* memuat perintah certutil -hashfile beserta penjelasan setiap bagiannya. "
          "Panduan ESU menampilkan hitung mundur menuju 12 Oktober 2027 dan tombol untuk mengunduh pengingat "
          "kalender. Kedua panduan ditunjukkan pada {G:panduan}."),
    ("figpair", "panduan", D + "14-panduan-linux.jpg", D + "15-panduan-esu.jpg",
     "Panduan Pindah ke Linux", "Panduan ESU dengan Hitung Mundur"),
    ("p", "Setiap panduan memiliki slot video YouTube. Video baru dimuat dari youtube-nocookie.com setelah "
          "pengguna menekan tombol putar, sehingga tidak ada permintaan ke Google sebelum itu. Kesepuluh slot "
          "video masih kosong karena tautannya belum dipilih tim, dan pada *build* produksi slot yang kosong "
          "tidak ditampilkan."),

    ("h3", "4.1.6 Tampilan Seluler"),
    ("p", "Tata letak Estafet menyesuaikan lebar layar. Pada ponsel, menu navigasi dilipat ke dalam elemen yang "
          "dapat dibuka dengan papan ketik, kolom hero disusun bertumpuk, dan tabel kriteria di halaman hasil "
          "berubah menjadi daftar. Tampilan halaman utama dan halaman hasil pada lebar 390 piksel ditunjukkan "
          "pada {G:seluler}."),
    ("figpair", "seluler", D + "18-mobile-landing.jpg", D + "19-mobile-hasil.jpg",
     "Halaman Utama di Ponsel", "Halaman Hasil di Ponsel"),

    ("h2", "4.2 Pengujian"),
    ("h3", "4.2.1 Pengujian Unit"),
    ("p", "Pengujian unit dijalankan dengan perintah npm run test, yang menjalankan Vitest 4.1.12. Hasilnya "
          "adalah 5 berkas pengujian dengan 140 kasus uji, dan seluruh 140 kasus lulus. Rincian per berkas "
          "disajikan pada {T:unit}."),
    ("table", "unit", "Hasil Pengujian Unit",
     ["Berkas", "Yang Diuji", "Jumlah", "Lulus"],
     [
         ["cpu.test.ts", "35 baris tabel prosesor wajib dan 6 uji tambahan pengurai", "41", "41"],
         ["verdict.test.ts", "13 skenario putusan wajib dan 7 aturan tambahan", "20", "20"],
         ["recommend.test.ts", "Rekomendasi distribusi, contoh hero, dan urutan jalur", "16", "16"],
         ["contrast.test.ts", "Rasio kontras pasangan warna yang dipakai", "28", "28"],
         ["misc.test.ts", "Deteksi versi Windows, ID YouTube, tautan berbagi, berkas .ics, hitung mundur, dan "
                          "durasi video", "35", "35"],
         ["Jumlah", "", "140", "140"],
     ],
     [3.6, 8.72, 1.8, 1.8]),
    ("p", "Pengujian unit juga menjaga konsistensi isi situs. Uji contoh hero memastikan laptop pada label "
          "inventaris halaman utama memang menghasilkan putusan pindah jalur dengan Linux Mint (Xfce) sebagai "
          "distribusi pertama. Uji durasi memastikan total kedelapan adegan video tepat 2.700 *frame*, dan uji "
          "hitung mundur memastikan jarak 3 Desember 2026 ke 12 Oktober 2027 adalah 313 hari."),
    ("p", "Uji kontras menemukan satu pasangan warna yang tidak memenuhi ambang teks normal, yaitu putih di atas "
          "Electric Blue dengan rasio 4,498:1. Temuan ini ditindaklanjuti pada rancangan dengan memindahkan teks "
          "berukuran normal ke latar Blue-600. Uji tersebut kini mencatat secara eksplisit bahwa Electric Blue "
          "hanya boleh membawa teks berukuran besar."),
    ("h3", "4.2.2 Pengujian Skenario"),
    ("p", "Pengujian skenario (*black-box*) dijalankan dengan Playwright 1.65.2 terhadap hasil *build* produksi "
          "yang disajikan secara lokal. Pada skenario pemeriksaan, seluruh isian dilakukan hanya dengan papan "
          "ketik, yaitu tombol Tab, panah, spasi, Enter, dan pengetikan teks. Sebanyak 30 skenario dijalankan, dan "
          "seluruhnya memberikan hasil sesuai harapan. Rinciannya disajikan pada {T:skenario}."),
    ("table", "skenario", "Hasil Pengujian Skenario",
     ["No", "Skenario", "Langkah", "Hasil yang Diharapkan", "Hasil", "Status"],
     SKENARIO,
     [0.9, 2.6, 3.6, 3.6, 3.6, 1.62]),
    ("p", "Beberapa skenario sempat gagal pada percobaan pertama, dan penyebabnya dicatat apa adanya. Dua "
          "kegagalan berasal dari skrip uji yang membaca judul sebelum halaman baru selesai dimuat, sehingga "
          "skripnya diperbaiki. Satu kegagalan berasal dari aplikasi, yaitu halaman ESU melebar 2 piksel pada "
          "layar 360 piksel karena label tombol unduh tidak dapat membungkus. Setelah gaya tombol diperbaiki, "
          "seluruh skenario dijalankan ulang dan lulus."),
    ("p", "Pemeriksaan visual terhadap tangkapan layar juga menemukan dua masalah yang tidak tertangkap skenario. "
          "Label inventaris pada hero sempat menimpa paragraf pembuka, dan tautan navigasi “Cara kerja” tampil "
          "seolah sedang aktif. Keduanya telah diperbaiki. Hasil pengujian ini dibaca sebagai indikasi bahwa "
          "fungsi utama bekerja di Chromium, bukan bukti bahwa sistem bebas galat di semua *browser*."),
    ("h3", "4.2.3 Pemeriksaan *Build*"),
    ("p", "Perintah npm run build menjalankan pemeriksaan tipe lalu membangun berkas produksi dengan Vite. Proses "
          "selesai tanpa galat. Ukuran *chunk* utama hasil *build* disajikan pada {T:bundle}."),
    ("table", "bundle", "Ukuran Berkas Hasil *Build*",
     ["Berkas", "Dimuat Saat", "Ukuran", "Setelah Gzip"],
     [
         ["index-\\*.js (*chunk* awal)", "Halaman pertama dibuka", "305,55 kB", "97,53 kB"],
         ["index-\\*.css", "Halaman pertama dibuka", "49,42 kB", "9,35 kB"],
         ["wizardStore-\\*.js", "Membuka /cek atau /hasil", "92,45 kB", "26,98 kB"],
         ["Check-\\*.js", "Membuka /cek", "25,28 kB", "8,16 kB"],
         ["Result-\\*.js", "Membuka /hasil", "28,78 kB", "8,94 kB"],
         ["Guide-\\*.js dan content-\\*.js", "Membuka panduan", "33,01 kB", "11,77 kB"],
         ["ExplainerPlayer-\\*.js", "Menekan tombol putar video", "393,77 kB", "121,09 kB"],
     ],
     [5.2, 5.0, 2.86, 2.86]),
    ("p", "*Chunk* awal berukuran 97,53 kB setelah dikompresi gzip, di bawah batas sekitar 200 kB yang "
          "ditetapkan. Pencarian teks pada *chunk* awal tidak menemukan satu pun rujukan ke Remotion, dan "
          "skenario nomor 28 memastikan *chunk* ExplainerPlayer baru diminta setelah tombol putar ditekan. "
          "Dengan demikian, pengunjung yang tidak menonton video tidak perlu mengunduh 121,09 kB pustaka video."),

    ("h2", "4.3 Pembahasan"),
    ("p", "Setiap fitur Estafet dirancang agar dapat dipetakan ke materi kuliah. Pemetaan tersebut disajikan "
          "pada {T:pemetaan}, lalu dibahas per aspek pada subbab berikutnya."),
    ("table", "pemetaan", "Pemetaan Fitur Estafet ke Materi Kuliah",
     ["Fitur Estafet", "Materi yang Dipraktikkan"],
     [
         ["Semua pemrosesan di *browser*, tanpa server dan *cookie*", "Modul 13 poin 3, *Privacy by Design*; CIA: "
                                                                      "kerahasiaan"],
         ["Mesin aturan deterministik tanpa kecerdasan buatan", "Modul 13 poin 4, solusi tepat guna dan *green "
                                                               "computing*"],
         ["Jalur Linux dan perpanjangan umur laptop", "Modul 13 poin 4, *e-waste* dan kedaulatan digital"],
         ["Langkah verifikasi *checksum* ISO", "CIA: integritas"],
         ["Pencadangan data sebagai langkah pertama", "CIA: ketersediaan"],
         ["Enkripsi disk, 2FA, Secure Boot, dan TPM", "CIA: kerahasiaan; *Defense in Depth*"],
         ["Sematan YouTube mode privasi yang dimuat setelah diklik", "Modul 13 poin 3, *Privacy by Design*"],
         ["Hasil dibagikan melalui *hash* alamat", "Modul 13 poin 3; CIA: kerahasiaan"],
         ["Video *motion graphic* CIA Triad", "Modul 12"],
     ],
     [8.4, 7.52]),
    ("h3", "4.3.1 Kerahasiaan"),
    ("p", "Aspek kerahasiaan diterapkan pada dua tingkat. Pada tingkat sistem, data spesifikasi pengguna tidak "
          "pernah dikirim ke server karena Estafet tidak memiliki *backend*, dan tautan hasil menyimpan jawaban di "
          "bagian *hash* alamat. Pada tingkat panduan, setiap jalur memuat langkah enkripsi disk, penyimpanan "
          "kunci pemulihan, dan 2FA. Panduan Linux juga menyebut terus terang bahwa *passphrase* enkripsi yang "
          "lupa membuat data tidak dapat dibuka, sehingga ada pertukaran antara kerahasiaan dan ketersediaan."),
    ("h3", "4.3.2 Integritas"),
    ("p", "Aspek integritas diterapkan melalui langkah pencocokan *checksum* SHA256 sebelum berkas ISO dipakai. "
          "Langkah ini memuat perintah certutil beserta arti setiap bagiannya, sehingga pengguna awam dapat "
          "memastikan berkas tidak rusak atau dipalsukan. Panduan juga meminta pengguna mengunduh ISO dan "
          "aplikasi hanya dari situs resmi, serta menyalakan Secure Boot. Di sisi sistem, data dari tautan hasil "
          "divalidasi dengan Zod sehingga data yang diubah secara tidak sah ditolak."),
    ("h3", "4.3.3 Ketersediaan"),
    ("p", "Aspek ketersediaan diterapkan dengan menempatkan pencadangan data sebagai langkah pertama di setiap "
          "panduan yang mengubah sistem. Panduan Windows 11 mengingatkan bahwa pengguna dapat kembali ke "
          "Windows 10 dalam sepuluh hari pertama setelah upgrade. ESU diposisikan sebagai jembatan sementara agar "
          "laptop tetap menerima pembaruan keamanan sampai 12 Oktober 2027, disertai pengingat kalender sebulan "
          "sebelum batas itu. Panduan Linux juga menyarankan pengaturan *snapshot* setelah sistem terpasang."),
    ("h3", "4.3.4 Privasi dan Ketahanan Informasi"),
    ("p", "Prinsip *Privacy by Design* diwujudkan sejak arsitektur, bukan ditambahkan belakangan (Herriyance, "
          "2026). Estafet tidak memakai *cookie*, analitik, atau piksel pelacak, dan jenis hurufnya disajikan dari "
          "server situs sendiri. Jawaban pemeriksaan disimpan di sessionStorage sehingga hilang ketika tab "
          "ditutup. Deteksi otomatis hanya membaca informasi umum dan tidak memakai teknik *fingerprinting*. Nama "
          "anggota kelompok ditampilkan di situs, tetapi NIM sengaja tidak ditampilkan."),
    ("p", "Pengujian skenario memberi bukti pendukung untuk klaim tersebut. Selama pengujian panduan dan rute, "
          "satu-satunya *host* yang diminta adalah localhost, dan tidak ada *cookie* yang tercipta setelah "
          "seluruh skenario pemeriksaan. Sematan YouTube memakai pola *facade*, yaitu poster buatan sendiri yang "
          "baru diganti dengan iframe youtube-nocookie.com setelah pengguna menekan putar."),
    ("h3", "4.3.5 Limbah Elektronik, Kedaulatan Digital, dan *Green Computing*"),
    ("p", "Estafet menawarkan jalur ketiga di antara membeli perangkat baru dan memakai sistem tanpa pembaruan. "
          "Untuk laptop yang tidak memenuhi syarat, jalur Linux diletakkan di urutan pertama dengan distribusi "
          "yang disaring sesuai RAM dan penyimpanan. Untuk laptop yang tidak lagi dipakai, panduan oper "
          "menjelaskan cara menghapus data dengan benar dan menyerahkan laptop ke sekolah, komunitas, atau titik "
          "pengumpulan limbah elektronik resmi. Pendekatan ini sejalan dengan gagasan End of 10 bahwa komputer "
          "yang masih berfungsi tidak perlu dibuang (End of 10, t.t.)."),
    ("p", "Dari sisi kedaulatan digital, Estafet tidak hanya menyarankan Linux, tetapi juga menuliskan biayanya "
          "secara jujur. Halaman utama dan panduan menyebut bahwa Linux butuh waktu belajar dan beberapa aplikasi "
          "harus diganti. Panduan Linux juga menyebut bahwa aplikasi Adobe, CorelDRAW, dan banyak game dengan "
          "anti-cheat tidak berjalan di Linux. Sikap ini mengikuti pelajaran dari Schleswig-Holstein, yang "
          "menunjukkan bahwa migrasi ke perangkat lunak terbuka memiliki biaya transisi nyata (Pitel, 2026)."),
    ("p", "Dari sisi *green computing*, keputusan kelayakan dibuat oleh mesin aturan deterministik yang ringan, "
          "sesuai contoh solusi tepat guna pada Modul 13 (Herriyance, 2026). Tidak ada model kecerdasan buatan "
          "yang dijalankan, baik di server maupun di *browser*. Pustaka video yang besar juga hanya dimuat ketika "
          "pengguna benar-benar ingin menontonnya."),
    ("h3", "4.3.6 Keterbatasan"),
    ("p", "Estafet memiliki beberapa keterbatasan yang perlu dicatat. Keterbatasan tersebut adalah sebagai "
          "berikut."),
    ("ol", [
        "Hasil pemeriksaan adalah perkiraan berdasarkan jawaban pengguna. Kesalahan ketik pada nama prosesor atau "
        "salah pilih jawaban dapat mengubah hasil.",
        "Status Celeron, Pentium, Athlon, dan beberapa prosesor lain tidak dapat dipastikan dari nama saja, "
        "sehingga pengguna tetap perlu menjalankan PC Health Check.",
        "Hasil PC Health Check yang dilaporkan pengguna hanya menimpa status prosesor. Jika kriteria lain masih "
        "belum diketahui, putusan dapat tetap “Perlu dipastikan”.",
        "Angka limbah elektronik dan jumlah perangkat terdampak adalah estimasi dari analis dan kelompok "
        "advokasi, dan dua sumber aslinya tidak dapat dibuka saat verifikasi.",
        "Pengujian dilakukan secara otomatis di Chromium. Pengujian dengan pengguna nyata, pengukuran Lighthouse, "
        "dan pengujian di *browser* lain belum dilakukan.",
        "Situs belum di-*deploy*, alamat situs di kode masih berupa alamat sementara, dan kesepuluh slot video "
        "YouTube belum diisi.",
        "Lisensi gratis Remotion berlaku untuk perorangan dan perusahaan dengan paling banyak tiga orang "
        "(Remotion AG, t.t.), sedangkan Kelompok 6 beranggotakan delapan orang. Status lisensi perlu dipastikan "
        "sebelum video dipakai di luar keperluan tugas.",
    ]),
]

# ── BAB V ────────────────────────────────────────────────────────────────

BAB5 = [
    ("h1", "BAB V\nPENUTUP"),
    ("h2", "5.1 Kesimpulan"),
    ("p", "Berdasarkan hasil perancangan, implementasi, dan pengujian, kesimpulan proyek ini adalah sebagai "
          "berikut."),
    ("ol", [
        "Sistem web Estafet berhasil dibangun untuk memperkirakan kelayakan laptop Windows 10 naik ke Windows 11. "
        "Pemeriksaan delapan langkah, pengurai nama prosesor dengan tiga belas aturan, dan mesin keputusan enam "
        "kriteria berjalan sepenuhnya di *browser*, dan 140 kasus uji unitnya lulus seluruhnya.",
        "Sistem menentukan jalur pengganti melalui lima putusan dan aturan rekomendasi distribusi Linux "
        "berdasarkan RAM dan penyimpanan. Laptop yang tidak memenuhi syarat diarahkan ke Linux, ESU sebagai "
        "jembatan, atau pengoperan yang aman, sehingga tidak langsung menjadi limbah elektronik.",
        "CIA Triad diterapkan sebagai daftar periksa di setiap jalur, yaitu enkripsi dan 2FA untuk kerahasiaan, "
        "*checksum* dan sumber resmi untuk integritas, serta pencadangan dan ESU untuk ketersediaan. *Privacy by "
        "Design* diterapkan melalui arsitektur tanpa *backend*, *cookie*, dan pelacak, yang didukung hasil "
        "pengujian bahwa tidak ada permintaan ke pihak ketiga.",
        "Konsep CIA Triad dan studi kasus Windows 10 disampaikan melalui video *motion graphic* berdurasi 90 "
        "detik dengan tokoh mahasiswa bernama Raka. Video berjalan di halaman utama tanpa membebani muatan awal, "
        "dan dilengkapi transkrip bagi pengguna yang tidak dapat atau tidak ingin menonton.",
    ]),
    ("h2", "5.2 Saran"),
    ("p", "Saran untuk pengembangan Estafet selanjutnya adalah sebagai berikut."),
    ("ol", [
        "Melakukan uji pengguna dengan responden nyata, misalnya mahasiswa pemilik laptop lama, untuk mengukur "
        "kemudahan pemakaian dan ketepatan hasil dibandingkan dengan PC Health Check.",
        "Mengisi slot video tutorial, men-*deploy* situs, lalu mengukur kinerja dan aksesibilitasnya dengan "
        "Lighthouse.",
        "Menambah versi antarmuka berbahasa Inggris atau bahasa daerah agar Estafet menjangkau pengguna yang "
        "lebih luas.",
        "Menambah distribusi lain, misalnya distribusi yang lebih ringan untuk laptop dengan RAM di bawah 2 GB, "
        "setelah syarat minimumnya diverifikasi.",
        "Menyempurnakan blok PC Health Check agar pengguna dapat melaporkan kriteria yang gagal, bukan hanya hasil "
        "akhirnya.",
    ]),
]

# ── Daftar Pustaka (APA 7, urut abjad) ─────────────────────────────────

REFS = [
    "Anderson, R. (2020). *Security engineering: A guide to building dependable distributed systems* (Ed. ke-3). "
    "Wiley.",
    "Canonical. (2026, 23 April). *Ubuntu 26.04 LTS release notes*. Ubuntu Documentation. "
    "https://documentation.ubuntu.com/release-notes/26.04/",
    "*China joins Europe in scrapping Windows for Linux*. (2026, 21 Agustus). Slashdot. "
    "https://linux.slashdot.org/story/26/08/21/2158246/china-joins-europe-in-scrapping-windows-for-linux",
    "Clem. (2025, 20 Desember). *Linux Mint 22.3 “Zena” – BETA release*. The Linux Mint Blog. "
    "https://blog.linuxmint.com/?p=4973",
    "DeMaio, D. (2025, 15 September). *Cantillon lessons guide shift to open-source*. openSUSE News. "
    "https://news.opensuse.org/2025/09/15/cantillon-lessons-guide-shift-to-open-source",
    "Desruisseaux, B. (Ed.). (2009). *Internet calendaring and scheduling core object specification (iCalendar)* "
    "(RFC 5545). Internet Engineering Task Force. https://datatracker.ietf.org/doc/html/rfc5545",
    "End of 10. (t.t.). *End of 10*. Diakses pada 3 Desember 2026, dari https://endof10.org",
    "Garn, D. (2026, 18 Maret). *The End of 10: How Linux could help Windows 10 PCs live on*. TechTarget. "
    "https://www.techtarget.com/enterprise-software/feature/The-End-of-10-How-Linux-could-help-Windows-10-PCs-live-on",
    "Herriyance. (2026). *Modul 13: Dampak sosial & ketahanan informasi* [Materi kuliah Pengantar Ilmu Komputer]. "
    "Program Studi S1 Ilmu Komputer, Universitas Sumatera Utara.",
    "Kelly, R. (2023, 21 Desember). *Windows 10 end of life could prompt torrent of e-waste as 240 million devices "
    "set for scrapheap*. ITPro. https://www.itpro.com/software/windows/windows-10-end-of-life-could-prompt-torrent-"
    "of-e-waste-as-240-million-devices-set-for-scrapheap",
    "Krempl, S. (2025, 7 Desember). *Goodbye, Microsoft: Schleswig-Holstein relies on open source and saves "
    "millions*. heise online. https://heise.de/-11105459",
    "Mahiques, R. (2025, 8 Oktober). *Prepare your fleet for Windows 10 EOL with open optionality*. SUSE. "
    "https://www.suse.com/c/prepare-your-fleet-for-windows-10-eol-with-open-optionality",
    "Microsoft. (2025, 16 Oktober). *Windows 11 supported Intel processors*. Microsoft Learn. "
    "https://learn.microsoft.com/windows-hardware/design/minimum/supported/windows-11-supported-intel-processors",
    "Microsoft. (2026, 14 Juli). *Windows 11 requirements*. Microsoft Learn. "
    "https://learn.microsoft.com/windows/whats-new/windows-11-requirements",
    "Microsoft. (t.t.-a). *Windows 10 consumer extended security updates (ESU)*. Diakses pada 3 Desember 2026, "
    "dari https://www.microsoft.com/windows/extended-security-updates",
    "Microsoft. (t.t.-b). *Windows 11 specs and system requirements*. Diakses pada 3 Desember 2026, dari "
    "https://www.microsoft.com/windows/windows-11-specifications",
    "Nextcloud. (2026). *From dependency to sovereignty: How Schleswig-Holstein moved 30,000 public servants off "
    "Microsoft 365* [Kisah sukses]. https://nextcloud.com/c/uploads/2026/10/schleswig-holstein-success-story.pdf",
    "Nieles, M., Dempsey, K., & Pillitteri, V. Y. (2017). *An introduction to information security* (NIST Special "
    "Publication 800-12 Rev. 1). National Institute of Standards and Technology. "
    "https://doi.org/10.6028/NIST.SP.800-12r1",
    "Pitel, L. (2026, 4 April). *Inside the German state trying to break free from Microsoft*. The Irish Times. "
    "https://www.irishtimes.com/business/2026/04/04/inside-the-german-state-trying-to-break-free-from-microsoft/",
    "Remotion AG. (t.t.). *Licensing*. Diakses pada 3 Desember 2026, dari https://www.remotion.dev/license",
    "Speed, R. (2023, 27 Oktober). *PIRG petitions Microsoft to extend the life of Windows 10*. The Register. "
    "https://www.theregister.com/2023/10/27/microsoft_petitioned_to_keep_windows/",
    "Strubell, E., Ganesh, A., & McCallum, A. (2020). Energy and policy considerations for modern deep learning "
    "research. *Proceedings of the AAAI Conference on Artificial Intelligence, 34*(09), 13693–13696. "
    "https://doi.org/10.1609/aaai.v34i09.7123",
    "World Wide Web Consortium. (2025). *Web content accessibility guidelines (WCAG) 2.1* [W3C Recommendation]. "
    "https://www.w3.org/TR/WCAG21/",
    "Zorin Group. (2026a, 14 Oktober). *Getting Zorin OS Lite*. Zorin Help. "
    "https://help.zorin.com/docs/getting-started/getting-zorin-os-lite/",
    "Zorin Group. (2026b, 9 Januari). *System requirements*. Zorin Help. "
    "https://help.zorin.com/docs/getting-started/system-requirements",
]

BACK = [
    ("h1", "DAFTAR PUSTAKA"),
    ("refs", REFS),

    ("h1", "LAMPIRAN"),
    ("h2", "Lampiran 1. Dokumentasi Tampilan Website"),
    ("p", "Lampiran ini memuat tangkapan layar bagian situs yang tidak ditampilkan di BAB IV."),
    ("lampfig", D + "02-landing-masalah.jpg", "Bagian Masalahnya pada halaman utama", 14),
    ("lampfig", D + "05-landing-kedaulatan.jpg", "Bagian Jejak Fisik dan Kedaulatan pada halaman utama", 14),
    ("lampfig", D + "10-cek-ringkasan.jpg", "Langkah ringkasan jawaban pada halaman pemeriksaan", 14),
    ("lampfig", D + "17-tentang.jpg", "Halaman Tentang", 14),

    ("h2", "Lampiran 2. Cuplikan Video *Motion Graphic*"),
    ("p", "Cuplikan berikut dirender dengan Remotion dari komposisi EstafetExplainer. Setiap cuplikan diambil dari "
          "bagian tengah adegan, pada *frame* ketika animasi utamanya sudah selesai."),
    ("lamppair", D + "video-s1.jpg", D + "video-s2.jpg", "(a) S1 Tanggal, frame 75", "(b) S2 Raka, frame 300"),
    ("lamppair", D + "video-s3.jpg", D + "video-s4.jpg", "(a) S3 Pilihan, frame 600", "(b) S4 Angka, frame 900"),
    ("lamppair", D + "video-s5.jpg", D + "video-s6.jpg", "(a) S5 CIA, frame 1460", "(b) S6 Estafet, frame 1900"),
    ("lamppair", D + "video-s7.jpg", D + "video-s8.jpg", "(a) S7 Cara kerja, frame 2220", "(b) S8 Ajakan, frame 2660"),

    ("h2", "Lampiran 3. Ringkasan Hasil Pengujian Otomatis"),
    ("p", "Ringkasan seluruh pengujian otomatis yang dijalankan pada 3 Desember 2026 disajikan di bawah ini. "
          "Keluaran lengkapnya tersimpan di folder laporan/bukti dan laporan/tools pada repositori proyek."),
    ("lamptable", "Ringkasan pemeriksaan dan pengujian otomatis",
     ["Pemeriksaan", "Perintah atau Skrip", "Hasil"],
     [
         ["Pemeriksaan tipe", "npm run typecheck", "Selesai tanpa galat"],
         ["Pengujian unit", "npm run test", "5 berkas, 140 kasus uji, 140 lulus"],
         ["*Build* produksi", "npm run build", "Selesai tanpa galat; *chunk* awal 97,53 kB setelah gzip"],
         ["Skenario pemeriksaan dan hasil", "laporan/tools/qa-scenarios.mjs", "14 skenario, 14 sesuai"],
         ["Skenario panduan, rute, dan privasi", "laporan/tools/qa-guides.mjs", "11 skenario, 11 sesuai"],
         ["Skenario tata letak, aksesibilitas, dan video", "laporan/tools/qa-misc.mjs", "5 skenario, 5 sesuai"],
         ["Slot video YouTube", "npm run check:videos", "10 slot kosong, 0 tidak valid"],
     ],
     [5.0, 5.4, 5.52]),
    ("p", "Pengurai nama prosesor diuji dengan 35 masukan wajib. Daftar masukan dan status yang diharapkan "
          "disajikan di bawah ini, dan seluruhnya lulus."),
    ("lamptable", "Masukan uji pengurai nama prosesor",
     ["Masukan", "Status yang Diharapkan"],
     [
         ["Intel(R) Core(TM) i5-7200U CPU @ 2.50GHz", "Tidak didukung (generasi 7)"],
         ["Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz", "Didukung (generasi 8)"],
         ["Intel(R) Core(TM) i3-1005G1 CPU @ 1.20GHz", "Didukung (generasi 10)"],
         ["11th Gen Intel(R) Core(TM) i5-1135G7 @ 2.40GHz", "Didukung (generasi 11)"],
         ["12th Gen Intel(R) Core(TM) i5-1235U", "Didukung (generasi 12)"],
         ["13th Gen Intel(R) Core(TM) i7-13700H", "Didukung (generasi 13)"],
         ["Intel(R) Core(TM) i7-10510U CPU @ 1.80GHz", "Didukung (generasi 10)"],
         ["Intel(R) Core(TM) i7-4510U CPU @ 2.00GHz", "Tidak didukung (generasi 4)"],
         ["Intel(R) Core(TM) i5-2410M CPU @ 2.30GHz", "Tidak didukung (generasi 2)"],
         ["Intel(R) Core(TM) i5 CPU M 520 @ 2.40GHz", "Tidak didukung (generasi 1)"],
         ["i5 7200u", "Tidak didukung (masukan longgar)"],
         ["Intel(R) Core(TM) m3-7Y30 CPU @ 1.00GHz", "Tidak didukung (Core m generasi 7)"],
         ["Intel(R) Core(TM) m3-8100Y CPU @ 1.10GHz", "Didukung (Core m generasi 8)"],
         ["Intel(R) Core(TM) Ultra 5 125U", "Didukung"],
         ["Intel(R) Core(TM) 5 120U", "Didukung"],
         ["Intel(R) N100", "Didukung"],
         ["Intel(R) Celeron(R) N4020 CPU @ 1.10GHz", "Belum pasti (kemungkinan didukung)"],
         ["Intel(R) Celeron(R) CPU N3350 @ 1.10GHz", "Belum pasti (kemungkinan tidak)"],
         ["Intel(R) Pentium(R) Silver N6000 @ 1.10GHz", "Belum pasti (kemungkinan didukung)"],
         ["Intel(R) Atom(TM) x5-Z8350 CPU @ 1.44GHz", "Tidak didukung"],
         ["AMD Ryzen 5 3500U with Radeon Vega Mobile Gfx", "Didukung"],
         ["AMD Ryzen 3 3250U with Radeon Graphics", "Didukung"],
         ["AMD Ryzen 5 2500U with Radeon Vega Mobile Gfx", "Tidak didukung (Raven Ridge)"],
         ["AMD Ryzen 3 2200G with Radeon Vega Graphics", "Tidak didukung (Raven Ridge)"],
         ["AMD Ryzen 5 2600 Six-Core Processor", "Didukung (Zen+)"],
         ["AMD Ryzen 7 1700 Eight-Core Processor", "Tidak didukung (Zen 1)"],
         ["AMD Ryzen 5 PRO 3500U w/ Radeon Vega Mobile Gfx", "Didukung"],
         ["AMD Ryzen 7 7735HS with Radeon Graphics", "Didukung"],
         ["AMD Ryzen AI 9 HX 370 w/ Radeon 890M", "Didukung"],
         ["AMD A9-9425 RADEON R5, 5 COMPUTE CORES 2C+3G", "Tidak didukung"],
         ["AMD E2-9000e RADEON R2, 4 COMPUTE CORES 2C+2G", "Tidak didukung"],
         ["AMD Athlon Silver 3050U with Radeon Graphics", "Belum pasti"],
         ["Snapdragon (TM) 7c @ 2.40 GHz", "Didukung"],
         ["(kosong)", "Tidak dikenali"],
         ["prosesor biasa", "Tidak dikenali"],
     ],
     [9.4, 6.52]),
]

MAIN = BAB1 + BAB2 + BAB3 + BAB4 + BAB5 + BACK
