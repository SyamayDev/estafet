import { AbsoluteFill } from 'remotion';

const NOISE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='320' height='320'>` +
      `<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' seed='7' stitchTiles='stitch'/>` +
      `<feColorMatrix type='saturate' values='0'/></filter>` +
      `<rect width='100%' height='100%' filter='url(#n)'/></svg>`,
  );

/** Grain statis 5% di atas semua adegan. */
export function Grain() {
  return (
    <AbsoluteFill
      style={{ backgroundImage: `url("${NOISE}")`, backgroundRepeat: 'repeat', opacity: 0.05, pointerEvents: 'none' }}
    />
  );
}
