import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { WIPE_FRAMES } from '../timing';
import { color, EASE_IN_OUT } from '../theme';

/** Wipe panel sand 8 frame di awal adegan: panel menyapu ke kanan dan membuka adegan baru. */
export function Wipe() {
  const frame = useCurrentFrame();
  if (frame > WIPE_FRAMES) return null;
  const x = interpolate(frame, [0, WIPE_FRAMES], [0, 101], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_IN_OUT,
  });
  return <AbsoluteFill style={{ backgroundColor: color.sand, transform: `translateX(${x}%)` }} />;
}
