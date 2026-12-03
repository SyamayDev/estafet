import { AbsoluteFill } from 'remotion';
import { color, font, SAFE } from '../theme';

/** Garis lintasan lari horizontal dengan nomor lintasan mono. */
export function Lanes({ count = 4, top = 300, gap = 130 }: { count?: number; top?: number; gap?: number }) {
  return (
    <AbsoluteFill>
      {Array.from({ length: count + 1 }, (_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: SAFE,
            right: SAFE,
            top: top + i * gap,
            height: 2,
            backgroundColor: color.lineDark,
          }}
        />
      ))}
      {Array.from({ length: count }, (_, i) => (
        <div
          key={`n${i}`}
          style={{
            position: 'absolute',
            left: SAFE,
            top: top + i * gap + gap / 2 - 16,
            fontFamily: font.mono,
            fontSize: 26,
            color: color.mutedOnDark,
            letterSpacing: '0.1em',
          }}
        >
          {String(i + 1).padStart(2, '0')}
        </div>
      ))}
    </AbsoluteFill>
  );
}

/** Grid 12 kolom dengan hairline samar untuk adegan teknis (S2, S7). */
export function GridLines() {
  const cols = 12;
  return (
    <AbsoluteFill style={{ opacity: 0.35 }}>
      {Array.from({ length: cols + 1 }, (_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: SAFE + ((1920 - SAFE * 2) / cols) * i,
            width: 1,
            backgroundColor: color.lineDark,
          }}
        />
      ))}
    </AbsoluteFill>
  );
}
