import type { ReactNode } from 'react';
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from 'remotion';
import { MaskText } from '../parts/MaskText';
import { Stamp } from '../parts/Stamp';
import { Wipe } from '../parts/Wipe';
import { CIA_TIMING } from '../timing';
import { color, EASE_IN_OUT, EASE_OUT, eyebrowStyle, font, SAFE, serifAccent } from '../theme';

const panel = {
  position: 'absolute',
  right: SAFE,
  top: 300,
  width: 820,
  border: `2px solid ${color.lineDark}`,
  borderRadius: 8,
  backgroundColor: color.charcoal950,
  overflow: 'hidden',
} as const;

function PanelHeader({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        borderBottom: `2px solid ${color.lineDark}`,
        backgroundColor: color.charcoal800,
        padding: '18px 28px',
        fontFamily: font.mono,
        fontSize: 26,
        color: color.mutedOnDark,
      }}
    >
      {children}
    </div>
  );
}

/** Judul pilar: huruf besar serif + nama + makna. */
function PillarTitle({ letter, name, meaning }: { letter: string; name: string; meaning: string }) {
  return (
    <div style={{ position: 'absolute', left: SAFE, top: SAFE, width: 820 }}>
      <MaskText
        start={4}
        lines={[<span style={{ ...serifAccent, fontSize: 220, lineHeight: 0.9, color: color.blue300 }}>{letter}</span>]}
      />
      <MaskText
        start={12}
        style={{ marginTop: 24 }}
        lineStyle={{ fontFamily: font.sans, fontWeight: 500, fontSize: 60, lineHeight: 1.12, color: color.sand }}
        lines={[name]}
      />
      <MaskText
        start={20}
        style={{ marginTop: 20 }}
        lineStyle={{ fontFamily: font.sans, fontSize: 44, lineHeight: 1.25, color: color.sand }}
        lines={[meaning]}
      />
    </div>
  );
}

function Risk({ start, text }: { start: number; text: ReactNode }) {
  return (
    <MaskText
      start={start}
      style={{ position: 'absolute', left: SAFE, bottom: SAFE, width: 820 }}
      lineStyle={{ fontFamily: font.sans, fontSize: 36, lineHeight: 1.35, color: color.mutedOnDark }}
      lines={[text]}
    />
  );
}

