import type { ReactNode } from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { font } from '../theme';

type Props = {
  children: ReactNode;
  /** Frame saat stempel "dicap". */
  at: number;
  borderColor: string;
  textColor?: string;
  fontSize?: number;
  rotate?: number;
};

/** Stempel mono berbingkai. spring() hanya dipakai di sini (Bagian 8.1). */
export function Stamp({ children, at, borderColor, textColor = borderColor, fontSize = 72, rotate = -2 }: Props) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - at, fps, config: { damping: 14, stiffness: 180, mass: 0.6 } });
  const scale = 1.35 - 0.35 * s;
  return (
    <div
      style={{
        display: 'inline-block',
        border: `4px solid ${borderColor}`,
        borderRadius: 6,
        padding: '20px 36px',
        fontFamily: font.mono,
        fontWeight: 500,
        fontSize,
        lineHeight: 1,
        letterSpacing: '0.08em',
        color: textColor,
        opacity: frame < at ? 0 : Math.min(1, s * 1.4),
        transform: `rotate(${rotate}deg) scale(${scale})`,
        transformOrigin: 'left center',
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </div>
  );
}
