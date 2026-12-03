import { links } from '../../../data/links';
import type { Guide } from '../types';

export const operGuide: Guide = {
  slug: 'oper',
  lane: '05',
  title: 'Oper laptopmu',
  accent: 'ke tangan yang tepat.',
  intro:
    'Laptop yang tidak lagi kamu pakai masih bisa berguna untuk orang lain. Pastikan datamu tidak ikut berpindah tangan.',
  needs: ['Tempat backup', 'Charger', 'Waktu luang beberapa jam untuk proses reset'],
  time: 'Beberapa jam (proses "Clean data" lama)',
  metaTitle: 'Panduan oper atau daur ulang laptop',
  metaDescription:
    'Cara menyiapkan laptop lama sebelum dioper atau didaur ulang: backup, keluar dari akun, hapus data dengan benar, dan serahkan ke tempat yang tepat.',
  steps: [
    {
      id: 'backup',
      title: 'Backup',
      cia: ['A'],
      checklist: true,
      blocks: [{ type: 'p', text: 'Salin semua file penting ke hard disk eksternal atau penyimpanan cloud sebelum apa pun dihapus.' }],
    },
    {
      id: 'keluar-akun',
      title: 'Keluar dari semua akun',
      cia: ['C'],
      checklist: true,
      blocks: [
        {
          type: 'p',
          text: 'Logout dari browser, WhatsApp Desktop, dan aplikasi lain. Hapus laptop dari daftar perangkat di akun Microsoft (account.microsoft.com/devices) dan di pengaturan keamanan akun Google.',
        },
        { type: 'links', items: [{ label: 'Daftar perangkat akun Microsoft', href: links.msDevices }] },
      ],
    },
    {
      id: 'hapus-data',
      title: 'Hapus data dengan benar',
      cia: ['C'],
      checklist: true,
      videoKey: 'resetPc',
      blocks: [
        {
          type: 'p',
          text: '`Settings › Update & Security › Recovery › Reset this PC › Get started › Remove everything`. Di "Change settings", nyalakan "Clean data". Prosesnya bisa memakan beberapa jam, tapi data jauh lebih sulit dipulihkan orang lain.',
        },
      ],
    },
    {
      id: 'pasang-linux',
      title: 'Atau pasang Linux dulu',
      blocks: [
        {
          type: 'p',
          text: 'Laptop yang sudah berisi Linux bisa langsung dipakai penerimanya dengan update keamanan. Di panduan Linux, pilih "Hapus disk dan instal".',
        },
        { type: 'links', items: [{ label: 'Buka panduan Linux', href: '/panduan/linux', internal: true }] },
      ],
    },
    {
      id: 'serahkan',
      title: 'Serahkan ke tangan yang tepat',
      blocks: [
        {
          type: 'p',
          text: 'Sekolah, komunitas, atau keluarga yang membutuhkan. Kalau benar-benar rusak, bawa ke titik pengumpulan limbah elektronik resmi di kotamu (tanyakan ke Dinas Lingkungan Hidup setempat). Jangan dibuang ke tempat sampah rumah tangga.',
        },
      ],
    },
    {
      id: 'baterai',
      title: 'Baterai menggembung',
      warning: 'Jangan dicas atau ditekan. Bawa ke servis resmi atau titik pengumpulan limbah elektronik.',
      blocks: [],
    },
  ],
};
