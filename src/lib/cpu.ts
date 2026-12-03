export type CpuStatus = 'supported' | 'unsupported' | 'uncertain' | 'unrecognized';
export type CpuHint = 'likely-yes' | 'likely-no' | null;
export type CpuInfo = {
  status: CpuStatus;
  hint: CpuHint;
  vendor: 'intel' | 'amd' | 'qualcomm' | 'other' | null;
  family: string | null;      // mis. 'Core i5', 'Ryzen 5', 'Celeron'
  generation: number | null;  // Intel Core gen / seri Ryzen (digit pertama)
  label: string;              // teks Indonesia untuk UI, mis. "Intel Core generasi ke-7"
  note?: string;              // catatan tambahan untuk UI
};

export const NOTE_GEN7 =
  'Ada segelintir model generasi ke-7 untuk perangkat khusus yang didukung. Pastikan dengan PC Health Check.';
export const NOTE_CELERON =
  'Daftar resmi Microsoft untuk Celeron/Pentium disusun per seri dan tidak selalu jelas. Pastikan dengan PC Health Check.';

/** Normalisasi sesuai Bagian 11.2. */
export function normalizeCpu(input: string): string {
  let s = input.toLowerCase();
  s = s.replace(/\(r\)|\(tm\)|®|™/g, ' ');
  s = s.replace(/\bcpu\b/g, ' ').replace(/\bprocessor\b/g, ' ');
  const at = s.indexOf('@');
  if (at >= 0) s = s.slice(0, at);
  s = s.replace(/\s+(?:with|w\/)\s*radeon.*$/, '');
  s = s.replace(/,\s*\d+\s+compute\s+cores.*$/, '');
  return s.replace(/\s+/g, ' ').trim();
}

function make(partial: Partial<CpuInfo> & Pick<CpuInfo, 'status' | 'label'>): CpuInfo {
  return { hint: null, vendor: null, family: null, generation: null, ...partial };
}

/** Generasi Intel Core dari angka model (aturan 4). */
export function intelCoreGeneration(num: string): number {
  if (num.length === 3) return 1;
  if (num.length === 4) return num.startsWith('1') ? Number(num.slice(0, 2)) : Number(num[0]);
  return Number(num.slice(0, 2));
}

