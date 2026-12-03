import { AbsoluteFill } from 'remotion';
import { GridLines } from '../parts/Lanes';
import { LaptopLine } from '../parts/LaptopLine';
import { MaskText } from '../parts/MaskText';
import { SpecRows } from '../parts/SpecRows';
import { Wipe } from '../parts/Wipe';
import { color, eyebrowStyle, font, SAFE, serifAccent } from '../theme';

/** S2 (150–390): Raka dan laptop 2017-nya. */
export function S2Raka() {
  return (
    <AbsoluteFill style={{ backgroundColor: color.charcoal }}>
      <GridLines />
      <AbsoluteFill style={{ padding: SAFE }}>
        <MaskText start={10} lines={[<span style={eyebrowStyle}>Raka · Mahasiswa</span>]} />
        <div style={{ display: 'flex', gap: 96, marginTop: 64, alignItems: 'flex-start' }}>
          <div style={{ width: 900 }}>
            <SpecRows
              start={46}
              every={18}
              fontSize={42}
              rows={[
                { k: 'DIBELI', v: '2017' },
                { k: 'PROSESOR', v: 'Intel Core i5-7200U' },
                { k: 'RAM', v: '4 GB' },
                { k: 'KONDISI', v: 'Masih sehat' },
              ]}
            />
          </div>
          <div style={{ paddingTop: 20 }}>
            <LaptopLine start={14} duration={70} width={700} />
          </div>
        </div>
        <MaskText
          start={140}
          style={{ position: 'absolute', left: SAFE, right: SAFE, bottom: SAFE + 10 }}
          lineStyle={{ fontFamily: font.sans, fontWeight: 500, fontSize: 64, lineHeight: 1.1, color: color.sand }}
          lines={[
            <>
              Tapi laptop ini <span style={{ ...serifAccent, color: color.rust }}>tidak memenuhi syarat</span> Windows 11.
            </>,
          ]}
        />
      </AbsoluteFill>
      <Wipe />
    </AbsoluteFill>
  );
}
