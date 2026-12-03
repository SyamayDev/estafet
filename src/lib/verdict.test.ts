import { describe, expect, it } from 'vitest';
import { emptyAnswers, type Answers } from './answers';
import { evaluate, NOTE_OLDER_WINDOWS } from './verdict';

const I5_8250U = 'Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz';
const I5_7200U = 'Intel(R) Core(TM) i5-7200U CPU @ 2.50GHz';
const N4020 = 'Intel(R) Celeron(R) N4020 CPU @ 1.10GHz';

/** Laptop yang lulus semua kriteria; skenario mengubah satu-dua hal saja. */
function passing(overrides: Partial<Answers> = {}): Answers {
  return {
    ...emptyAnswers(),
    forThisDevice: 'yes',
    windowsVersion: '10',
    cpuText: I5_8250U,
    ramGB: 8,
    storageGB: 256,
    storageType: 'ssd',
    tpm: '2.0',
    biosMode: 'uefi',
    secureBoot: 'on',
    systemType: 'x64-64',
    ...overrides,
  };
}

const statusOf = (a: Answers, id: string) => evaluate(a).criteria.find((c) => c.id === id)?.status;

describe('evaluate — tabel 17.2', () => {
  it('i5-8250U, RAM 8, 256 SSD, TPM 2.0, UEFI+On, 64-bit, Win10 → ready', () => {
    expect(evaluate(passing()).verdict).toBe('ready');
  });

  it('RAM 4 → ready + ram warn', () => {
    const a = passing({ ramGB: 4 });
    expect(evaluate(a).verdict).toBe('ready');
    expect(statusOf(a, 'ram')).toBe('warn');
  });

  it('TPM not-found → almost, fix enable-tpm', () => {
    const r = evaluate(passing({ tpm: 'not-found' }));
    expect(r.verdict).toBe('almost');
    expect(r.fixes).toEqual(['enable-tpm']);
    expect(r.count).toBe(1);
  });

  it('BIOS Legacy → almost, fix convert-uefi', () => {
    const r = evaluate(passing({ biosMode: 'legacy', secureBoot: 'unsupported' }));
    expect(r.verdict).toBe('almost');
    expect(r.fixes).toEqual(['convert-uefi']);
  });

  it('32-bit OS, x64 → almost, fix clean-install-64', () => {
    const r = evaluate(passing({ systemType: 'x64-32' }));
    expect(r.verdict).toBe('almost');
    expect(r.fixes).toEqual(['clean-install-64']);
  });

  it('RAM 2 → almost, fix add-ram', () => {
    const r = evaluate(passing({ ramGB: 2 }));
    expect(r.verdict).toBe('almost');
    expect(r.fixes).toEqual(['add-ram']);
  });

  it('i5-7200U, RAM 4, HDD 500, TPM 2.0, UEFI+On, 64-bit → switch', () => {
    const r = evaluate(passing({ cpuText: I5_7200U, ramGB: 4, storageGB: 500, storageType: 'hdd' }));
    expect(r.verdict).toBe('switch');
  });

  it('Celeron N4020, RAM 4, 64 eMMC → check (cpu unknown, hint likely-yes)', () => {
    const r = evaluate(passing({ cpuText: N4020, ramGB: 4, storageGB: 64, storageType: 'emmc' }));
    expect(r.verdict).toBe('check');
    const cpu = r.criteria.find((c) => c.id === 'cpu');
    expect(cpu?.status).toBe('unknown');
    expect(cpu?.hint).toBe('likely-yes');
  });

  it('Celeron N4020, 32 eMMC → switch (fail mengalahkan unknown)', () => {
    const r = evaluate(passing({ cpuText: N4020, storageGB: 32, storageType: 'emmc' }));
    expect(r.verdict).toBe('switch');
  });

  it('Celeron N4020, TPM not-found → check, bukan switch', () => {
    const a = passing({ cpuText: N4020, tpm: 'not-found' });
    const r = evaluate(a);
    expect(r.verdict).toBe('check');
    expect(statusOf(a, 'tpm')).toBe('fixable');
    expect(statusOf(a, 'cpu')).toBe('unknown');
  });

  it('apa saja + Windows 11 → already-11', () => {
    expect(evaluate(passing({ windowsVersion: '11', cpuText: I5_7200U })).verdict).toBe('already-11');
    expect(evaluate({ ...emptyAnswers(), windowsVersion: '11' }).verdict).toBe('already-11');
  });

  it('Ryzen 5 2500U → switch', () => {
    expect(evaluate(passing({ cpuText: 'AMD Ryzen 5 2500U with Radeon Vega Mobile Gfx' })).verdict).toBe('switch');
  });

  it('UEFI + Secure Boot Off → ready + tip enable-secure-boot', () => {
    const r = evaluate(passing({ secureBoot: 'off' }));
    expect(r.verdict).toBe('ready');
    expect(r.tips).toEqual(['enable-secure-boot']);
  });
});

describe('evaluate — aturan tambahan', () => {
  it('TPM tidak ada dan CPU gagal → tpm fail', () => {
    expect(statusOf(passing({ cpuText: I5_7200U, tpm: 'not-found' }), 'tpm')).toBe('fail');
  });

  it('UEFI + Unsupported → firmware fail', () => {
    expect(statusOf(passing({ secureBoot: 'unsupported' }), 'firmware')).toBe('fail');
  });

  it('eMMC di bawah 64 GB → fail; HDD di bawah 64 GB → fixable', () => {
    expect(statusOf(passing({ storageGB: 32, storageType: 'emmc' }), 'storage')).toBe('fail');
    expect(statusOf(passing({ storageGB: 32, storageType: 'hdd' }), 'storage')).toBe('fixable');
  });

  it('32-bit x86 → fail; ARM → pass', () => {
    expect(statusOf(passing({ systemType: 'x86-32' }), 'systemType')).toBe('fail');
    expect(statusOf(passing({ systemType: 'arm' }), 'systemType')).toBe('pass');
  });

  it('semua "tidak tahu" → check, dengan n = 6', () => {
    const r = evaluate({ ...emptyAnswers(), windowsVersion: '10', cpuUnknown: true });
    expect(r.verdict).toBe('check');
    expect(r.count).toBe(6);
  });

  it('Windows 7/8 + ready → catatan instalasi bersih', () => {
    expect(evaluate(passing({ windowsVersion: 'older' })).notes).toContain(NOTE_OLDER_WINDOWS);
    expect(evaluate(passing()).notes).toHaveLength(0);
  });

  it('hasil PC Health Check menimpa status CPU', () => {
    const base = passing({ cpuText: N4020 });
    expect(evaluate(base).verdict).toBe('check');
    expect(evaluate({ ...base, healthCheck: 'pass' }).verdict).toBe('ready');
    expect(evaluate({ ...base, healthCheck: 'fail' }).verdict).toBe('switch');
  });
});
