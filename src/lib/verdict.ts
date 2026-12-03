import type { Answers, WindowsVersion } from './answers';
import { parseCpu, type CpuHint, type CpuInfo } from './cpu';

export type CritStatus = 'pass' | 'warn' | 'fixable' | 'fail' | 'unknown';
export type CriterionId = 'cpu' | 'ram' | 'storage' | 'tpm' | 'firmware' | 'systemType';
export type FixId =
  | 'enable-tpm'
  | 'update-tpm-firmware'
  | 'enable-secure-boot'
  | 'convert-uefi'
  | 'clean-install-64'
  | 'add-ram'
  | 'bigger-storage';

export type Criterion = {
  id: CriterionId;
  status: CritStatus;
  title: string;
  detail: string;
  fixId?: FixId;
  /** Saran yang tidak mengubah status (mis. nyalakan Secure Boot). */
  tipId?: FixId;
  /** Syarat resmi untuk kolom "Syarat". */
  requirement: string;
  hint?: CpuHint;
  note?: string;
};

export type Verdict = 'already-11' | 'ready' | 'almost' | 'check' | 'switch';

export type VerdictResult = {
  verdict: Verdict;
  criteria: Criterion[];
  /** Perbaikan yang dibutuhkan (dari kriteria fixable). */
  fixes: FixId[];
  /** Saran tambahan yang tidak memengaruhi putusan. */
  tips: FixId[];
  notes: string[];
  cpu: CpuInfo | null;
  /** n untuk kalimat header: jumlah fixable (almost) atau unknown (check). */
  count: number;
  windowsVersion: WindowsVersion;
};

export const NOTE_OLDER_WINDOWS =
  'Upgrade lewat Windows Update butuh Windows 10 versi 2004 atau lebih baru. Dari Windows 7/8, yang bisa dilakukan adalah instalasi bersih.';

// `to` hanya diisi kalau ada panduan Estafet yang relevan.
export const fixInfo: Record<FixId, { title: string; to?: string }> = {
  'enable-tpm': {
    title: 'Aktifkan TPM (Intel PTT / AMD fTPM) di pengaturan UEFI',
    to: '/panduan/siapkan-firmware#aktifkan-tpm',
  },
  'update-tpm-firmware': {
    title: 'Perbarui TPM 1.2 ke 2.0 lewat update firmware dari pabrikan',
    to: '/panduan/siapkan-firmware#tpm-12',
  },
  'enable-secure-boot': { title: 'Nyalakan Secure Boot', to: '/panduan/siapkan-firmware#secure-boot' },
  'convert-uefi': { title: 'Ubah mode Legacy ke UEFI (MBR2GPT)', to: '/panduan/siapkan-firmware#legacy-ke-uefi' },
  'clean-install-64': { title: 'Backup data, lalu instalasi bersih Windows 11 64-bit' },
  'add-ram': { title: 'Tambah RAM sampai minimal 4 GB (kalau RAM tidak tersolder)' },
  'bigger-storage': { title: 'Ganti penyimpanan dengan yang minimal 64 GB' },
};

export const FIRMWARE_FIXES: FixId[] = ['enable-tpm', 'update-tpm-firmware', 'enable-secure-boot', 'convert-uefi'];

function cpuCriterion(a: Answers): { criterion: Criterion; info: CpuInfo | null } {
  const requirement = 'Ada di daftar CPU yang didukung (64-bit, 2 core atau lebih, 1 GHz atau lebih)';
  const base = { id: 'cpu' as const, title: 'Prosesor', requirement };

  if (a.healthCheck === 'pass') {
    return {
      criterion: {
        ...base,
        status: 'pass',
        detail: 'Kamu melaporkan PC Health Check menyatakan laptop ini bisa naik ke Windows 11.',
      },
      info: a.cpuUnknown || !a.cpuText.trim() ? null : parseCpu(a.cpuText),
    };
  }
  if (a.healthCheck === 'fail') {
    return {
      criterion: {
        ...base,
        status: 'fail',
        detail: 'Kamu melaporkan PC Health Check menyatakan laptop ini tidak bisa naik ke Windows 11.',
      },
      info: a.cpuUnknown || !a.cpuText.trim() ? null : parseCpu(a.cpuText),
    };
  }

  if (a.cpuUnknown || a.cpuText.trim().length === 0) {
    return {
      criterion: {
        ...base,
        status: 'unknown',
        detail: 'Jenis prosesor belum diketahui. PC Health Check bisa memastikannya.',
      },
      info: null,
    };
  }

  const info = parseCpu(a.cpuText);
  switch (info.status) {
    case 'supported':
      return {
        criterion: { ...base, status: 'pass', detail: `${info.label} ada di daftar yang didukung Windows 11.` },
        info,
      };
    case 'unsupported':
      return {
        criterion: {
          ...base,
          status: 'fail',
          detail: `${info.label} tidak ada di daftar resmi Windows 11. Bagian ini tidak bisa diubah lewat pengaturan.`,
          note: info.note,
        },
        info,
      };
    case 'uncertain': {
      const hintText =
        info.hint === 'likely-yes'
          ? ' Kemungkinan didukung, tapi belum pasti.'
          : info.hint === 'likely-no'
            ? ' Kemungkinan tidak didukung, tapi belum pasti.'
            : '';
      return {
        criterion: {
          ...base,
          status: 'unknown',
          detail: `${info.label} perlu dipastikan dengan PC Health Check.${hintText}`,
          hint: info.hint,
          note: info.note,
        },
        info,
      };
    }
    case 'unrecognized':
      return {
        criterion: {
          ...base,
          status: 'unknown',
          detail: 'Kami belum mengenali prosesor ini. Pastikan dengan PC Health Check.',
          hint: info.hint,
        },
        info,
      };
  }
}

