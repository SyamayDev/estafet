import { color } from '../theme';

/** Tongkat estafet: bar biru miring. */
export function Baton({ x, y, width = 120, height = 18, rotate = -14 }: { x: number; y: number; width?: number; height?: number; rotate?: number }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width,
        height,
        backgroundColor: color.blue,
        borderRadius: 3,
        transform: `translate(${x}px, ${y}px) rotate(${rotate}deg)`,
      }}
    />
  );
}
