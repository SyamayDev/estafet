/** Glyph tongkat estafet (bar biru miring 12×3px) + wordmark ESTAFET. */
export function BatonGlyph({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-[3px] w-3 bg-blue ${className}`}
      style={{ transform: 'rotate(-24deg)' }}
    />
  );
}

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <BatonGlyph />
      <span className="font-mono text-[15px] font-medium tracking-[0.2em]">ESTAFET</span>
    </span>
  );
}
