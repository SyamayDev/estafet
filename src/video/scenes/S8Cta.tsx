import { AbsoluteFill } from 'remotion';
import { displayUrl, site } from '../../data/site';
import { MaskText } from '../parts/MaskText';
import { Wipe } from '../parts/Wipe';
import { color, font, SAFE, serifAccent } from '../theme';

/** S8 (2490–2700): ajakan dan baris penutup. */
export function S8Cta() {
  return (
    <AbsoluteFill style={{ backgroundColor: color.charcoal, padding: SAFE }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ width: 48, height: 12, backgroundColor: color.blue, transform: 'rotate(-24deg)' }} />
        <span style={{ fontFamily: font.mono, fontWeight: 500, fontSize: 36, letterSpacing: '0.2em', color: color.sand }}>
          ESTAFET
        </span>
      </div>
      <div style={{ position: 'absolute', left: SAFE, right: SAFE, top: 300 }}>
        <MaskText
          start={6}
          lineStyle={{ fontFamily: font.sans, fontWeight: 500, fontSize: 96, lineHeight: 1.05, letterSpacing: '-0.02em', color: color.sand }}
          lines={['Cek laptopmu sebelum membuangnya.']}
        />
        <MaskText
          start={36}
          style={{ marginTop: 40 }}
          lineStyle={{ fontFamily: font.mono, fontSize: 56, color: color.blue300 }}
          lines={[displayUrl(site.url)]}
        />
        <MaskText
          start={64}
          style={{ marginTop: 28 }}
          lineStyle={{ fontFamily: font.mono, fontSize: 32, letterSpacing: '0.08em', color: color.mutedOnDark }}
          lines={['Gratis · Tanpa login · Datamu tetap di perangkatmu']}
        />
      </div>
      <MaskText
        start={104}
        style={{ position: 'absolute', left: SAFE, bottom: SAFE }}
        lineStyle={{ ...serifAccent, fontSize: 110, lineHeight: 1.05, color: color.sand }}
        lines={[site.closingLine]}
      />
      <Wipe />
    </AbsoluteFill>
  );
}
