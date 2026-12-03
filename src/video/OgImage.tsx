import { AbsoluteFill } from 'remotion';
import { site } from '../data/site';
import { useFontsReady } from './Explainer';
import { Grain } from './parts/Grain';
import { color, font, serifAccent } from './theme';

/** Gambar Open Graph 1200×630: wordmark, H1 hero, slogan. */
export function OgImage() {
  useFontsReady();
  return (
    <AbsoluteFill style={{ backgroundColor: color.charcoal, padding: 72 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 30, height: 8, backgroundColor: color.blue, transform: 'rotate(-24deg)' }} />
        <span style={{ fontFamily: font.mono, fontWeight: 500, fontSize: 24, letterSpacing: '0.2em', color: color.sand }}>
          ESTAFET
        </span>
      </div>
      <div
        style={{
          marginTop: 70,
          fontFamily: font.sans,
          fontWeight: 500,
          fontSize: 104,
          lineHeight: 1.02,
          letterSpacing: '-0.02em',
          color: color.sand,
        }}
      >
        Windows 10 berhenti.
        <br />
        <span style={serifAccent}>Laptopmu belum.</span>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 72,
          right: 72,
          bottom: 64,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          borderTop: `2px solid ${color.lineDark}`,
          paddingTop: 22,
        }}
      >
        <span style={{ ...serifAccent, fontSize: 40, color: color.sand }}>{site.slogan}</span>
        <span style={{ fontFamily: font.mono, fontSize: 18, letterSpacing: '0.12em', color: color.mutedOnDark }}>
          CEK LAPTOP WINDOWS 10
        </span>
      </div>
      <Grain />
    </AbsoluteFill>
  );
}
