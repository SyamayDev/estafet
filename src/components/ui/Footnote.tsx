import { sourceById } from '../../data/sources';

type Props = { n: number[]; tone?: 'dark' | 'sand' };

/** Nomor catatan kaki superscript yang menuju daftar sumber di footer (#sumber). */
export function Footnote({ n, tone = 'dark' }: Props) {
  const color = tone === 'dark' ? 'text-blue-300' : 'text-blue-700';
  return (
    <sup className="ml-0.5 font-mono text-[0.6em] font-medium">
      {n.map((num, i) => (
        <span key={num}>
          {i > 0 && ','}
          <a
            href={`#sumber-${num}`}
            className={`${color} no-underline hover:underline hover:underline-offset-2`}
            aria-label={`Sumber ${num}: ${sourceById(num).publisher}`}
          >
            {num}
          </a>
        </span>
      ))}
    </sup>
  );
}
