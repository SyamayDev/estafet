export type TermId = 'tpm' | 'secure-boot' | 'uefi' | 'esu' | 'distro' | 'iso' | 'checksum' | 'enkripsi';

// Definisi awam untuk istilah teknis (Bagian 5.7).
export const terms: Record<TermId, string> = {
  tpm: 'Chip keamanan di laptop yang menyimpan kunci enkripsi.',
  'secure-boot':
    'Pengaman yang memastikan hanya sistem tepercaya yang dijalankan saat laptop menyala.',
  uefi: 'Versi modern dari BIOS, yaitu program pertama yang berjalan saat laptop dinyalakan.',
  esu: 'Extended Security Updates, perpanjangan update keamanan Windows 10.',
  distro: '"Rasa" atau versi Linux, misalnya Linux Mint atau Ubuntu.',
  iso: 'File berisi installer sistem operasi.',
  checksum: '"Sidik jari" file untuk memastikan file tidak rusak atau dipalsukan.',
  enkripsi: 'Mengacak data supaya hanya bisa dibuka dengan kunci atau kata sandi.',
};
