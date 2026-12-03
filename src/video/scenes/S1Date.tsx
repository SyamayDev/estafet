import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { MaskText } from '../parts/MaskText';
import { color, eyebrowStyle, font, SAFE } from '../theme';

const DATE = '14.10.2025';
const TYPE_START = 12;
const FRAMES_PER_CHAR = 2;

/** S1 (0–150): tanggal mono raksasa diketik per karakter, lalu satu baris penjelasan. */
export function S1Date() {
  const frame = useCurrentFrame();
  const chars = Math.max(0, Math.min(DATE.length, Math.floor((frame - TYPE_START) / FRAMES_PER_CHAR) + 1));
  const typed = frame < TYPE_START ? '' : DATE.slice(0, chars);
  const cursorOn = Math.floor(frame / 12) % 2 === 0;

  return (
    <AbsoluteFill style={{ backgroundColor: color.charcoal, padding: SAFE }}>
      <div style={eyebrowStyle}>Estafet · 01</div>
      <div style={{ position: 'absolute', left: SAFE, right: SAFE, top: 300 }}>
        <div
          style={{
            fontFamily: font.mono,
            fontWeight: 500,
            fontSize: 250,
            lineHeight: 1,
            letterSpacing: '-0.02em',
            color: color.sand,
            fontVariantNumeric: 'tabular-nums',
            whiteSpace: 'nowrap',
          }}
        >
          {typed}
          <span
            style={{
              display: 'inline-block',
              width: 26,
              height: 200,
              marginLeft: 12,
              verticalAlign: '-0.08em',
              backgroundColor: color.blue,
              opacity: cursorOn ? 1 : 0,
            }}
          />
        </div>
        <MaskText
          start={56}
          style={{ marginTop: 72 }}
          lineStyle={{ fontFamily: font.sans, fontWeight: 500, fontSize: 60, lineHeight: 1.15, color: color.sand }}
          lines={['Hari itu, Windows 10 berhenti', 'menerima update keamanan gratis.']}
        />
      </div>
    </AbsoluteFill>
  );
}
