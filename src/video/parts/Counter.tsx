import type { CSSProperties } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EASE_OUT } from '../theme';

type Props = {
  from?: number;
  to: number;
  start: number;
  duration: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  style?: CSSProperties;
};

/** Angka dihitung naik dengan EASE_OUT; tabular-nums supaya lebarnya stabil. */
export function Counter({ from = 0, to, start, duration, decimals = 0, prefix = '', suffix = '', style }: Props) {
  const frame = useCurrentFrame();
  const value = interpolate(frame, [start, start + duration], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_OUT,
  });
  // Format Indonesia: koma sebagai pemisah desimal.
  const text = value.toFixed(decimals).replace('.', ',');
  return (
    <span style={{ fontVariantNumeric: 'tabular-nums', ...style }}>
      {prefix}
      {text}
      {suffix}
    </span>
  );
}
