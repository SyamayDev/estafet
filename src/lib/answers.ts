// Model jawaban wizard. Dipakai bersama oleh wizard, mesin keputusan, dan tautan berbagi.

export type WindowsVersion = '10' | '11' | 'older' | 'unknown';
export type StorageType = 'ssd' | 'hdd' | 'emmc' | 'unknown';
export type TpmAnswer = '2.0' | '1.2' | 'not-found' | 'unknown';
export type BiosMode = 'uefi' | 'legacy' | 'unknown';
export type SecureBoot = 'on' | 'off' | 'unsupported' | 'unknown';
export type SystemType = 'x64-64' | 'x64-32' | 'x86-32' | 'arm' | 'unknown';
export type UseId = 'office' | 'design' | 'windows-only' | 'gaming' | 'coding';
export type Skill = 'pemula' | 'lumayan' | 'mahir';
export type HealthCheck = 'pass' | 'fail';

/** Nilai RAM/kapasitas dalam GB; 'unknown' = "Tidak tahu"; null = belum dijawab. */
export type GbAnswer = number | 'unknown' | null;

export type Answers = {
  forThisDevice: 'yes' | 'no' | null;
  windowsVersion: WindowsVersion | null;
  cpuText: string;
  cpuUnknown: boolean;
  ramGB: GbAnswer;
  storageGB: GbAnswer;
  storageType: StorageType | null;
  tpm: TpmAnswer | null;
  biosMode: BiosMode | null;
  secureBoot: SecureBoot | null;
  systemType: SystemType | null;
  /** true kalau tipe sistem dipilihkan dari deteksi otomatis. */
  systemTypeAuto: boolean;
  uses: UseId[];
  skill: Skill | null;
  windowsLook: 'ya' | 'tidak' | null;
  /** Hasil PC Health Check yang dilaporkan pengguna di halaman hasil (Bagian 12.3). */
  healthCheck: HealthCheck | null;
};

export const emptyAnswers = (): Answers => ({
  forThisDevice: null,
  windowsVersion: null,
  cpuText: '',
  cpuUnknown: false,
  ramGB: null,
  storageGB: null,
  storageType: null,
  tpm: null,
  biosMode: null,
  secureBoot: null,
  systemType: null,
  systemTypeAuto: false,
  uses: [],
  skill: null,
  windowsLook: null,
  healthCheck: null,
});

export const RAM_OPTIONS = [2, 3, 4, 6, 8, 12, 16, 32] as const;
export const STORAGE_OPTIONS = [32, 64, 128, 256, 500, 1000] as const;

export function ramLabel(gb: GbAnswer): string {
  if (gb === null || gb === 'unknown') return 'Tidak tahu';
  return gb >= 32 ? '32 GB atau lebih' : `${gb} GB`;
}

export function storageLabel(gb: GbAnswer): string {
  if (gb === null || gb === 'unknown') return 'Tidak tahu';
  return gb >= 1000 ? '1 TB atau lebih' : `${gb} GB`;
}

export const storageTypeLabel: Record<StorageType, string> = {
  ssd: 'SSD',
  hdd: 'HDD',
  emmc: 'eMMC',
  unknown: 'Tidak tahu',
};

export const systemTypeLabel: Record<SystemType, string> = {
  'x64-64': '64-bit operating system, x64-based processor',
  'x64-32': '32-bit operating system, x64-based processor',
  'x86-32': '32-bit operating system, x86-based processor',
  arm: 'ARM-based processor',
  unknown: 'Tidak tahu',
};

export const tpmLabel: Record<TpmAnswer, string> = {
  '2.0': '2.0',
  '1.2': '1.2',
  'not-found': '"Compatible TPM cannot be found"',
  unknown: 'Tidak tahu',
};

export const biosLabel: Record<BiosMode, string> = { uefi: 'UEFI', legacy: 'Legacy', unknown: 'Tidak tahu' };
export const secureBootLabel: Record<SecureBoot, string> = {
  on: 'On',
  off: 'Off',
  unsupported: 'Unsupported',
  unknown: 'Tidak tahu',
};

export const windowsVersionLabel: Record<WindowsVersion, string> = {
  '10': 'Windows 10',
  '11': 'Windows 11',
  older: 'Windows 7 atau 8',
  unknown: 'Tidak tahu',
};

export const useLabel: Record<UseId, string> = {
  office: 'Kuliah atau kerja kantor (dokumen, browser, video call)',
  design: 'Desain/editing dengan Adobe atau CorelDRAW',
  'windows-only': 'Aplikasi yang hanya ada di Windows (mis. software akuntansi atau aplikasi ujian tertentu)',
  gaming: 'Main game',
  coding: 'Belajar pemrograman',
};

export const skillLabel: Record<Skill, string> = { pemula: 'Pemula', lumayan: 'Lumayan', mahir: 'Mahir' };