function Intro() {
  return (
    <AbsoluteFill style={{ backgroundColor: color.charcoal, padding: SAFE }}>
      <MaskText
        start={6}
        lineStyle={{ fontFamily: font.sans, fontWeight: 500, fontSize: 72, color: color.sand }}
        lines={['Kenapa laptop tanpa update berbahaya?']}
      />
      <MaskText
        start={46}
        style={{ marginTop: 40 }}
        lineStyle={{ fontFamily: font.sans, fontSize: 48, color: color.mutedOnDark }}
        lines={['Keamanan informasi punya tiga pilar:']}
      />
      <div style={{ display: 'flex', gap: 56, marginTop: 40 }}>
        {['C', '·', 'I', '·', 'A'].map((l, i) => (
          <MaskText
            key={i}
            start={64 + i * 4}
            lineStyle={{ ...serifAccent, fontSize: 260, lineHeight: 1, color: l === '·' ? color.mutedOnDark : color.sand }}
            lines={[l]}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
}

/** C: baris dokumen buram yang "terbaca" lewat sorotan lubang kunci. */
function Confidentiality() {
  const frame = useCurrentFrame();
  const lines = [
    ['catatan_penting.txt', ''],
    ['Password email', 'raka2017!'],
    ['Password Wi-Fi', 'kosmawar88'],
    ['Draf skripsi', 'bab-3-final.docx'],
    ['Foto KTP', 'ktp_raka.jpg'],
  ];
  const cx = interpolate(frame, [30, 160], [170, 560], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IN_OUT });
  const cy = interpolate(frame, [30, 160], [62, 266], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_IN_OUT });
  const appear = interpolate(frame, [18, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const body = (
    <div style={{ padding: '28px 36px', fontFamily: font.mono, fontSize: 34, lineHeight: 2, color: color.sand }}>
      {lines.slice(1).map(([k, v]) => (
        <div key={k} style={{ display: 'grid', gridTemplateColumns: '330px 1fr' }}>
          <span style={{ color: color.mutedOnDark }}>{k}</span>
          <span>{v}</span>
        </div>
      ))}
    </div>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: color.charcoal }}>
      <PillarTitle letter="C" name="Confidentiality — Kerahasiaan" meaning="Hanya yang berhak boleh membaca datamu." />
      <div style={{ ...panel, opacity: appear }}>
        <PanelHeader>{lines[0][0]}</PanelHeader>
        <div style={{ position: 'relative' }}>
          <div style={{ filter: 'blur(11px)', opacity: 0.8 }}>{body}</div>
          <div style={{ position: 'absolute', inset: 0, clipPath: `circle(100px at ${cx}px ${cy}px)` }}>{body}</div>
          <svg style={{ position: 'absolute', inset: 0 }} width={820} height={330}>
            <circle cx={cx} cy={cy} r={100} fill="none" stroke={color.blue} strokeWidth={4} />
          </svg>
        </div>
      </div>
      <Risk start={110} text="Celah yang tidak ditambal bisa membuat file dan password-mu terbaca orang lain." />
    </AbsoluteFill>
  );
}

/** I: nomor rekening yang digitnya berganti diam-diam. */
function Integrity() {
  const frame = useCurrentFrame();
  const from = '1234 5678';
  const to = '9876 5432';
  const appear = interpolate(frame, [18, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  let digitIndex = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: color.charcoal }}>
      <PillarTitle letter="I" name="Integrity — Integritas" meaning="Data tidak boleh diubah diam-diam." />
      <div style={{ ...panel, opacity: appear }}>
        <PanelHeader>Transfer</PanelHeader>
        <div style={{ padding: '44px 36px' }}>
          <div style={{ fontFamily: font.sans, fontSize: 34, color: color.mutedOnDark }}>No. rekening tujuan:</div>
          <div style={{ marginTop: 18, fontFamily: font.mono, fontSize: 96, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>
            {from.split('').map((ch, i) => {
              if (ch === ' ') return <span key={i}> </span>;
              const changeAt = 56 + digitIndex * 10;
              digitIndex += 1;
              const changed = frame >= changeAt;
              const y = interpolate(frame, [changeAt, changeAt + 6], [-24, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: EASE_OUT,
              });
              return (
                <span
                  key={i}
                  style={{
                    display: 'inline-block',
                    color: changed ? color.rust : color.sand,
                    transform: changed ? `translateY(${y}px)` : undefined,
                  }}
                >
                  {changed ? to[i] : ch}
                </span>
              );
            })}
          </div>
        </div>
      </div>
      <Risk start={150} text="Contohnya: nomor rekening tujuan transfer yang ditukar." />
    </AbsoluteFill>
  );
}

/** A: progress bar macet di 37%, lalu stempel file terkunci. */
function Availability() {
  const frame = useCurrentFrame();
  const pct = interpolate(frame, [30, 80], [0, 37], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE_OUT });
  const appear = interpolate(frame, [18, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ backgroundColor: color.charcoal }}>
      <PillarTitle letter="A" name="Availability — Ketersediaan" meaning="Data dan laptop harus bisa dipakai saat dibutuhkan." />
      <div style={{ ...panel, opacity: appear }}>
        <PanelHeader>Membuka skripsi.docx</PanelHeader>
        <div style={{ padding: '56px 36px' }}>
          <div style={{ height: 28, border: `2px solid ${color.lineDark}`, borderRadius: 4 }}>
            <div style={{ height: '100%', width: `${pct}%`, backgroundColor: color.sand }} />
          </div>
          <div style={{ marginTop: 22, fontFamily: font.mono, fontSize: 40, color: color.sand, fontVariantNumeric: 'tabular-nums' }}>
            {Math.round(pct)}%
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', right: SAFE + 40, top: 700 }}>
        <Stamp at={112} borderColor={color.rust} fontSize={64} rotate={-4}>
          <div>FILE TERKUNCI</div>
          <div style={{ fontSize: 30, letterSpacing: '0.04em', marginTop: 14 }}>bayar tebusan untuk membuka</div>
        </Stamp>
      </div>
      <Risk start={130} text="Ransomware bisa mengunci file, termasuk skripsimu." />
    </AbsoluteFill>
  );
}

/** S5 (990–1710): CIA Triad. Intro 120 frame, lalu C/I/A masing-masing 200 frame. */
export function S5Cia() {
  const { intro, part } = CIA_TIMING;
  return (
    <AbsoluteFill style={{ backgroundColor: color.charcoal }}>
      <Sequence durationInFrames={intro} name="Intro">
        <Intro />
        <Wipe />
      </Sequence>
      <Sequence from={intro} durationInFrames={part} name="C">
        <Confidentiality />
      </Sequence>
      <Sequence from={intro + part} durationInFrames={part} name="I">
        <Integrity />
      </Sequence>
      <Sequence from={intro + part * 2} durationInFrames={part} name="A">
        <Availability />
      </Sequence>
      <div style={{ ...eyebrowStyle, position: 'absolute', right: SAFE, top: SAFE }}>CIA Triad</div>
    </AbsoluteFill>
  );
}
