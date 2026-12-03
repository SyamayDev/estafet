import { interpolate, useCurrentFrame } from 'remotion';
import { color, EASE_OUT, font } from '../theme';

type Row = { k: string; v: string };

type Props = {
  rows: Row[];
  start: number;
  /** Jarak antarbaris dalam frame. */
  every: number;
  /** "fade" = muncul satu per satu; "type" = nilai diketik per karakter. */
  mode?: 'fade' | 'type';
  /** Frame per karakter untuk mode type. */
  charFrames?: number;
  fontSize?: number;
};

/** Baris spesifikasi bergaya lembar teknis (mono, hairline). */
export function SpecRows({ rows, start, every, mode = 'fade', charFrames = 1.5, fontSize = 40 }: Props) {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', fontFamily: font.mono, fontSize }}>
      {rows.map((row, i) => {
        const t0 = start + i * every;
        const opacity = interpolate(frame, [t0, t0 + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const y = interpolate(frame, [t0, t0 + 14], [16, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE_OUT,
        });
        const shown =
          mode === 'type' ? row.v.slice(0, Math.max(0, Math.floor((frame - t0) / charFrames))) : row.v;
        return (
          <div
            key={row.k}
            style={{
              display: 'grid',
              gridTemplateColumns: '9em 1fr',
              gap: 32,
              padding: '18px 0',
              borderTop: `1px solid ${color.lineDark}`,
              opacity,
              transform: `translateY(${y}px)`,
            }}
          >
            <span style={{ color: color.mutedOnDark, letterSpacing: '0.08em' }}>{row.k}</span>
            <span style={{ color: color.sand }}>
              {shown}
              {mode === 'type' && shown.length < row.v.length && frame >= t0 && (
                <span
                  style={{
                    display: 'inline-block',
                    width: '0.5em',
                    height: '0.9em',
                    marginLeft: 4,
                    verticalAlign: '-0.1em',
                    backgroundColor: color.blue300,
                  }}
                />
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}
