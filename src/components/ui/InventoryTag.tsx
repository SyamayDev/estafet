export type InventoryRow = { label: string; value: string };

type InventoryTagProps = {
  title: string;
  /** Baris ringkasan perangkat, mis. "Laptop 2017 · Core i5-7200U · RAM 4 GB · HDD". */
  summary?: string;
  rows: InventoryRow[];
  className?: string;
};

/**
 * Label inventaris pusat daur ulang: kertas sand, teks mono, lubang tali di kanan atas.
 * Titik penuntun (leader) dibuat dengan border dotted supaya tetap rapi di semua lebar.
 */
export function InventoryTag({ title, summary, rows, className = '' }: InventoryTagProps) {
  return (
    <div
      data-surface="sand"
      className={`relative rounded-[6px] border border-line-light bg-sand-50 px-4 py-3.5 font-mono text-[12.5px] leading-relaxed text-charcoal ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="eyebrow-sm whitespace-nowrap">{title}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-charcoal/60" />
        {/* Lubang tali: lingkaran berisi warna latar di belakang label. */}
        <span aria-hidden="true" className="block h-3.5 w-3.5 shrink-0 rounded-full border border-charcoal bg-charcoal" />
      </div>
      {summary && <p className="mt-2 text-muted-on-sand">{summary}</p>}
      <dl className="mt-2 space-y-0.5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline gap-2">
            <dt className="whitespace-nowrap">{row.label}</dt>
            <span aria-hidden="true" className="min-w-4 flex-1 translate-y-[-3px] border-b border-dotted border-charcoal/70" />
            <dd className="text-right font-medium tracking-[0.02em]">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
