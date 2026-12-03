import { AbsoluteFill, Sequence } from 'remotion';
import { Checklist } from '../parts/Checklist';
import { GridLines } from '../parts/Lanes';
import { MaskText } from '../parts/MaskText';
import { SpecRows } from '../parts/SpecRows';
import { Stamp } from '../parts/Stamp';
import { HOW_BEAT } from '../timing';
import { color, eyebrowStyle, font, SAFE } from '../theme';

function BeatLabel({ n, label }: { n: string; label: string }) {
  return (
    <div style={{ position: 'absolute', left: SAFE, top: 300, width: 420 }}>
      <MaskText
        start={2}
        lineStyle={{ fontFamily: font.mono, fontWeight: 500, fontSize: 200, lineHeight: 1, color: color.sand }}
        lines={[n]}
      />
      <MaskText start={8} style={{ marginTop: 18 }} lines={[<span style={{ ...eyebrowStyle, fontSize: 32, color: color.blue300 }}>{label}</span>]} />
    </div>
  );
}

const right = { position: 'absolute', left: 620, right: SAFE, top: 330 } as const;

function BeatCheck() {
  return (
    <AbsoluteFill>
      <BeatLabel n="01" label="Cek" />
      <div style={right}>
        <SpecRows
          mode="type"
          start={14}
          every={34}
          charFrames={1.2}
          fontSize={44}
          rows={[
            { k: 'PROSESOR', v: 'Intel Core i5-7200U' },
            { k: 'RAM', v: '4 GB' },
            { k: 'PENYIMPANAN', v: '500 GB HDD' },
            { k: 'TPM', v: '2.0' },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
}

function BeatDecide() {
  return (
    <AbsoluteFill>
      <BeatLabel n="02" label="Putuskan" />
      <div style={right}>
        <Sequence durationInFrames={58} layout="none">
          <Stamp at={12} borderColor={color.blue300} fontSize={96}>
            SIAP NAIK
          </Stamp>
        </Sequence>
        <Sequence from={58} layout="none">
          <Stamp at={0} borderColor={color.rust} fontSize={96}>
            PINDAH JALUR
          </Stamp>
          <MaskText
            start={46}
            style={{ marginTop: 56 }}
            lineStyle={{ fontFamily: font.mono, fontSize: 64, color: color.sand }}
            lines={['→ Linux Mint']}
          />
        </Sequence>
      </div>
    </AbsoluteFill>
  );
}

function BeatMove() {
  return (
    <AbsoluteFill>
      <BeatLabel n="03" label="Pindah" />
      <div style={right}>
        <Checklist
          start={12}
          every={40}
          items={[
            { text: 'Backup data', tag: 'A' },
            { text: 'Cocokkan checksum ISO', tag: 'I' },
            { text: 'Aktifkan enkripsi & 2FA', tag: 'C' },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
}

/** S7 (1950–2490): cara kerja, tiga ketukan @180 frame. */
export function S7How() {
  return (
    <AbsoluteFill style={{ backgroundColor: color.charcoal }}>
      <GridLines />
      <AbsoluteFill style={{ padding: SAFE }}>
        <MaskText
          start={4}
          lineStyle={{ fontFamily: font.sans, fontWeight: 500, fontSize: 72, color: color.sand }}
          lines={['Cara kerjanya']}
        />
      </AbsoluteFill>
      <Sequence durationInFrames={HOW_BEAT} name="01 Cek">
        <BeatCheck />
      </Sequence>
      <Sequence from={HOW_BEAT} durationInFrames={HOW_BEAT} name="02 Putuskan">
        <BeatDecide />
      </Sequence>
      <Sequence from={HOW_BEAT * 2} durationInFrames={HOW_BEAT} name="03 Pindah">
        <BeatMove />
      </Sequence>
    </AbsoluteFill>
  );
}
