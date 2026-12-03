import { links } from '../../../data/links';
import type { Guide } from '../types';

export const windows11Guide: Guide = {
  slug: 'windows-11',
  lane: '01',
  title: 'Naik ke Windows 11,',
  accent: 'lalu amankan.',
  intro:
    'Upgrade resmi ke Windows 11 gratis untuk laptop yang memenuhi syarat. Ikuti urutannya: backup dulu, pastikan, upgrade, lalu amankan.',
  needs: ['Charger', 'Internet stabil', 'Tempat backup: flashdisk, hard disk eksternal, atau penyimpanan cloud'],
  time: '±1–2 jam',
  metaTitle: 'Panduan naik ke Windows 11',
  metaDescription:
    'Langkah demi langkah upgrade resmi Windows 10 ke Windows 11, dari backup sampai daftar periksa keamanan setelah upgrade.',
  steps: [
    {
      id: 'backup',
      title: 'Backup dulu',
      cia: ['A'],
      checklist: true,
      blocks: [
        {
          type: 'p',
          text: 'Salin Dokumen, Foto, dan file tugas ke flashdisk/hard disk eksternal atau penyimpanan cloud. Simpan di dua tempat berbeda kalau bisa.',
        },
      ],
    },
    {
      id: 'pc-health-check',
      title: 'Pastikan dengan PC Health Check',
      checklist: true,
      videoKey: 'pcHealthCheck',
      blocks: [
        { type: 'p', text: 'Unduh dari tautan resmi Microsoft, buka, lalu klik "Check now".' },
        { type: 'links', items: [{ label: 'Unduh PC Health Check (Microsoft)', href: links.pcHealthCheck }] },
      ],
    },
    {
      id: 'siapkan',
      title: 'Siapkan laptop',
      checklist: true,
      blocks: [
        {
          type: 'p',
          text: 'Colokkan charger. Kosongkan ruang penyimpanan secukupnya; Windows akan memberi tahu kalau ruangnya kurang.',
        },
      ],
    },
    {
      id: 'mulai-upgrade',
      title: 'Mulai upgrade',
      videoKey: 'win11Upgrade',
      blocks: [
        {
          type: 'p',
          text: 'Buka `Settings › Update & Security › Windows Update`, lalu klik "Check for updates". Kalau muncul tawaran Windows 11, klik "Download and install". Kalau tidak muncul, pakai Windows 11 Installation Assistant dari situs resmi Microsoft.',
        },
        { type: 'note', text: 'Upgrade lewat Windows Update butuh Windows 10 versi 2004 atau lebih baru.' },
        { type: 'links', items: [{ label: 'Unduhan Windows 11 (Microsoft)', href: links.win11Download }] },
      ],
    },
    {
      id: 'tunggu',
      title: 'Tunggu sampai selesai',
      warning: 'Jangan matikan laptop saat proses berjalan. Laptop akan restart beberapa kali.',
      blocks: [],
    },
    {
      id: 'setelah-upgrade',
      title: 'Amankan setelah upgrade',
      blocks: [
        { type: 'p', text: 'Centang satu per satu. Setiap butir menjaga satu pilar keamanan informasi.' },
        {
          type: 'checklist',
          items: [
            { id: 'update', cia: 'I', text: 'Jalankan Windows Update sampai tidak ada update tersisa.' },
            {
              id: 'enkripsi',
              cia: 'C',
              text: 'Aktifkan {{term:enkripsi|enkripsi}} perangkat (`Settings › Privacy & security › Device encryption`, atau BitLocker di edisi Pro) dan **simpan recovery key** di tempat aman.',
            },
            {
              id: '2fa',
              cia: 'C',
              text: 'Pasang PIN Windows Hello dan aktifkan verifikasi dua langkah (2FA) di akun Microsoft, Google, dan email.',
            },
            { id: 'sumber-resmi', cia: 'I', text: 'Unduh aplikasi hanya dari situs resmi atau Microsoft Store.' },
            { id: 'backup-otomatis', cia: 'A', text: 'Atur backup otomatis (File History atau OneDrive).' },
          ],
        },
      ],
    },
    {
      id: 'ada-masalah',
      title: 'Ada masalah?',
      blocks: [
        {
          type: 'p',
          text: 'Dalam 10 hari pertama setelah upgrade, kamu bisa kembali ke Windows 10 lewat `Settings › System › Recovery › Go back`.',
        },
      ],
    },
  ],
};
