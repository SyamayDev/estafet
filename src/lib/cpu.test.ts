import { describe, expect, it } from 'vitest';
import { cpuReadout, parseCpu, type CpuHint, type CpuStatus } from './cpu';

type Row = { input: string; status: CpuStatus; gen?: number; hint?: CpuHint; note?: string };

// Bagian 17.1: setiap baris wajib lulus.
const table: Row[] = [
  { input: 'Intel(R) Core(TM) i5-7200U CPU @ 2.50GHz', status: 'unsupported', gen: 7 },
  { input: 'Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz', status: 'supported', gen: 8 },
  { input: 'Intel(R) Core(TM) i3-1005G1 CPU @ 1.20GHz', status: 'supported', gen: 10 },
  { input: '11th Gen Intel(R) Core(TM) i5-1135G7 @ 2.40GHz', status: 'supported', gen: 11 },
  { input: '12th Gen Intel(R) Core(TM) i5-1235U', status: 'supported', gen: 12 },
  { input: '13th Gen Intel(R) Core(TM) i7-13700H', status: 'supported', gen: 13 },
  { input: 'Intel(R) Core(TM) i7-10510U CPU @ 1.80GHz', status: 'supported', gen: 10 },
  { input: 'Intel(R) Core(TM) i7-4510U CPU @ 2.00GHz', status: 'unsupported', gen: 4 },
  { input: 'Intel(R) Core(TM) i5-2410M CPU @ 2.30GHz', status: 'unsupported', gen: 2 },
  { input: 'Intel(R) Core(TM) i5 CPU       M 520  @ 2.40GHz', status: 'unsupported', gen: 1 },
  { input: 'i5 7200u', status: 'unsupported', gen: 7 },
  { input: 'Intel(R) Core(TM) m3-7Y30 CPU @ 1.00GHz', status: 'unsupported', gen: 7 },
  { input: 'Intel(R) Core(TM) m3-8100Y CPU @ 1.10GHz', status: 'supported', gen: 8 },
  { input: 'Intel(R) Core(TM) Ultra 5 125U', status: 'supported' },
  { input: 'Intel(R) Core(TM) 5 120U', status: 'supported' },
  { input: 'Intel(R) N100', status: 'supported' },
  { input: 'Intel(R) Celeron(R) N4020 CPU @ 1.10GHz', status: 'uncertain', hint: 'likely-yes' },
  { input: 'Intel(R) Celeron(R) CPU N3350 @ 1.10GHz', status: 'uncertain', hint: 'likely-no' },
  { input: 'Intel(R) Pentium(R) Silver N6000 @ 1.10GHz', status: 'uncertain', hint: 'likely-yes' },
  { input: 'Intel(R) Atom(TM) x5-Z8350 CPU @ 1.44GHz', status: 'unsupported' },
  { input: 'AMD Ryzen 5 3500U with Radeon Vega Mobile Gfx', status: 'supported' },
  { input: 'AMD Ryzen 3 3250U with Radeon Graphics', status: 'supported' },
  { input: 'AMD Ryzen 5 2500U with Radeon Vega Mobile Gfx', status: 'unsupported' },
  { input: 'AMD Ryzen 3 2200G with Radeon Vega Graphics', status: 'unsupported' },
  { input: 'AMD Ryzen 5 2600 Six-Core Processor', status: 'supported' },
  { input: 'AMD Ryzen 7 1700 Eight-Core Processor', status: 'unsupported' },
  { input: 'AMD Ryzen 5 PRO 3500U w/ Radeon Vega Mobile Gfx', status: 'supported' },
  { input: 'AMD Ryzen 7 7735HS with Radeon Graphics', status: 'supported' },
  { input: 'AMD Ryzen AI 9 HX 370 w/ Radeon 890M', status: 'supported' },
  { input: 'AMD A9-9425 RADEON R5, 5 COMPUTE CORES 2C+3G', status: 'unsupported' },
  { input: 'AMD E2-9000e RADEON R2, 4 COMPUTE CORES 2C+2G', status: 'unsupported' },
  { input: 'AMD Athlon Silver 3050U with Radeon Graphics', status: 'uncertain' },
  { input: 'Snapdragon (TM) 7c @ 2.40 GHz', status: 'supported' },
  { input: '', status: 'unrecognized' },
  { input: 'prosesor biasa', status: 'unrecognized' },
];

describe('parseCpu — tabel 17.1', () => {
  it.each(table)('$input → $status', (row) => {
    const info = parseCpu(row.input);
    expect(info.status).toBe(row.status);
    if (row.gen !== undefined) expect(info.generation).toBe(row.gen);
    if (row.hint !== undefined) expect(info.hint).toBe(row.hint);
  });
});

describe('parseCpu — detail', () => {
  it('menambahkan catatan untuk generasi ke-7', () => {
    expect(parseCpu('Intel(R) Core(TM) i5-7200U CPU @ 2.50GHz').note).toMatch(/generasi ke-7/);
    expect(parseCpu('Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz').note).toBeUndefined();
  });

  it('memberi catatan PC Health Check untuk Celeron/Pentium', () => {
    expect(parseCpu('Intel(R) Celeron(R) N4020 CPU @ 1.10GHz').note).toMatch(/PC Health Check/);
  });

  it('teks readout sesuai contoh UI', () => {
    expect(cpuReadout(parseCpu('Intel(R) Core(TM) i5-7200U CPU @ 2.50GHz'))).toBe(
      'Terbaca: Intel Core generasi ke-7',
    );
    expect(cpuReadout(parseCpu('AMD Ryzen 5 3500U with Radeon Vega Mobile Gfx'))).toBe(
      'Terbaca: AMD Ryzen seri 3000',
    );
    expect(cpuReadout(parseCpu('Intel(R) Celeron(R) N4020 CPU @ 1.10GHz'))).toBe(
      'Terbaca: Intel Celeron N4020 — perlu dipastikan',
    );
    expect(cpuReadout(parseCpu('prosesor biasa'))).toBe('Belum kami kenali. Periksa ejaannya, atau lanjut saja.');
  });

  it('menerima baris lengkap msinfo32', () => {
    const info = parseCpu(
      'Intel(R) Core(TM) i5-7200U CPU @ 2.50GHz, 2701 Mhz, 2 Core(s), 4 Logical Processor(s)',
    );
    expect(info.status).toBe('unsupported');
    expect(info.generation).toBe(7);
  });

  it('Threadripper dan Ryzen 1600 AF tidak dipastikan', () => {
    expect(parseCpu('AMD Ryzen Threadripper 2950X 16-Core Processor').status).toBe('uncertain');
    expect(parseCpu('AMD Ryzen 5 1600 AF Six-Core Processor').status).toBe('uncertain');
  });

  it('Snapdragon 835 tidak didukung', () => {
    expect(parseCpu('Qualcomm Snapdragon 835').status).toBe('unsupported');
  });
});
