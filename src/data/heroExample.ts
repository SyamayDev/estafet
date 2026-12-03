import { emptyAnswers, type Answers } from '../lib/answers';

// Contoh di InventoryTag hero. Harus cocok dengan hasil mesin aturan (lihat recommend.test.ts).
export const heroExampleAnswers: Answers = {
  ...emptyAnswers(),
  forThisDevice: 'yes',
  windowsVersion: '10',
  cpuText: 'Intel(R) Core(TM) i5-7200U CPU @ 2.50GHz',
  ramGB: 4,
  storageGB: 500,
  storageType: 'hdd',
  tpm: '2.0',
  biosMode: 'uefi',
  secureBoot: 'on',
  systemType: 'x64-64',
  uses: ['office'],
  skill: 'pemula',
  windowsLook: 'tidak',
};

export const heroExampleTag = {
  title: 'CONTOH HASIL',
  summary: 'Laptop 2017 · Core i5-7200U · RAM 4 GB · HDD',
  windows11: 'TIDAK BISA',
  suggestion: 'Linux Mint (Xfce)',
  status: 'TIDAK JADI LIMBAH',
} as const;
