import { AbsoluteFill } from 'remotion';
import { MaskText } from '../parts/MaskText';
import { Strike } from '../parts/Strike';
import { color, font, SAFE } from '../theme';

function Panel({ tag, title, text, start, strikeAt }: { tag: string; title: string; text: string; start: number; strikeAt: number }) {
  return (
    <div style={{ flex: 1, border: `2px solid ${color.lineDark}`, borderRadius: 8, padding: 56, position: 'relative' }}>
      <MaskText
        start={start}
        lines={[
          <span style={{ fontFamily: font.mono, fontSize: 28, color: color.mutedOnDark, letterSpacing: '0.12em' }}>
            PILIHAN {tag}
          </span>,
          <span style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 64, color: color.sand, lineHeight: 1.1 }}>
            {title}
          </span>,
          <span style={{ fontFamily: font.sans, fontSize: 40, color: color.mutedOnDark, lineHeight: 1.3 }}>{text}</span>,
        ]}
        stagger={5}
        lineStyle={{ marginBottom: 18 }}
      />
      <Strike start={strikeAt} top="52%" />
    </div>
  );
}

/** S3 (390–690): dua pilihan yang biasanya ditawarkan, dicoret satu per satu. */
export function S3Fork() {
  return (
    <AbsoluteFill style={{ backgroundColor: color.charcoal, padding: SAFE }}>
      <MaskText
        start={6}
        lineStyle={{ fontFamily: font.sans, fontWeight: 500, fontSize: 64, color: color.sand }}
        lines={['Pilihan yang biasanya ditawarkan:']}
      />
      <div style={{ display: 'flex', gap: 48, marginTop: 64 }}>
        <Panel tag="A" title="Beli laptop baru" text="Mahal, dan laptop lama jadi limbah." start={28} strikeAt={120} />
        <Panel tag="B" title="Tetap pakai tanpa update" text="Gratis, tapi makin rawan diserang." start={40} strikeAt={152} />
      </div>
      <MaskText
        start={196}
        style={{ position: 'absolute', left: SAFE, bottom: SAFE + 10 }}
        lineStyle={{ fontFamily: font.serif, fontStyle: 'italic', fontSize: 92, color: color.rust, lineHeight: 1.05 }}
        lines={['Dua-duanya merugikan.']}
      />
    </AbsoluteFill>
  );
}
