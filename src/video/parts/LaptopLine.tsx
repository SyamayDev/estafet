import { interpolate, useCurrentFrame } from 'remotion';
import { color, EASE_IN_OUT } from '../theme';

/** Gambar garis laptop yang digambar dengan stroke-dashoffset. */
export function LaptopLine({ start = 0, duration = 60, width = 640 }: { start?: number; duration?: number; width?: number }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_IN_OUT,
  });
  const LEN = 2400;
  const dash = { strokeDasharray: LEN, strokeDashoffset: LEN * (1 - p) };
  return (
    <svg viewBox="0 0 640 420" width={width} height={(width * 420) / 640} fill="none">
      <g stroke={color.sand} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        {/* Layar */}
        <rect x={110} y={20} width={420} height={280} rx={10} style={dash} />
        <rect x={135} y={45} width={370} height={230} rx={2} style={dash} opacity={0.6} />
        {/* Engsel dan alas */}
        <path d="M60 330 L110 300 L530 300 L580 330 Z" style={dash} />
        <path d="M40 345 L600 345 L580 330 L60 330 Z" style={dash} />
        <path d="M270 338 L370 338" style={dash} opacity={0.7} />
      </g>
    </svg>
  );
}
