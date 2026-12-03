import type { ReactNode } from 'react';
import type { TermId } from '../../data/terms';
import { Term } from './Term';

// Markup ringan untuk teks konten:
//   {{term:iso|ISO}}  → <Term id="iso">ISO</Term>
//   `kode`            → <code>
//   **tebal**         → <strong>
const TOKEN = /(\{\{term:([a-z-]+)\|([^}]+)\}\}|`([^`]+)`|\*\*([^*]+)\*\*)/g;

export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(TOKEN)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push(text.slice(last, idx));
    if (m[2] && m[3]) {
      out.push(
        <Term key={key++} id={m[2] as TermId}>
          {m[3]}
        </Term>,
      );
    } else if (m[4]) {
      out.push(
        <code key={key++} className="rounded-[3px] bg-charcoal-800 px-1 py-px text-[0.9em] text-sand">
          {m[4]}
        </code>,
      );
    } else if (m[5]) {
      out.push(
        <strong key={key++} className="font-semibold">
          {m[5]}
        </strong>,
      );
    }
    last = idx + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
