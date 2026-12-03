export type AutoDetect = {
  isMobile: boolean;
  isWindows: boolean | null;
  windowsVersion: '10' | '11' | 'older' | 'ambiguous' | null; // ambiguous = Windows 10/11 tak terbedakan
  architecture: 'x86' | 'arm' | null;
  bitness: '64' | '32' | null;
  logicalCores: number | null;   // navigator.hardwareConcurrency
  approxRamGB: number | null;    // navigator.deviceMemory (kasar, dibulatkan, dibatasi)
  supportsClientHints: boolean;
};

/** Memetakan platformVersion dari Client Hints ke versi Windows. */
export function windowsFromPlatformVersion(v: string): '10' | '11' | 'older' | null {
  const major = Number.parseInt(v.split('.')[0] ?? '', 10);
  if (!Number.isFinite(major) || major < 0) return null;
  if (major >= 13) return '11';
  if (major >= 1 && major <= 10) return '10';
  if (major === 0) return 'older';
  return null; // 11–12 tidak dipakai oleh Windows
}

// Tipe minimal untuk API yang belum ada di lib.dom semua browser.
type UADataValues = { platformVersion?: string; architecture?: string; bitness?: string };
type NavigatorUAData = {
  platform?: string;
  mobile?: boolean;
  getHighEntropyValues?: (hints: string[]) => Promise<UADataValues>;
};
type NavigatorExtra = Navigator & { userAgentData?: NavigatorUAData; deviceMemory?: number };

export const emptyDetect: AutoDetect = {
  isMobile: false,
  isWindows: null,
  windowsVersion: null,
  architecture: null,
  bitness: null,
  logicalCores: null,
  approxRamGB: null,
  supportsClientHints: false,
};

function safe<T>(fn: () => T, fallback: T): T {
  try {
    return fn();
  } catch {
    return fallback;
  }
}

/**
 * Membaca hal yang bisa dibaca browser tanpa fingerprinting.
 * Tidak memakai WebGL renderer, storage.estimate(), atau teknik serupa.
 */
export async function detect(nav: NavigatorExtra | undefined = typeof navigator === 'undefined' ? undefined : navigator): Promise<AutoDetect> {
  if (!nav) return { ...emptyDetect };
  const result: AutoDetect = { ...emptyDetect };
  const ua = safe(() => nav.userAgent ?? '', '');
  const uaData = safe(() => nav.userAgentData, undefined);

  result.isMobile = safe(
    () => (typeof uaData?.mobile === 'boolean' ? uaData.mobile : /Android|iPhone|iPad|iPod/i.test(ua)),
    false,
  );

  const cores = safe(() => nav.hardwareConcurrency, undefined);
  result.logicalCores = typeof cores === 'number' && cores > 0 ? cores : null;

  const mem = safe(() => nav.deviceMemory, undefined);
  // Hanya hint: nilainya dibulatkan dan dibatasi oleh browser.
  result.approxRamGB = typeof mem === 'number' && mem > 0 ? Math.round(mem) : null;

  if (uaData && typeof uaData.getHighEntropyValues === 'function') {
    result.supportsClientHints = true;
    try {
      const isWin = uaData.platform === 'Windows';
      result.isWindows = uaData.platform ? isWin : null;
      const values = await uaData.getHighEntropyValues(['platformVersion', 'architecture', 'bitness']);
      if (isWin && values.platformVersion) {
        result.windowsVersion = windowsFromPlatformVersion(values.platformVersion);
      }
      if (values.architecture === 'x86') result.architecture = 'x86';
      else if (values.architecture === 'arm') result.architecture = 'arm';
      if (values.bitness === '64') result.bitness = '64';
      else if (values.bitness === '32') result.bitness = '32';
    } catch {
      // Kegagalan = null.
    }
  }

  if (result.isWindows === null || result.windowsVersion === null) {
    if (/Windows NT 10\.0/.test(ua)) {
      result.isWindows = true;
      if (result.windowsVersion === null) result.windowsVersion = 'ambiguous';
    } else if (/Windows NT 6\.[0-3]/.test(ua)) {
      result.isWindows = true;
      if (result.windowsVersion === null) result.windowsVersion = 'older';
    } else if (result.isWindows === null && ua) {
      result.isWindows = /Windows/.test(ua);
    }
  }

  return result;
}

/** Teks baris "Sistem" di kartu deteksi. */
export function systemReadout(d: AutoDetect): string {
  if (d.isWindows === false) return 'Bukan Windows';
  switch (d.windowsVersion) {
    case '10':
      return 'Windows 10';
    case '11':
      return 'Windows 11';
    case 'older':
      return 'Windows 7 atau 8';
    case 'ambiguous':
      return 'Windows (10 atau 11 — browser ini tidak bisa membedakan)';
    default:
      return d.isWindows ? 'Windows (versi tidak terbaca)' : 'tidak terbaca';
  }
}

export function archReadout(d: AutoDetect): string {
  if (d.architecture === 'x86') return d.bitness === '32' ? '32-bit (x86)' : '64-bit (x86)';
  if (d.architecture === 'arm') return 'ARM';
  return 'tidak terbaca';
}

export function ramReadout(d: AutoDetect): string {
  if (d.approxRamGB === null) return 'tidak terbaca';
  // deviceMemory dibatasi 8 oleh sebagian besar browser.
  if (d.approxRamGB >= 8) return '8 GB atau lebih';
  return `sekitar ${d.approxRamGB} GB`;
}
