import { describe, expect, it } from 'vitest';
import { heroExampleAnswers, heroExampleTag } from '../data/heroExample';
import { distroInputFrom, recommendDistros, recommendPaths, SSD_ADVICE, type DistroInput } from './recommend';
import { evaluate } from './verdict';

const input = (o: Partial<DistroInput>): DistroInput => ({
  ramGB: 8,
  storageGB: 256,
  storageType: 'ssd',
  systemType: 'x64-64',
  prefersWindowsLook: false,
  ...o,
});
const ids = (o: Partial<DistroInput>) => recommendDistros(input(o)).distros.map((d) => d.id);

describe('recommendDistros — 17.3', () => {
  it('RAM 4, HDD 500 → [mint-xfce, zorin-lite, mint-cinnamon] + saran SSD', () => {
    const r = recommendDistros(input({ ramGB: 4, storageGB: 500, storageType: 'hdd' }));
    expect(r.distros.map((d) => d.id)).toEqual(['mint-xfce', 'zorin-lite', 'mint-cinnamon']);
    expect(r.advice).toContain(SSD_ADVICE);
  });

  it('RAM 4, SSD 256, prefersWindowsLook → zorin-core pertama', () => {
    expect(ids({ ramGB: 4, prefersWindowsLook: true })[0]).toBe('zorin-core');
  });

  it('RAM 8, SSD 256 → berisi ubuntu', () => {
    expect(ids({ ramGB: 8 })).toContain('ubuntu');
  });

  it('RAM 4, SSD 256 → tidak berisi ubuntu', () => {
    expect(ids({ ramGB: 4 })).not.toContain('ubuntu');
  });

  it('RAM 1 → kosong + reason', () => {
    const r = recommendDistros(input({ ramGB: 1 }));
    expect(r.distros).toHaveLength(0);
    expect(r.reason).toBeTruthy();
  });

  it('32-bit OS, x86 → kosong + reason', () => {
    const r = recommendDistros(input({ systemType: 'x86-32' }));
    expect(r.distros).toHaveLength(0);
    expect(r.reason).toMatch(/64-bit/);
  });

  it('Disk 16 → tidak berisi Mint maupun Ubuntu', () => {
    const list = ids({ storageGB: 16 });
    expect(list.some((id) => id.startsWith('mint'))).toBe(false);
    expect(list).not.toContain('ubuntu');
  });

  it('RAM tidak tahu → pilihan aman', () => {
    const r = recommendDistros(input({ ramGB: 'unknown' }));
    expect(r.distros.map((d) => d.id)).toEqual(['mint-xfce', 'mint-cinnamon', 'zorin-core']);
    expect(r.reason).toBe('Pilihan aman saat RAM belum diketahui.');
  });

  it('ARM → kosong + reason', () => {
    expect(recommendDistros(input({ systemType: 'arm' })).distros).toHaveLength(0);
  });
});

describe('contoh hero', () => {
  it('i5-7200U, RAM 4, HDD → switch dan distro pertama mint-xfce', () => {
    const result = evaluate(heroExampleAnswers);
    expect(result.verdict).toBe('switch');
    const rec = recommendDistros(distroInputFrom(heroExampleAnswers));
    expect(rec.distros[0].id).toBe('mint-xfce');
    // Teks di InventoryTag hero harus sama dengan nama distro dari data.
    expect(rec.distros[0].name).toBe(heroExampleTag.suggestion);
  });
});

describe('recommendPaths — 11.6', () => {
  const answers = { uses: [], skill: null };

  it('switch default → linux, esu, oper', () => {
    expect(recommendPaths({ verdict: 'switch', fixes: [], windowsVersion: '10' }, answers, 3).map((p) => p.id)).toEqual([
      'linux',
      'esu',
      'oper',
    ]);
  });

  it('switch + aplikasi khusus Windows → esu, linux (dual-boot), oper', () => {
    const p = recommendPaths({ verdict: 'switch', fixes: [], windowsVersion: '10' }, { uses: ['windows-only'], skill: null }, 3);
    expect(p.map((x) => x.id)).toEqual(['esu', 'linux', 'oper']);
    expect(p[1].note).toMatch(/dual-boot/);
  });

  it('switch tanpa distro → oper, esu', () => {
    expect(recommendPaths({ verdict: 'switch', fixes: [], windowsVersion: '10' }, answers, 0).map((p) => p.id)).toEqual([
      'oper',
      'esu',
    ]);
  });

  it('ESU disembunyikan untuk Windows 7/8', () => {
    expect(
      recommendPaths({ verdict: 'switch', fixes: [], windowsVersion: 'older' }, answers, 3).map((p) => p.id),
    ).toEqual(['linux', 'oper']);
  });

  it('almost + convert-uefi + pemula → label minta bantuan', () => {
    const p = recommendPaths({ verdict: 'almost', fixes: ['convert-uefi'], windowsVersion: '10' }, { uses: [], skill: 'pemula' }, 3);
    expect(p[0].id).toBe('fix-firmware');
    expect(p[0].label).toBe('Sebaiknya minta bantuan orang yang berpengalaman.');
  });

  it('already-11 → secure-11; ready → windows-11 lalu linux opsional', () => {
    expect(recommendPaths({ verdict: 'already-11', fixes: [], windowsVersion: '11' }, answers, 3).map((p) => p.id)).toEqual([
      'secure-11',
    ]);
    const ready = recommendPaths({ verdict: 'ready', fixes: [], windowsVersion: '10' }, answers, 3);
    expect(ready.map((p) => p.id)).toEqual(['windows-11', 'linux']);
    expect(ready[1].label).toBe('Kalau ingin mencoba sistem terbuka');
  });
});
