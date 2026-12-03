import type { Guide } from '../types';

export const firmwareGuide: Guide = {
  slug: 'siapkan-firmware',
  lane: '02',
  title: 'TPM, Secure Boot, dan UEFI.',
  accent: 'Sering cuma perlu dinyalakan.',
  intro:
    'Banyak laptop sebenarnya punya {{term:tpm|TPM}} dan {{term:secure-boot|Secure Boot}}, hanya belum aktif. Pengaturannya ada di {{term:uefi|UEFI}}, program pertama yang berjalan saat laptop menyala.',
  needs: ['Charger', 'HP untuk memotret layar pengaturan', 'Backup data (wajib untuk langkah Legacy ke UEFI)'],
  time: 'Tergantung model laptop; langkah Legacy ke UEFI paling lama',
  topWarning: 'Foto setiap layar pengaturan sebelum mengubah apa pun. Ubah hanya opsi yang disebut di sini.',
  metaTitle: 'Panduan TPM, Secure Boot, dan UEFI',
  metaDescription:
    'Cara mengaktifkan TPM (Intel PTT / AMD fTPM), menyalakan Secure Boot, dan mengubah mode Legacy ke UEFI dengan MBR2GPT.',
  steps: [
    {
      id: 'masuk-uefi',
      title: 'Masuk ke pengaturan UEFI dari Windows',
      videoKey: 'enableTpm',
      blocks: [
        {
          type: 'p',
          text: '`Settings › Update & Security › Recovery › Advanced startup › Restart now` → `Troubleshoot › Advanced options › UEFI Firmware Settings › Restart`.',
        },
      ],
    },
    {
      id: 'aktifkan-tpm',
      title: 'Aktifkan TPM',
      cia: ['C'],
      blocks: [
        {
          type: 'p',
          text: 'Cari opsi bernama "Intel PTT" / "Intel Platform Trust Technology" (Intel) atau "fTPM" / "AMD fTPM" (AMD), biasanya di menu Security atau Advanced. Ubah ke Enabled, lalu Save & Exit.',
        },
        { type: 'p', text: 'Setelah itu cek lagi dengan `tpm.msc`.' },
      ],
    },
    {
      id: 'tpm-12',
      title: 'TPM 1.2?',
      blocks: [
        {
          type: 'p',
          text: 'Beberapa laptop bisnis bisa memperbarui TPM 1.2 ke 2.0 lewat update firmware dari situs pabrikan. Cari model laptopmu di situs resmi pabrikannya.',
        },
      ],
    },
    {
      id: 'secure-boot',
      title: 'Nyalakan Secure Boot',
      cia: ['I'],
      blocks: [
        {
          type: 'p',
          text: 'Di menu Boot atau Security, ubah Secure Boot ke Enabled. Opsi ini hanya ada di mode UEFI.',
        },
      ],
    },
    {
      id: 'legacy-ke-uefi',
      title: 'Dari Legacy ke UEFI (lanjutan)',
      warning: 'Backup dulu. Kalau BitLocker aktif, tangguhkan dulu. Untuk pemula, sebaiknya minta bantuan.',
      blocks: [
        {
          type: 'p',
          text: 'Disk harus diubah dari MBR ke GPT dengan alat resmi Microsoft, MBR2GPT. Buka Command Prompt sebagai administrator, jalankan:',
        },
        {
          type: 'code',
          code: 'mbr2gpt /validate /allowFullOS',
          explain: [
            { part: 'mbr2gpt', meaning: 'alat bawaan Windows untuk mengubah tabel partisi disk dari MBR ke GPT.' },
            { part: '/validate', meaning: 'hanya memeriksa apakah disk bisa diubah; belum ada yang diubah.' },
            { part: '/allowFullOS', meaning: 'mengizinkan alat ini berjalan dari Windows yang sedang menyala.' },
          ],
        },
        { type: 'p', text: 'Kalau berhasil, jalankan:' },
        {
          type: 'code',
          code: 'mbr2gpt /convert /allowFullOS',
          explain: [{ part: '/convert', meaning: 'benar-benar mengubah disk dari MBR ke GPT.' }],
        },
        {
          type: 'p',
          text: 'Setelah itu masuk ke pengaturan firmware dan ganti mode boot dari Legacy/CSM ke UEFI.',
        },
      ],
    },
    {
      id: 'cek-ulang',
      title: 'Cek ulang',
      blocks: [
        {
          type: 'p',
          text: 'Kembali ke pemeriksaan. Jawaban lain dipertahankan; kamu hanya mengisi ulang TPM dan firmware.',
        },
        { type: 'action', kind: 'recheck-firmware' },
      ],
    },
  ],
};