function ramCriterion(a: Answers): Criterion {
  const base = { id: 'ram' as const, title: 'RAM', requirement: '4 GB atau lebih' };
  const ram = a.ramGB;
  if (ram === null || ram === 'unknown') {
    return { ...base, status: 'unknown', detail: 'Kapasitas RAM belum diketahui.' };
  }
  if (ram === 4) return { ...base, status: 'warn', detail: 'Bisa, tapi akan terasa berat. 8 GB lebih nyaman.' };
  if (ram > 4) return { ...base, status: 'pass', detail: 'Cukup untuk Windows 11.' };
  return {
    ...base,
    status: 'fixable',
    fixId: 'add-ram',
    detail: 'Kadang RAM bisa ditambah, kecuali RAM-nya menyatu/tersolder di papan.',
  };
}

function storageCriterion(a: Answers): Criterion {
  const base = { id: 'storage' as const, title: 'Penyimpanan', requirement: '64 GB atau lebih' };
  const gb = a.storageGB;
  if (gb === null || gb === 'unknown') {
    return { ...base, status: 'unknown', detail: 'Kapasitas penyimpanan belum diketahui.' };
  }
  if (gb >= 64) return { ...base, status: 'pass', detail: 'Ruang penyimpanan memenuhi syarat.' };
  if (a.storageType === 'emmc') {
    return {
      ...base,
      status: 'fail',
      detail: 'Penyimpanan eMMC menyatu dengan papan dan umumnya tidak bisa diganti.',
    };
  }
  return {
    ...base,
    status: 'fixable',
    fixId: 'bigger-storage',
    detail: 'Penyimpanan di bawah 64 GB. SSD atau HDD biasanya bisa diganti dengan yang lebih besar.',
  };
}

function tpmCriterion(a: Answers, cpuFails: boolean): Criterion {
  const base = { id: 'tpm' as const, title: 'TPM', requirement: 'TPM 2.0' };
  switch (a.tpm) {
    case '2.0':
      return { ...base, status: 'pass', detail: 'TPM 2.0 terdeteksi.' };
    case 'not-found':
      return cpuFails
        ? {
            ...base,
            status: 'fail',
            detail: 'TPM tidak terdeteksi, dan prosesornya tidak didukung, jadi mengaktifkan TPM tidak mengubah hasil.',
          }
        : {
            ...base,
            status: 'fixable',
            fixId: 'enable-tpm',
            detail:
              'Banyak laptop sejak 2018 punya TPM di dalam prosesor (Intel PTT / AMD fTPM) yang hanya perlu diaktifkan.',
          };
    case '1.2':
      return cpuFails
        ? {
            ...base,
            status: 'fail',
            detail: 'TPM masih versi 1.2, dan prosesornya tidak didukung, jadi pembaruan TPM tidak mengubah hasil.',
          }
        : {
            ...base,
            status: 'fixable',
            fixId: 'update-tpm-firmware',
            detail: 'Beberapa laptop bisnis bisa memperbarui TPM 1.2 ke 2.0 lewat update firmware dari situs pabrikan.',
          };
    default:
      return { ...base, status: 'unknown', detail: 'Versi TPM belum diketahui.' };
  }
}

