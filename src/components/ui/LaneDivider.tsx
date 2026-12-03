type LaneDividerProps = {
  /** Nomor lintasan yang tampil di kiri, mis. "01". */
  lane: string;
  tone?: 'dark' | 'sand';
  lines?: 3 | 4;
  className?: string;
};

/** Pembatas section: garis lintasan atletik dengan nomor lintasan mono kecil. */
export function LaneDivider({ lane, tone = 'dark', lines = 4, className = '' }: LaneDividerProps) {
  const lineColor = tone === 'dark' ? 'bg-line-dark' : 'bg-line-light';
  const numColor = tone === 'dark' ? 'text-muted-on-dark' : 'text-muted-on-sand';
  return (
    <div aria-hidden="true" className={`container-x flex items-center gap-4 ${className}`}>
      <span className={`eyebrow-sm tabular ${numColor}`}>{lane}</span>
      <div className="flex flex-1 flex-col gap-2">
        {Array.from({ length: lines }, (_, i) => (
          <span key={i} className={`block h-px w-full ${lineColor}`} />
        ))}
      </div>
    </div>
  );
}
