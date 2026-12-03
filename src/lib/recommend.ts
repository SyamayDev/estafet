import { distros, type Distro, type DistroId } from '../data/distros';
import type { Answers, GbAnswer, StorageType, SystemType } from './answers';
import type { FixId, Verdict, VerdictResult } from './verdict';
import { FIRMWARE_FIXES } from './verdict';

export const SSD_ADVICE =
  'Mengganti HDD dengan SSD adalah upgrade dengan dampak paling terasa untuk laptop lama.';

export type DistroInput = {
  ramGB: GbAnswer;
  storageGB: GbAnswer;
  storageType: StorageType | null;
  systemType: SystemType | null;
  prefersWindowsLook: boolean;
};

export type DistroRecommendation = {
  distros: Distro[];
  reason?: string;
  advice: string[];
};

/** Rekomendasi distro (Bagian 11.5). */
export function recommendDistros(input: DistroInput): DistroRecommendation {
  const advice: string[] = [];
  if (input.storageType === 'hdd') advice.push(SSD_ADVICE);

  if (input.systemType === 'x86-32') {
    return { distros: [], reason: 'Distro populer kini hanya tersedia untuk prosesor 64-bit x86.', advice };
  }
  if (input.systemType === 'arm') {
    return { distros: [], reason: 'Distro di sini dibuat untuk prosesor Intel/AMD, bukan ARM.', advice };
  }

  const ram = input.ramGB;
  let ids: DistroId[];
  let reason: string | undefined;

  if (ram === null || ram === 'unknown') {
    ids = ['mint-xfce', 'mint-cinnamon', 'zorin-core'];
    reason = 'Pilihan aman saat RAM belum diketahui.';
  } else if (ram >= 6) {
    ids = ['mint-cinnamon', 'zorin-core', 'ubuntu'];
  } else if (ram >= 4) {
    ids =
      input.storageType === 'hdd'
        ? ['mint-xfce', 'zorin-lite', 'mint-cinnamon']
        : ['mint-cinnamon', 'zorin-core', 'mint-xfce'];
  } else if (ram >= 2) {
    ids = ['mint-xfce', 'zorin-lite'];
  } else {
    return { distros: [], reason: 'RAM di bawah syarat minimum distro umum (2 GB).', advice };
  }

  // Saring syarat disk (dan RAM Ubuntu).
  const disk = input.storageGB;
  const knownDisk = typeof disk === 'number' ? disk : null;
  const knownRam = typeof ram === 'number' ? ram : null;
  ids = ids.filter((id) => {
    const d = distros[id];
    if (d.family === 'mint' && knownDisk !== null && knownDisk < 20) return false;
    if (d.family === 'zorin' && knownDisk !== null && knownDisk < 15) return false;
    if (d.family === 'ubuntu' && ((knownDisk !== null && knownDisk < 25) || knownRam === null || knownRam < 6)) {
      return false;
    }
    return true;
  });

  if (input.prefersWindowsLook) {
    const zi = ids.findIndex((id) => distros[id].family === 'zorin');
    if (zi > 0) {
      const [z] = ids.splice(zi, 1);
      ids.unshift(z);
    }
  }

  if (ids.length === 0) {
    return {
      distros: [],
      reason: 'Ruang penyimpanan di bawah syarat minimum distro umum (15 GB).',
      advice,
    };
  }

  return { distros: ids.map((id) => distros[id]), reason, advice };
}

export function distroInputFrom(a: Answers): DistroInput {
  return {
    ramGB: a.ramGB,
    storageGB: a.storageGB,
    storageType: a.storageType,
    systemType: a.systemType,
    prefersWindowsLook: a.windowsLook === 'ya',
  };
}

// ── Urutan jalur di halaman hasil (Bagian 11.6) ─────────────────

export type PathId = 'windows-11' | 'fix-firmware' | 'linux' | 'esu' | 'oper' | 'secure-11';

export type PathItem = {
  id: PathId;
  /** Label kecil, mis. "tergantung hasil". */
  label?: string;
  /** Catatan tambahan, mis. dual-boot. */
  note?: string;
};

export const NEED_HELP_LABEL = 'Sebaiknya minta bantuan orang yang berpengalaman.';
export const OPTIONAL_LINUX_LABEL = 'Kalau ingin mencoba sistem terbuka';
export const DEPENDS_LABEL = 'tergantung hasil';
export const DUAL_BOOT_NOTE =
  'Kalau masih butuh aplikasi khusus Windows, Linux bisa dipasang di samping Windows (dual-boot) selama masa ESU.';

export function recommendPaths(
  result: Pick<VerdictResult, 'verdict' | 'fixes' | 'windowsVersion'>,
  answers: Pick<Answers, 'uses' | 'skill'>,
  distroCount: number,
): PathItem[] {
  const v: Verdict = result.verdict;
  let paths: PathItem[];

  switch (v) {
    case 'already-11':
      paths = [{ id: 'secure-11' }];
      break;
    case 'ready':
      paths = [{ id: 'windows-11' }, { id: 'linux', label: OPTIONAL_LINUX_LABEL }];
      break;
    case 'almost': {
      const hasFirmwareFix = result.fixes.some((f: FixId) => FIRMWARE_FIXES.includes(f));
      const needsHelp = answers.skill === 'pemula' && result.fixes.includes('convert-uefi');
      paths = [
        ...(hasFirmwareFix
          ? [{ id: 'fix-firmware' as const, label: needsHelp ? NEED_HELP_LABEL : undefined }]
          : []),
        { id: 'windows-11' },
        { id: 'linux' },
      ];
      break;
    }
    case 'check':
      paths = [
        { id: 'windows-11', label: DEPENDS_LABEL },
        { id: 'linux', label: DEPENDS_LABEL },
        { id: 'esu', label: DEPENDS_LABEL },
      ];
      break;
    case 'switch': {
      const needsWindows = answers.uses.includes('windows-only') || answers.uses.includes('design');
      if (distroCount === 0) paths = [{ id: 'oper' }, { id: 'esu' }];
      else if (needsWindows) paths = [{ id: 'esu' }, { id: 'linux', note: DUAL_BOOT_NOTE }, { id: 'oper' }];
      else paths = [{ id: 'linux' }, { id: 'esu' }, { id: 'oper' }];
      break;
    }
  }

  // ESU butuh Windows 10 22H2; tidak ditampilkan untuk Windows 7/8.
  if (result.windowsVersion === 'older') paths = paths.filter((p) => p.id !== 'esu');
  return paths;
}
