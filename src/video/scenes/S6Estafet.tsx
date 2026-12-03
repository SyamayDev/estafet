import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Baton } from '../parts/Baton';
import { Lanes } from '../parts/Lanes';
import { MaskText } from '../parts/MaskText';
import { Wipe } from '../parts/Wipe';
import { color, EASE_IN_OUT, font, SAFE, serifAccent } from '../theme';

const TOP = 150;
const GAP = 92;

/** S6 (1710–1950): tongkat diserahkan dari lintasan 1 ke lintasan 2, lalu wordmark dan slogan. */
export function S6Estafet() {
  const frame = useCurrentFrame();
  const opt = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IN_OUT } as const;
  const lane1 = TOP + GAP / 2 - 9;
  const lane2 = TOP + GAP + GAP / 2 - 9;
  const x =
    frame < 70
      ? interpolate(frame, [6, 70], [220, 980], opt)
      : frame < 96
        ? interpolate(frame, [70, 96], [980, 1240], opt)
        : interpolate(frame, [96, 136], [1240, 1640], opt);
  const y = interpolate(frame, [70, 96], [lane1, lane2], opt);

  return (
    <AbsoluteFill style={{ backgroundColor: color.charcoal }}>
      <Lanes count={4} top={TOP} gap={GAP} />
      <Baton x={x} y={y} />
      <div style={{ position: 'absolute', left: SAFE, right: SAFE, top: 590 }}>
        <MaskText
          start={110}
          lineStyle={{ fontFamily: font.mono, fontWeight: 500, fontSize: 120, letterSpacing: '0.2em', color: color.sand, lineHeight: 1 }}
          lines={['ESTAFET']}
        />
        <MaskText
          start={136}
          style={{ marginTop: 26 }}
          lineStyle={{ ...serifAccent, fontSize: 92, lineHeight: 1.05, color: color.sand }}
          lines={['Pass the baton, keep it on.']}
        />
        <MaskText
          start={166}
          style={{ marginTop: 22 }}
          lineStyle={{ fontFamily: font.sans, fontSize: 42, color: color.mutedOnDark }}
          lines={['Jangan buang laptopmu. Oper ke jalur berikutnya.']}
        />
      </div>
      <Wipe />
    </AbsoluteFill>
  );
}
