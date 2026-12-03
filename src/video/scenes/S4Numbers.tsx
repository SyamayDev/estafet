import { AbsoluteFill, interpolate, random, useCurrentFrame } from 'remotion';
import { Counter } from '../parts/Counter';
import { MaskText } from '../parts/MaskText';
import { Wipe } from '../parts/Wipe';
import { color, EASE_OUT, font, SAFE } from '../theme';

const MAX_SLABS = 26;

/** Tumpukan siluet laptop (persegi panjang tipis) yang bertambah dari bawah. */
function Pile() {
  const frame = useCurrentFrame();
  const count = interpolate(frame, [12, 260], [0, MAX_SLABS], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', right: SAFE, bottom: SAFE, width: 560, height: 820 }}>
      {Array.from({ length: MAX_SLABS }, (_, i) => {
        const appear = interpolate(count - i, [0, 1], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE_OUT,
        });
        const dx = (random(`slab-x-${i}`) - 0.5) * 90;
        const w = 360 + random(`slab-w-${i}`) * 140;
        const rot = (random(`slab-r-${i}`) - 0.5) * 5;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: (560 - w) / 2 + dx,
              bottom: i * 30 + (1 - appear) * 40,
              width: w,
              height: 20,
              borderRadius: 3,
              border: `2px solid ${color.sand}`,
              backgroundColor: i % 3 === 0 ? color.charcoal700 : color.charcoal,
              opacity: appear,
              transform: `rotate(${rot}deg)`,
            }}
          />
        );
      })}
    </div>
  );
}

/** S4 (690–990): angka 400 juta dan ±1,5 juta ton. */
export function S4Numbers() {
  const frame = useCurrentFrame();
  const second = interpolate(frame, [136, 144], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const big = { fontFamily: font.mono, fontWeight: 500, fontSize: 136, lineHeight: 1, color: color.sand } as const;
  const caption = { fontFamily: font.sans, fontSize: 36, lineHeight: 1.35, color: color.mutedOnDark } as const;
  return (
    <AbsoluteFill style={{ backgroundColor: color.charcoal, padding: SAFE }}>
      <Pile />
      <div style={{ width: 1100 }}>
        <Counter to={400} start={10} duration={60} suffix=" juta" style={big} />
        <MaskText
          start={42}
          style={{ marginTop: 28 }}
          lineStyle={caption}
          lines={['komputer bisa tersingkir — perkiraan tertinggi, US PIRG', '(perkiraan Canalys: 240 juta)']}
        />
        <div style={{ marginTop: 110, opacity: second }}>
          <Counter to={1.5} decimals={1} prefix="±" suffix=" juta ton" start={140} duration={50} style={big} />
          <MaskText
            start={172}
            style={{ marginTop: 28 }}
            lineStyle={caption}
            lines={['calon limbah elektronik — perkiraan US PIRG']}
          />
        </div>
      </div>
      <Wipe />
    </AbsoluteFill>
  );
}
