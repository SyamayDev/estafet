export type MockRow = { k: string; v: string; highlight?: boolean };

type MockWindowProps = {
  title: string;
  rows: MockRow[];
  /** "table" = dua kolom seperti msinfo32; "lines" = satu baris teks per item. */
  layout?: 'table' | 'lines';
};

/** "Jendela" HTML sederhana bergaya hairline, bukan screenshot. Baris relevan disorot biru. */
export function MockWindow({ title, rows, layout = 'table' }: MockWindowProps) {
  return (
    <figure className="overflow-hidden rounded-[6px] border border-line-dark bg-charcoal-950 text-[13px]">
      <div className="flex items-center justify-between gap-3 border-b border-line-dark bg-charcoal-800 px-3 py-2">
        <figcaption className="truncate font-mono text-[12px] text-sand">{title}</figcaption>
        <div className="flex shrink-0 items-center gap-3">
          <span className="eyebrow-sm rounded-[4px] border border-line-dark px-1.5 py-0.5 text-muted-on-dark">
            Contoh
          </span>
          <span aria-hidden="true" className="flex items-center gap-1.5 text-muted-on-dark">
            <span className="block h-px w-2.5 bg-current" />
            <span className="block h-2.5 w-2.5 border border-current" />
            <span className="relative block h-2.5 w-2.5">
              <span className="absolute left-1/2 top-0 block h-full w-px -translate-x-1/2 rotate-45 bg-current" />
              <span className="absolute left-1/2 top-0 block h-full w-px -translate-x-1/2 -rotate-45 bg-current" />
            </span>
          </span>
        </div>
      </div>
      <div className="p-2 font-mono">
        {rows.map((row) => (
          <div
            key={row.k + row.v}
            className={`grid gap-x-4 rounded-[4px] px-2 py-1.5 ${
              layout === 'table' ? 'grid-cols-1 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]' : 'grid-cols-1'
            } ${row.highlight ? 'border-l-2 border-blue bg-charcoal-700 text-blue-300' : 'border-l-2 border-transparent text-muted-on-dark'}`}
          >
            {layout === 'table' ? (
              <>
                <span className={row.highlight ? 'text-blue-300' : 'text-sand'}>{row.k}</span>
                <span className="break-words">{row.v}</span>
              </>
            ) : (
              <span className="break-words">
                {row.k}
                {row.v ? `: ${row.v}` : ''}
              </span>
            )}
          </div>
        ))}
      </div>
    </figure>
  );
}
