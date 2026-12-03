import { describe, expect, it } from 'vitest';
import { contrastRatio } from './contrast';

// Token dari src/styles/index.css (Bagian 5.1).
const c = {
  charcoal: '#1E1E1C',
  sand: '#D8CBB3',
  blue: '#2F6BFF',
  charcoal950: '#141413',
  charcoal800: '#262624',
  charcoal700: '#302F2C',
  sand50: '#F1EBDF',
  sand200: '#E6DCC9',
  mutedOnDark: '#A39882',
  mutedOnSand: '#4F493E',
  blue600: '#1F55E0',
  blue300: '#6E97FF',
  blue700: '#1A44B8',
  amber: '#E3A33B',
  rust: '#E2704F',
  white: '#FFFFFF',
};

// Pasangan teks normal yang benar-benar dipakai di UI: [nama, teks, latar].
const normalTextPairs: [string, string, string][] = [
  ['sand / charcoal', c.sand, c.charcoal],
  ['sand / charcoal-950', c.sand, c.charcoal950],
  ['sand / charcoal-800', c.sand, c.charcoal800],
  ['sand / charcoal-700', c.sand, c.charcoal700],
  ['muted-on-dark / charcoal', c.mutedOnDark, c.charcoal],
  ['muted-on-dark / charcoal-950', c.mutedOnDark, c.charcoal950],
  ['muted-on-dark / charcoal-800', c.mutedOnDark, c.charcoal800],
  ['blue-300 / charcoal', c.blue300, c.charcoal],
  ['blue-300 / charcoal-950', c.blue300, c.charcoal950],
  ['blue-300 / charcoal-800', c.blue300, c.charcoal800],
  ['blue-300 / charcoal-700', c.blue300, c.charcoal700],
  ['amber / charcoal', c.amber, c.charcoal],
  ['amber / charcoal-800', c.amber, c.charcoal800],
  ['rust / charcoal', c.rust, c.charcoal],
  ['rust / charcoal-800', c.rust, c.charcoal800],
  ['charcoal / sand', c.charcoal, c.sand],
  ['charcoal / sand-50', c.charcoal, c.sand50],
  ['charcoal / sand-200', c.charcoal, c.sand200],
  ['muted-on-sand / sand', c.mutedOnSand, c.sand],
  ['muted-on-sand / sand-50', c.mutedOnSand, c.sand50],
  ['blue-700 / sand', c.blue700, c.sand],
  ['blue-700 / sand-50', c.blue700, c.sand50],
  ['white / blue-600 (tombol utama, bar pengumuman)', c.white, c.blue600],
  ['white / blue-700 (hover tombol utama)', c.white, c.blue700],
  ['white / charcoal (tombol di band CTA)', c.white, c.charcoal],
];

describe('kontras WCAG 2.1 AA', () => {
  it.each(normalTextPairs)('%s ≥ 4.5:1', (_name, fg, bg) => {
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });

  it('nilai acuan cocok dengan rumus WCAG', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(contrastRatio('#FFFFFF', '#FFFFFF')).toBeCloseTo(1, 5);
  });

  // Putih di atas Electric Blue hanya 4,498:1, sedikit di bawah 4,5:1. Karena itu teks
  // berukuran normal di atas biru memakai latar blue-600; #2F6BFF hanya membawa teks besar
  // (judul band CTA ≥ 32px), yang ambangnya 3:1.
  it('putih di atas #2F6BFF hanya untuk teks besar (≥ 3:1, < 4.5:1)', () => {
    const ratio = contrastRatio(c.white, c.blue);
    expect(ratio).toBeGreaterThanOrEqual(3);
    expect(ratio).toBeLessThan(4.5);
  });

  it('#2F6BFF bukan warna teks kecil di atas charcoal (±3.7:1)', () => {
    expect(contrastRatio(c.blue, c.charcoal)).toBeLessThan(4.5);
  });
});