function firmwareCriterion(a: Answers, cpuFails: boolean): Criterion {
  const base = {
    id: 'firmware' as const,
    title: 'Firmware & Secure Boot',
    requirement: 'UEFI, Secure Boot capable',
  };
  const mode = a.biosMode;
  if (mode === null || mode === 'unknown') {
    return { ...base, status: 'unknown', detail: 'Mode firmware (BIOS Mode) belum diketahui.' };
  }
  if (mode === 'legacy') {
    // Dalam mode Legacy, Secure Boot memang tidak bisa aktif; status Secure Boot tidak menentukan.
    return cpuFails
      ? {
          ...base,
          status: 'fail',
          detail: 'Laptop berjalan dalam mode Legacy, dan prosesornya tidak didukung.',
        }
      : {
          ...base,
          status: 'fixable',
          fixId: 'convert-uefi',
          detail: 'Laptop berjalan dalam mode Legacy. Bisa diubah ke UEFI, tapi disk harus dikonversi dulu dari MBR ke GPT.',
        };
  }
  switch (a.secureBoot) {
    case 'on':
      return { ...base, status: 'pass', detail: 'Mode UEFI dan Secure Boot aktif.' };
    case 'off':
      return {
        ...base,
        status: 'pass',
        tipId: 'enable-secure-boot',
        detail: 'Mode UEFI dan Secure Boot didukung, jadi sudah memenuhi syarat. Sebaiknya Secure Boot dinyalakan.',
      };
    case 'unsupported':
      return { ...base, status: 'fail', detail: 'Mode UEFI aktif, tetapi firmware tidak mendukung Secure Boot.' };
    default:
      return { ...base, status: 'unknown', detail: 'Status Secure Boot belum diketahui.' };
  }
}

function systemTypeCriterion(a: Answers): Criterion {
  const base = { id: 'systemType' as const, title: 'Tipe sistem', requirement: 'Prosesor 64-bit' };
  switch (a.systemType) {
    case 'x64-64':
      return { ...base, status: 'pass', detail: 'Windows dan prosesornya sudah 64-bit.' };
    case 'x64-32':
      return {
        ...base,
        status: 'fixable',
        fixId: 'clean-install-64',
        detail: 'Prosesormu 64-bit, tapi Windows-nya 32-bit. Naik ke Windows 11 butuh instalasi bersih; data harus di-backup.',
      };
    case 'x86-32':
      return { ...base, status: 'fail', detail: 'Prosesor 32-bit tidak bisa menjalankan Windows 11.' };
    case 'arm':
      return { ...base, status: 'pass', detail: 'Windows 11 tersedia untuk prosesor ARM.' };
    default:
      return { ...base, status: 'unknown', detail: 'Tipe sistem belum diketahui.' };
  }
}

/** Mesin keputusan deterministik (Bagian 11.3–11.4). */
export function evaluate(a: Answers): VerdictResult {
  const { criterion: cpu, info } = cpuCriterion(a);
  // "cpu bukan fail": CPU yang unknown tetap dianggap bisa diperbaiki.
  const cpuFails = cpu.status === 'fail';

  const criteria: Criterion[] = [
    cpu,
    ramCriterion(a),
    storageCriterion(a),
    tpmCriterion(a, cpuFails),
    firmwareCriterion(a, cpuFails),
    systemTypeCriterion(a),
  ];

  const has = (s: CritStatus) => criteria.some((c) => c.status === s);
  const windowsVersion: WindowsVersion = a.windowsVersion ?? 'unknown';

  let verdict: Verdict;
  if (windowsVersion === '11') verdict = 'already-11';
  else if (has('fail')) verdict = 'switch';
  else if (has('unknown')) verdict = 'check';
  else if (has('fixable')) verdict = 'almost';
  else verdict = 'ready';

  const fixes = criteria.filter((c) => c.status === 'fixable' && c.fixId).map((c) => c.fixId as FixId);
  const tips = criteria.filter((c) => c.tipId).map((c) => c.tipId as FixId);

  const notes: string[] = [];
  if (windowsVersion === 'older' && (verdict === 'ready' || verdict === 'almost')) notes.push(NOTE_OLDER_WINDOWS);

  const count =
    verdict === 'almost'
      ? criteria.filter((c) => c.status === 'fixable').length
      : verdict === 'check'
        ? criteria.filter((c) => c.status === 'unknown').length
        : 0;

  return { verdict, criteria, fixes, tips, notes, cpu: info, count, windowsVersion };
}

export const verdictCopy: Record<Verdict, { stamp: string; sentence: (n: number) => string }> = {
  ready: { stamp: 'SIAP NAIK', sentence: () => 'Laptopmu memenuhi syarat Windows 11.' },
  almost: { stamp: 'HAMPIR SIAP', sentence: (n) => `Ada ${n} pengaturan yang perlu diubah dulu.` },
  check: { stamp: 'PERLU DIPASTIKAN', sentence: (n) => `Ada ${n} hal yang belum bisa kami pastikan.` },
  switch: {
    stamp: 'PINDAH JALUR',
    sentence: () => 'Laptopmu tidak bisa naik ke Windows 11, tapi belum waktunya dibuang.',
  },
  'already-11': { stamp: 'SUDAH WINDOWS 11', sentence: () => 'Tinggal pastikan keamanannya.' },
};