export function parseCpu(input: string): CpuInfo {
  const s = normalizeCpu(input ?? '');
  const unrecognized = make({ status: 'unrecognized', label: '' });
  if (s.length === 0) return unrecognized;

  // 1. Intel Core Ultra
  const ultra = s.match(/\bcore\s+ultra\s+([579])\b/);
  if (ultra) {
    return make({
      status: 'supported',
      vendor: 'intel',
      family: `Core Ultra ${ultra[1]}`,
      label: `Intel Core Ultra ${ultra[1]}`,
    });
  }

  // 2. Intel Core 3/5/7 (penamaan baru)
  const coreNew = s.match(/\bcore\s+([357])\s+\d{3}[a-z]*\b/);
  if (coreNew) {
    return make({
      status: 'supported',
      vendor: 'intel',
      family: `Core ${coreNew[1]}`,
      label: `Intel Core ${coreNew[1]} (penamaan baru)`,
    });
  }

  // 3. Intel N-series
  const nSeries =
    s.match(/\b(?:intel\s+)?(?:processor\s+)?(n(?:50|95|97|100|150|200|250|300|355))\b/) ??
    s.match(/\b(i3[-\s]?n30[05])\b/);
  if (nSeries) {
    return make({
      status: 'supported',
      vendor: 'intel',
      family: 'N-series',
      label: `Intel ${nSeries[1].toUpperCase().replace(/\s/g, '-')}`,
    });
  }

  // 4. Intel Core i3/i5/i7/i9
  const coreI = s.match(/\bi([3579])\s*(?:cpu\s*)?(?:[a-z]\s+)?[-\s]?(\d{3,5})/);
  if (coreI) {
    const gen = intelCoreGeneration(coreI[2]);
    const supported = gen >= 8;
    return make({
      status: supported ? 'supported' : 'unsupported',
      vendor: 'intel',
      family: `Core i${coreI[1]}`,
      generation: gen,
      label: `Intel Core generasi ke-${gen}`,
      note: gen === 7 ? NOTE_GEN7 : undefined,
    });
  }

  // 5. Intel Core m (m3-7Y30 untuk gen 5–7, m3-8100Y untuk gen 8)
  const coreM = s.match(/\bcore\s+m[357]?\s*-?\s*(?:(\d)y\d{2}|(\d)\d{3}y)\b/);
  if (coreM) {
    const gen = Number(coreM[1] ?? coreM[2]);
    return make({
      status: gen >= 8 ? 'supported' : 'unsupported',
      vendor: 'intel',
      family: 'Core m',
      generation: gen,
      label: `Intel Core m generasi ke-${gen}`,
      note: gen === 7 ? NOTE_GEN7 : undefined,
    });
  }

  // 6. Intel Atom
  if (/\batom\b/.test(s)) {
    if (/\bx6\d{3}/.test(s)) {
      return make({ status: 'uncertain', vendor: 'intel', family: 'Atom', label: 'Intel Atom x6000' });
    }
    return make({ status: 'unsupported', vendor: 'intel', family: 'Atom', label: 'Intel Atom' });
  }

  // 7. Intel Celeron / Pentium
  const celPen = s.match(/\b(celeron|pentium)\b/);
  if (celPen) {
    const family = celPen[1] === 'celeron' ? 'Celeron' : 'Pentium';
    const isSilver = /\bpentium\s+silver\b/.test(s);
    let hint: CpuHint = null;
    if (/\bn[23]\d{3}\b/.test(s)) hint = 'likely-no';
    else if (family === 'Celeron' && /\bn[456]\d{3}\b/.test(s)) hint = 'likely-yes';
    else if (isSilver && /\bn6\d{3}\b/.test(s)) hint = 'likely-yes';

    const model = s.match(/\b(?:celeron|pentium)(?:\s+(?:silver|gold))?\s+([a-z]?\d{3,4}[a-z]{0,2})\b/);
    const tier = isSilver ? ' Silver' : /\bpentium\s+gold\b/.test(s) ? ' Gold' : '';
    const label = `Intel ${family}${tier}${model ? ` ${model[1].toUpperCase()}` : ''}`;
    return make({ status: 'uncertain', hint, vendor: 'intel', family, label, note: NOTE_CELERON });
  }

  // 8. AMD Ryzen AI
  if (/\bryzen\s+ai\b/.test(s)) {
    return make({ status: 'supported', vendor: 'amd', family: 'Ryzen AI', label: 'AMD Ryzen AI' });
  }

  // 9. AMD Ryzen
  const ryzen = s.match(
    /\bryzen\s+(?:pro\s+)?([3579]|threadripper)(?:\s+pro)?\s+(\d)(\d{3})([a-z]{0,3})\b/,
  );
  if (ryzen) {
    const tier = ryzen[1];
    const series = Number(ryzen[2]);
    const suffix = ryzen[4];
    if (tier === 'threadripper') {
      return make({
        status: 'uncertain',
        vendor: 'amd',
        family: 'Ryzen Threadripper',
        generation: series,
        label: 'AMD Ryzen Threadripper',
      });
    }
    const family = `Ryzen ${tier}`;
    const label = `AMD Ryzen seri ${series}000`;
    let status: CpuStatus;
    if (series === 1) {
      status = /\b1600\s*\(?af\)?/.test(s) ? 'uncertain' : 'unsupported';
    } else if (series === 2) {
      // APU Raven Ridge (Zen 1): 2200U/2500U/2700U/2200G/2400G/2200GE…
      status = ['u', 'h', 'g', 'ge'].includes(suffix) ? 'unsupported' : 'supported';
    } else {
      status = 'supported';
    }
    return make({ status, vendor: 'amd', family, generation: series, label });
  }

  // 10. AMD Athlon
  if (/\bathlon\b/.test(s)) {
    return make({
      status: 'uncertain',
      hint: /\b2[024]0ge\b/.test(s) ? 'likely-no' : null,
      vendor: 'amd',
      family: 'Athlon',
      label: 'AMD Athlon',
    });
  }

  // 11. AMD lama
  if (/\b(a4|a6|a8|a9|a10|a12)-\d{4}/.test(s) || /\be[12]-\d{4}/.test(s) || /\b(fx|phenom|sempron|turion)\b/.test(s)) {
    return make({
      status: 'unsupported',
      vendor: 'amd',
      family: 'AMD lama',
      label: 'Prosesor AMD generasi lama',
    });
  }

  // 12. Qualcomm
  if (/snapdragon/.test(s)) {
    const base = { vendor: 'qualcomm' as const, family: 'Snapdragon', label: 'Qualcomm Snapdragon' };
    if (/\b835\b/.test(s)) return make({ status: 'unsupported', ...base });
    if (/\b(?:850|7c|8c|8cx|x\s+elite|x\s+plus|x1)/.test(s)) return make({ status: 'supported', ...base });
    return make({ status: 'uncertain', ...base });
  }

  // 13. Tidak cocok dengan pola mana pun
  return unrecognized;
}

/** Teks "Terbaca: …" di bawah input prosesor. */
export function cpuReadout(info: CpuInfo): string {
  if (info.status === 'unrecognized') return 'Belum kami kenali. Periksa ejaannya, atau lanjut saja.';
  if (info.status === 'uncertain') return `Terbaca: ${info.label} — perlu dipastikan`;
  return `Terbaca: ${info.label}`;
}
