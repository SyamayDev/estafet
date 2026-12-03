import type { Distro } from '../../../data/distros';
import { links } from '../../../data/links';
import type { Guide } from '../types';

export function linuxGuide(distro: Distro): Guide {
  return {
    slug: 'linux',
    lane: '03',
    title: 'Pindah ke Linux,',
    accent: 'langkah demi langkah.',
    intro:
      'Linux memberi laptopmu sistem yang tetap menerima update keamanan. Jujur saja: ada waktu belajar, dan beberapa aplikasi harus diganti.',
    needs: [
      'Flashdisk 8 GB atau lebih (isinya akan terhapus)',
      'Hard disk eksternal untuk backup',
      'Charger dan internet',
    ],
    time: '±2 jam',
    metaTitle: `Panduan pindah ke Linux: ${distro.name}`,
    metaDescription:
      'Pindah dari Windows 10 ke Linux dengan aman: backup, unduh ISO resmi, cocokkan checksum, buat flashdisk, coba, lalu instal.',
    steps: [
      {
        id: 'backup',
        title: 'Backup & catat',
        cia: ['A'],
        checklist: true,
        blocks: [
          {
            type: 'p',
            text: 'Salin semua file penting. Ekspor bookmark browser atau login sinkronisasi browser. Catat aplikasi yang kamu pakai dan password Wi-Fi.',
          },
        ],
      },
      {
        id: 'cek-enkripsi',
        title: 'Cek enkripsi Windows',
        cia: ['C', 'A'],
        checklist: true,
        blocks: [
          {
            type: 'p',
            text: 'Kalau BitLocker/Device encryption aktif, simpan recovery key-nya dulu (lihat di akun Microsoft-mu). Tanpa kunci ini, data bisa terkunci saat partisi diubah.',
          },
        ],
      },
      {
        id: 'unduh-iso',
        title: 'Unduh ISO dari situs resmi',
        cia: ['I'],
        checklist: true,
        blocks: [
          {
            type: 'p',
            text: `Unduh file {{term:iso|ISO}} ${distro.name} versi terbaru dari halaman resminya. Jangan mengunduh dari situs pihak ketiga atau tautan di grup chat.`,
          },
          {
            type: 'links',
            items: [
              { label: `Halaman unduhan resmi ${distro.name}`, href: distro.downloadUrl },
              ...(distro.extraUrl ? [{ label: distro.extraUrl.label, href: distro.extraUrl.href }] : []),
            ],
          },
        ],
      },
      {
        id: 'checksum',
        title: 'Cocokkan checksum',
        cia: ['I'],
        checklist: true,
        videoKey: 'verifyChecksum',
        blocks: [
          {
            type: 'p',
            text: 'Buka Command Prompt, jalankan perintah berikut (ganti lokasi file), lalu cocokkan hasilnya dengan nilai SHA256 di situs resmi. Kalau berbeda satu karakter saja, jangan dipakai.',
          },
          {
            type: 'code',
            code: 'certutil -hashfile "C:\\Users\\NAMAMU\\Downloads\\nama-file.iso" SHA256',
            explain: [
              { part: 'certutil', meaning: 'alat bawaan Windows yang bisa menghitung sidik jari file.' },
              { part: '-hashfile', meaning: 'perintah untuk menghitung sidik jari (hash) dari satu file.' },
              {
                part: '"C:\\Users\\NAMAMU\\Downloads\\nama-file.iso"',
                meaning: 'lokasi file ISO-mu; ganti NAMAMU dan nama-file sesuai milikmu. Tanda kutip menjaga spasi di nama folder.',
              },
              { part: 'SHA256', meaning: 'jenis sidik jari yang dipakai situs distro untuk menulis nilai pembanding.' },
            ],
          },
          {
            type: 'note',
            text: '{{term:checksum|Checksum}} yang cocok berarti file tidak rusak dan tidak diubah orang lain di tengah jalan.',
          },
        ],
      },
      {
        id: 'flashdisk',
        title: 'Buat flashdisk bootable',
        videoKey: 'bootableUsb',
        blocks: [
          {
            type: 'p',
            text: 'Pakai balenaEtcher (Flash from file → Select target → Flash) atau Rufus. Pastikan yang dipilih benar-benar flashdisk-mu.',
          },
          {
            type: 'links',
            items: [
              { label: 'balenaEtcher', href: links.balenaEtcher },
              { label: 'Rufus', href: links.rufus },
            ],
          },
        ],
      },
      {
        id: 'boot',
        title: 'Boot dari flashdisk',
        blocks: [
          {
            type: 'p',
            text: 'Cara paling mudah: `Settings › Update & Security › Recovery › Advanced startup › Restart now › Use a device` → pilih flashdisk. Atau tekan tombol menu boot saat laptop menyala:',
          },
          {
            type: 'table',
            caption: 'Tombol menu boot per merek',
            head: ['Merek', 'Tombol'],
            rows: [
              ['Acer', 'F12'],
              ['ASUS', 'Esc'],
              ['Dell', 'F12'],
              ['HP', 'Esc lalu F9'],
              ['Lenovo', 'F12 atau Fn+F12'],
              ['MSI', 'F11'],
              ['Toshiba', 'F12'],
            ],
            note: 'Bisa berbeda per model.',
          },
          {
            type: 'p',
            text: '{{term:distro|Distro}} di sini umumnya bisa boot dengan Secure Boot aktif. Kalau flashdisk tidak mau boot, coba nonaktifkan Secure Boot sementara.',
          },
        ],
      },
      {
        id: 'coba-live',
        title: 'Coba tanpa menginstal',
        checklist: true,
        blocks: [
          {
            type: 'p',
            text: 'Pilih mode "coba" atau live. Periksa Wi-Fi, suara, touchpad, kamera, dan kecerahan layar sebelum memasang.',
          },
        ],
      },
      {
        id: 'instal',
        title: 'Instal',
        videoKey: distro.videoKey,
        blocks: [
          { type: 'p', text: 'Ada dua pilihan. Pilih yang sesuai kebutuhanmu:' },
          {
            type: 'options',
            items: [
              {
                title: 'Hapus disk dan instal',
                text: 'Paling sederhana untuk pemula. **Semua isi disk terhapus**, jadi pastikan langkah 1 sudah selesai.',
              },
              {
                title: 'Instal di samping Windows (dual-boot)',
                text: 'Windows tetap ada. Sebelumnya matikan Fast Startup di Windows (`Control Panel › Power Options › Choose what the power buttons do › Change settings that are currently unavailable` → hapus centang `Turn on fast startup`).',
              },
            ],
          },
          {
            type: 'options',
            items: [
              {
                cia: 'C',
                title: 'Enkripsi disk',
                text: 'Kalau penginstal menawarkan enkripsi disk (biasanya di "Advanced features"), aktifkan dan catat passphrase-nya. Kalau passphrase lupa, data tidak bisa dibuka. Ini pertukaran antara Kerahasiaan dan Ketersediaan.',
              },
            ],
          },
        ],
      },
      {
        id: 'setelah-terpasang',
        title: 'Setelah terpasang',
        blocks: [
          {
            type: 'checklist',
            items: [
              { id: 'update', cia: 'I', text: 'Jalankan pembaruan sistem sampai bersih.' },
              { id: 'firewall', cia: 'C', text: 'Nyalakan firewall (Linux Mint: aplikasi Firewall Configuration).' },
              {
                id: 'snapshot',
                cia: 'A',
                text: 'Atur snapshot/backup (Linux Mint: Timeshift sudah terpasang; distro lain: aplikasi Backups).',
              },
              {
                id: 'software',
                cia: 'I',
                text: 'Pasang aplikasi dari Software Manager/Software Center, bukan dari situs acak.',
              },
            ],
          },
        ],
      },
      {
        id: 'pengganti-aplikasi',
        title: 'Pengganti aplikasi',
        blocks: [
          {
            type: 'table',
            caption: 'Aplikasi Windows dan penggantinya di Linux',
            head: ['Di Windows', 'Di Linux'],
            rows: [
              ['Microsoft Office', 'LibreOffice (bawaan), ONLYOFFICE, atau Microsoft 365 versi web'],
              ['Photoshop', 'GIMP, Krita'],
              ['Illustrator/CorelDRAW', 'Inkscape'],
              ['Browser', 'Firefox (bawaan) atau Chrome untuk Linux'],
              ['WhatsApp', 'WhatsApp Web'],
              ['Zoom', 'Zoom untuk Linux'],
              ['VS Code', 'Tersedia untuk Linux'],
            ],
          },
          {
            type: 'note',
            text: 'Aplikasi Adobe, CorelDRAW, dan banyak game dengan anti-cheat tidak berjalan di Linux.',
          },
        ],
      },
    ],
  };
}
