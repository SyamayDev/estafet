import type { PathId } from '../../lib/recommend';
import type { Verdict } from '../../lib/verdict';

export type PathContent = {
  title: string;
  reason: (v: Verdict) => string;
  cost: string;
  to: string;
};

export const pathContent: Record<PathId, PathContent> = {
  'windows-11': {
    title: 'Naik ke Windows 11',
    reason: (v) =>
      v === 'almost'
        ? 'Setelah pengaturan di atas diubah, laptopmu bisa naik lewat upgrade resmi yang gratis.'
        : v === 'check'
          ? 'Kalau PC Health Check menyatakan bisa, upgrade resmi ini gratis.'
          : 'Laptopmu memenuhi syarat. Upgrade resmi ini gratis.',
    cost: 'Gratis · ±1–2 jam',
    to: '/panduan/windows-11',
  },
  'fix-firmware': {
    title: 'Siapkan firmware: TPM, Secure Boot, UEFI',
    reason: () => 'Ubah pengaturan yang menghalangi upgrade. Foto setiap layar sebelum mengubah apa pun.',
    cost: 'Gratis · waktunya tergantung model laptop',
    to: '/panduan/siapkan-firmware',
  },
  linux: {
    title: 'Pindah ke Linux',
    reason: (v) =>
      v === 'switch'
        ? 'Sistem terbuka yang tetap menerima update keamanan dan bisa berjalan di laptop ini. Ada waktu belajar, dan beberapa aplikasi harus diganti.'
        : 'Gratis dan terbuka. Linux butuh waktu belajar, dan beberapa aplikasi harus diganti.',
    cost: 'Gratis · ±2 jam · butuh flashdisk 8 GB atau lebih',
    to: '/panduan/linux',
  },
  esu: {
    title: 'Daftar ESU sebagai jembatan',
    reason: () =>
      'Update keamanan Windows 10 tetap datang sampai 12 Oktober 2027. Ini menunda masalah, bukan menyelesaikannya.',
    cost: 'Gratis lewat Windows Backup, atau bayar sekali (sekitar US$30) · berlaku sampai 12 Oktober 2027',
    to: '/panduan/esu',
  },
  oper: {
    title: 'Oper atau daur ulang dengan aman',
    reason: () =>
      'Kalau laptop tidak lagi kamu pakai, hapus datamu dengan benar lalu serahkan ke tangan yang tepat.',
    cost: 'Gratis · reset bisa memakan beberapa jam',
    to: '/panduan/oper',
  },
  'secure-11': {
    title: 'Amankan Windows 11-mu',
    reason: () => 'Laptopmu sudah memakai Windows 11. Tinggal jalankan daftar periksa keamanan.',
    cost: 'Gratis · 5 butir daftar periksa',
    to: '/panduan/windows-11#setelah-upgrade',
  },
};

export type CiaLine = { letter: 'C' | 'I' | 'A'; name: string; text: string };

const windowsCia: CiaLine[] = [
  { letter: 'C', name: 'Kerahasiaan', text: 'Aktifkan enkripsi perangkat dan verifikasi dua langkah (2FA) setelah upgrade.' },
  { letter: 'I', name: 'Integritas', text: 'Ambil Windows hanya lewat Windows Update atau situs resmi Microsoft.' },
  { letter: 'A', name: 'Ketersediaan', text: 'Backup data sebelum upgrade dimulai, di dua tempat kalau bisa.' },
];

/** Ringkasan CIA tiga baris yang relevan dengan jalur teratas. */
export const ciaByPath: Record<PathId, CiaLine[]> = {
  'windows-11': windowsCia,
  'fix-firmware': [
    { letter: 'C', name: 'Kerahasiaan', text: 'TPM menyimpan kunci enkripsi; mengaktifkannya membuka jalan untuk enkripsi disk.' },
    { letter: 'I', name: 'Integritas', text: 'Secure Boot memastikan hanya sistem tepercaya yang dijalankan saat laptop menyala.' },
    { letter: 'A', name: 'Ketersediaan', text: 'Backup dulu dan foto setiap layar pengaturan sebelum mengubah apa pun.' },
  ],
  'secure-11': windowsCia,
  linux: [
    { letter: 'C', name: 'Kerahasiaan', text: 'Aktifkan enkripsi disk saat instalasi kalau ditawarkan, dan catat passphrase-nya.' },
    { letter: 'I', name: 'Integritas', text: 'Cocokkan checksum ISO dengan nilai di situs resmi sebelum membuat flashdisk.' },
    { letter: 'A', name: 'Ketersediaan', text: 'Backup semua file penting sebelum partisi diubah.' },
  ],
  esu: [
    { letter: 'C', name: 'Kerahasiaan', text: 'Celah keamanan tetap ditambal sampai 12 Oktober 2027.' },
    { letter: 'I', name: 'Integritas', text: 'Daftar ESU hanya lewat Windows Update, bukan lewat situs atau tautan lain.' },
    { letter: 'A', name: 'Ketersediaan', text: 'Pasang pengingat supaya ada waktu pindah sebelum ESU berakhir.' },
  ],
  oper: [
    { letter: 'C', name: 'Kerahasiaan', text: 'Keluar dari semua akun dan hapus data dengan opsi "Clean data" sebelum laptop berpindah tangan.' },
    { letter: 'I', name: 'Integritas', text: 'Kalau memasang sistem baru sebelum dioper, ambil installer dari situs resmi.' },
    { letter: 'A', name: 'Ketersediaan', text: 'Backup dulu. Setelah reset, data tidak bisa dikembalikan.' },
  ],
};
