import { interpolate, useCurrentFrame } from 'remotion';
import { color, EASE_IN_OUT } from '../theme';

/** Garis coret rust yang menggores dari kiri ke kanan (12 frame). */
export function Strike({ start, duration = 12, top = '50%' }: { start: number; duration?: number; top?: string }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_IN_OUT,
  });
  return (
    <div
      style={{
        position: 'absolute',
        left: -12,
        right: -12,
        top,
        height: 6,
        backgroundColor: color.rust,
        transformOrigin: 'left center',
        transform: `scaleX(${p}) rotate(-4deg)`,
      }}
    />
  );
}
