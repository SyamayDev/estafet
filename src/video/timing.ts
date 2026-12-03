// Konstanta frame per adegan (Bagian 8.2). File ini tidak mengimpor Remotion,
// jadi aman dipakai di bundle web dan di test.

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const SCENES = [
  { id: 'S1Date', from: 0, duration: 150 },
  { id: 'S2Raka', from: 150, duration: 240 },
  { id: 'S3Fork', from: 390, duration: 300 },
  { id: 'S4Numbers', from: 690, duration: 300 },
  { id: 'S5Cia', from: 990, duration: 720 },
  { id: 'S6Estafet', from: 1710, duration: 240 },
  { id: 'S7How', from: 1950, duration: 540 },
  { id: 'S8Cta', from: 2490, duration: 210 },
] as const;

export type SceneId = (typeof SCENES)[number]['id'];

export const DURATION: Record<SceneId, number> = Object.fromEntries(
  SCENES.map((s) => [s.id, s.duration]),
) as Record<SceneId, number>;

export const TOTAL_FRAMES = SCENES.reduce((sum, s) => sum + s.duration, 0);

/** S5: intro 120 + C/I/A masing-masing 200. */
export const CIA_TIMING = { intro: 120, part: 200 } as const;
/** S7: tiga ketukan @180 frame. */
export const HOW_BEAT = 180;
/** Panjang wipe panel sand antar-adegan. */
export const WIPE_FRAMES = 8;

/** Label durasi untuk UI, mis. "1:30". */
export function durationLabel(frames: number = TOTAL_FRAMES, fps: number = FPS): string {
  const total = Math.round(frames / fps);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}
