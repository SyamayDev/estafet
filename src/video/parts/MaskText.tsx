import type { CSSProperties, ReactNode } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EASE_OUT } from '../theme';

type Props = {
  lines: ReactNode[];
  /** Frame mulai (relatif terhadap Sequence). */
  start?: number;
  /** Jeda antarbaris dalam frame. */
  stagger?: number;
  duration?: number;
  style?: CSSProperties;
  lineStyle?: CSSProperties;
};

/** Teks muncul per baris dengan mask reveal: translateY 100%→0 di dalam overflow hidden. */
export function MaskText({ lines, start = 0, stagger = 4, duration = 14, style, lineStyle }: Props) {
  const frame = useCurrentFrame();
  return (
    <div style={style}>
      {lines.map((line, i) => {
        const t = interpolate(frame - start - i * stagger, [0, duration], [100, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE_OUT,
        });
        return (
          <div key={i} style={{ overflow: 'hidden', paddingBottom: '0.08em', ...lineStyle }}>
            <div style={{ transform: `translateY(${t}%)` }}>{line}</div>
          </div>
        );
      })}
    </div>
  );
}
