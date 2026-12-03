import { describe, expect, it } from 'vitest';
import { durationLabel, SCENES, TOTAL_FRAMES } from '../video/timing';
import { emptyAnswers, type Answers } from './answers';
import { daysUntil } from './countdown';
import { detect, windowsFromPlatformVersion } from './detect';
import { buildEsuReminderIcs, escapeIcsText } from './ics';
import { decodeAnswers, encodeAnswers, readShareHash } from './share';
import { extractYouTubeId } from './youtube';

describe('windowsFromPlatformVersion', () => {
  it.each([
    ['15.0.0', '11'],
    ['13.0.0', '11'],
    ['10.0.0', '10'],
    ['1.0.0', '10'],
    ['0.3.0', 'older'],
    ['0.0.0', 'older'],
  ])('%s → %s', (v, expected) => {
    expect(windowsFromPlatformVersion(v)).toBe(expected);
  });
});

describe('detect', () => {
  it('Firefox di Windows → ambiguous', async () => {
    const d = await detect({
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:140.0) Gecko/20100101 Firefox/140.0',
      hardwareConcurrency: 4,
    } as Navigator);
    expect(d.isWindows).toBe(true);
    expect(d.windowsVersion).toBe('ambiguous');
    expect(d.logicalCores).toBe(4);
    expect(d.supportsClientHints).toBe(false);
  });

  it('Client Hints Windows 11 x86 64-bit', async () => {
    const nav = {
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      hardwareConcurrency: 8,
      deviceMemory: 8,
      userAgentData: {
        platform: 'Windows',
        mobile: false,
        getHighEntropyValues: async () => ({ platformVersion: '15.0.0', architecture: 'x86', bitness: '64' }),
      },
    } as unknown as Navigator;
    const d = await detect(nav);
    expect(d.windowsVersion).toBe('11');
    expect(d.architecture).toBe('x86');
    expect(d.bitness).toBe('64');
    expect(d.approxRamGB).toBe(8);
  });

  it('kegagalan Client Hints tidak melempar error', async () => {
    const nav = {
      userAgent: 'Mozilla/5.0 (Linux; Android 14)',
      userAgentData: {
        platform: 'Android',
        mobile: true,
        getHighEntropyValues: async () => {
          throw new Error('ditolak');
        },
      },
    } as unknown as Navigator;
    const d = await detect(nav);
    expect(d.isMobile).toBe(true);
    expect(d.windowsVersion).toBeNull();
  });
});

describe('extractYouTubeId', () => {
  const id = 'dQw4w9WgXcQ';
  it.each([
    id,
    `https://www.youtube.com/watch?v=${id}`,
    `https://youtube.com/watch?v=${id}&t=30s`,
    `https://youtu.be/${id}`,
    `https://youtu.be/${id}?si=abc`,
    `https://www.youtube.com/shorts/${id}`,
    `https://www.youtube.com/embed/${id}`,
    `https://www.youtube-nocookie.com/embed/${id}`,
    `youtube.com/watch?v=${id}`,
  ])('%s', (input) => {
    expect(extractYouTubeId(input)).toBe(id);
  });

  it.each(['', 'abc', 'https://example.com/watch?v=dQw4w9WgXcQ', 'https://youtu.be/short', 'dQw4w9WgXcQ!', null])(
    'tidak valid: %s',
    (input) => {
      expect(extractYouTubeId(input)).toBeNull();
    },
  );
});

describe('share', () => {
  const answers: Answers = {
    ...emptyAnswers(),
    windowsVersion: '10',
    cpuText: 'Intel(R) Core(TM) i5-7200U CPU @ 2.50GHz — ±',
    ramGB: 4,
    storageGB: 'unknown',
    storageType: 'hdd',
    tpm: 'not-found',
    uses: ['office', 'design'],
    skill: 'pemula',
    healthCheck: 'pass',
  };

  it('encode → decode identik', () => {
    const encoded = encodeAnswers(answers);
    expect(encoded).toMatch(/^[A-Za-z0-9_-]+$/);
    const decoded = decodeAnswers(encoded);
    expect(decoded).toEqual({ ok: true, answers });
  });

  it('input rusak → error tertangani', () => {
    expect(decodeAnswers('!!!').ok).toBe(false);
    expect(decodeAnswers('e30').ok).toBe(false); // "{}"
    // Versi skema tidak dikenal.
    const wrongVersion = btoa(JSON.stringify({ v: 99, a: { ...answers, cpuText: 'i5' } })).replace(/=+$/, '');
    expect(decodeAnswers(wrongVersion).ok).toBe(false);
  });

  it('membaca hash #r=', () => {
    expect(readShareHash('#r=abc_-1')).toBe('abc_-1');
    expect(readShareHash('#x=abc')).toBeNull();
  });
});

describe('ics', () => {
  const ics = buildEsuReminderIcs(new Date(Date.UTC(2026, 11, 3, 8, 30, 0)), 'https://estafet.vercel.app');

  it('berisi tanggal pengingat dan memakai \\r\\n', () => {
    expect(ics).toContain('DTSTART;VALUE=DATE:20270912');
    expect(ics).toContain('DTSTAMP:20261203T083000Z');
    expect(ics.split('\r\n').length).toBeGreaterThan(10);
    expect(ics.replace(/\r\n/g, '')).not.toMatch(/\n/);
  });

  it('baris tidak lebih dari 75 oktet', () => {
    for (const line of ics.split('\r\n')) expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
  });

  it('escape koma, titik koma, dan backslash', () => {
    expect(escapeIcsText('a,b;c\\d')).toBe('a\\,b\\;c\\\\d');
  });
});

describe('countdown', () => {
  it('dari 2026-12-03 ke 2027-10-12 = 313 hari', () => {
    expect(daysUntil(undefined, new Date(2026, 11, 3))).toBe(313);
  });

  it('tidak pernah negatif', () => {
    expect(daysUntil(undefined, new Date(2028, 0, 1))).toBe(0);
  });
});

describe('timing video', () => {
  it('total frame = 2700', () => {
    expect(TOTAL_FRAMES).toBe(2700);
  });

  it('adegan bersambung tanpa celah', () => {
    let from = 0;
    for (const s of SCENES) {
      expect(s.from).toBe(from);
      from += s.duration;
    }
  });

  it('label durasi 1:30', () => {
    expect(durationLabel()).toBe('1:30');
  });
});
