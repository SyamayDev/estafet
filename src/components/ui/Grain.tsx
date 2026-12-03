// Grain statis dari SVG feTurbulence (data URI). Mati saat cetak lewat [data-grain].
const NOISE_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'>` +
      `<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/>` +
      `<feColorMatrix type='saturate' values='0'/></filter>` +
      `<rect width='100%' height='100%' filter='url(#n)'/></svg>`,
  );

type GrainProps = {
  /** dark = overlay fixed seluruh layar; sand = overlay absolut di section kertas. */
  tone?: 'dark' | 'sand';
};

export function Grain({ tone = 'dark' }: GrainProps) {
  const isSand = tone === 'sand';
  return (
    <div
      aria-hidden="true"
      data-grain=""
      style={{
        position: isSand ? 'absolute' : 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: isSand ? 0 : 60,
        backgroundImage: `url("${NOISE_SVG}")`,
        backgroundRepeat: 'repeat',
        opacity: isSand ? 0.08 : 0.06,
        mixBlendMode: isSand ? 'multiply' : 'normal',
      }}
    />
  );
}
