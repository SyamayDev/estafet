import { interpolate, useCurrentFrame } from 'remotion';
import { color, EASE_OUT, font } from '../theme';

type Item = { text: string; tag: 'C' | 'I' | 'A' };

/** Daftar periksa yang tercentang satu per satu. */
export function Checklist({ items, start, every }: { items: Item[]; start: number; every: number }) {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      {items.map((item, i) => {
        const t0 = start + i * every;
        const appear = interpolate(frame, [t0, t0 + 12], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE_OUT,
        });
        const checked = frame >= t0 + 24;
        const tick = interpolate(frame, [t0 + 24, t0 + 34], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return (
          <div
            key={item.text}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              opacity: appear,
              transform: `translateY(${(1 - appear) * 16}px)`,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 6,
                border: `3px solid ${checked ? color.blue : color.mutedOnDark}`,
                backgroundColor: checked ? color.blue : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width={34} height={34} viewBox="0 0 24 24" fill="none">
                <path
                  d="M4.5 12.5l5 5L19.5 7"
                  stroke={color.white}
                  strokeWidth={2.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={24}
                  strokeDashoffset={24 * (1 - tick)}
                />
              </svg>
            </div>
            <span style={{ fontFamily: font.sans, fontSize: 52, color: checked ? color.sand : color.mutedOnDark }}>
              {item.text}
            </span>
            <span style={{ fontFamily: font.mono, fontSize: 36, color: color.blue300, letterSpacing: '0.06em' }}>
              [{item.tag}]
            </span>
          </div>
        );
      })}
    </div>
  );
}
