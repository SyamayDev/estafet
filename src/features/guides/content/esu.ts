import { links } from '../../../data/links';
import type { Guide } from '../types';

export const esuGuide: Guide = {
  slug: 'esu',
  lane: '04',
  title: 'ESU itu jembatan,',
  accent: 'bukan tujuan.',
  intro:
    '{{term:esu|ESU}} gratis untuk perangkat pribadi diperpanjang sampai 12 Oktober 2027. ESU hanya memberi update keamanan. Tidak ada fitur baru. Ini menunda masalah, bukan menyelesaikannya.',
  needs: ['Windows 10 versi 22H2', 'Akun administrator', 'Akun Microsoft'],
  time: 'Tergantung jumlah update yang tertunda',
  metaTitle: 'Panduan ESU Windows 10',
  metaDescription:
    'Cara mendaftar Extended Security Updates (ESU) Windows 10 untuk perangkat pribadi, berlaku sampai 12 Oktober 2027, plus pengingat kalender.',
  steps: [
    {
      id: 'versi-22h2',
      title: 'Pastikan Windows 10 versi 22H2',
      blocks: [
        { type: 'p', text: 'Tekan Windows + R, ketik `winver`. Kalau belum 22H2, jalankan Windows Update dulu.' },
        {
          type: 'note',
          text: 'ESU berlaku untuk edisi Home, Pro, Pro Education, dan Workstations di perangkat pribadi (bukan perangkat kantor yang dikelola).',
        },
      ],
    },
    {
      id: 'akun',
      title: 'Masuk dengan akun administrator dan akun Microsoft',
      blocks: [],
    },
    {
      id: 'daftar',
      title: 'Daftar',
      videoKey: 'esuEnroll',
      blocks: [
        {
          type: 'p',
          text: '`Settings › Update & Security › Windows Update` → klik "Enroll now". Kalau tautannya belum muncul, selesaikan semua update dulu. Ketersediaan dan pilihan pendaftaran bisa berbeda di tiap negara.',
        },
        { type: 'links', items: [{ label: 'Halaman resmi program ESU (Microsoft)', href: links.esuSupport }] },
      ],
    },
    {
      id: 'cara-daftar',
      title: 'Pilih cara daftar',
      blocks: [
        {
          type: 'list',
          items: [
            'Sinkronkan pengaturan dengan Windows Backup (tanpa biaya tambahan).',
            'Tukar 1.000 poin Microsoft Rewards.',
            'Bayar sekali (sekitar US$30; harga lokal bisa berbeda).',
          ],
        },
        { type: 'note', text: 'Satu lisensi berlaku untuk maksimal 10 perangkat.' },
      ],
    },
    {
      id: 'rencana',
      title: 'Rencanakan langkah berikutnya',
      blocks: [
        {
          type: 'p',
          text: 'Pasang pengingat sebulan sebelum ESU berakhir, supaya ada waktu untuk pindah dengan tenang.',
        },
        { type: 'action', kind: 'ics' },
        {
          type: 'links',
          items: [
            { label: 'Lihat jalur Linux', href: '/panduan/linux', internal: true },
            { label: 'Cek ulang laptopmu', href: '/cek', internal: true },
          ],
        },
      ],
    },
  ],
};
