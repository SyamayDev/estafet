// Ilustrasi garis laptop yang "dibongkar" (exploded view) dengan callout ke label spesifikasi.
// Stroke sand 1.25px di atas charcoal, satu callout biru (TPM).

const SAND = '#D8CBB3';
const MUTED = '#A39882';
const BLUE = '#2F6BFF';
const BLUE_TEXT = '#6E97FF';

// Proyeksi isometrik sederhana: x ke kanan-bawah, z ke kiri-bawah, y ke atas.
const COS = Math.cos(Math.PI / 6);
const SIN = Math.sin(Math.PI / 6);
const OX = 320;
const OY = 0;

function iso(x: number, z: number, y: number): [number, number] {
  return [OX + (x - z) * COS, OY + (x + z) * SIN - y];
}

function quad(x0: number, z0: number, w: number, d: number, y: number): string {
  const pts = [iso(x0, z0, y), iso(x0 + w, z0, y), iso(x0 + w, z0 + d, y), iso(x0, z0 + d, y)];
  return `M${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L')} Z`;
}

/** Kotak tipis (tutup + sisi depan) untuk komponen di papan. */
function slab(x0: number, z0: number, w: number, d: number, y: number, h: number): string {
  const top = quad(x0, z0, w, d, y + h);
  const a = iso(x0 + w, z0, y + h);
  const b = iso(x0 + w, z0 + d, y + h);
  const c = iso(x0, z0 + d, y + h);
  const a2 = iso(x0 + w, z0, y);
  const b2 = iso(x0 + w, z0 + d, y);
  const c2 = iso(x0, z0 + d, y);
  const f = (p: [number, number]) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
  return `${top} M${f(a)} L${f(a2)} L${f(b2)} L${f(c2)} L${f(c)} M${f(b)} L${f(b2)}`;
}

type Callout = { label: string; sub: string; from: [number, number]; to: [number, number]; blue?: boolean; align: 'left' | 'right' };

export function HeroIllustration() {
  const W = 280;
  const D = 180;
  // Ketinggian tiap lapisan (dibongkar ke atas).
  const yBase = -330;
  const yBoard = -250;
  const yDeck = -150;
  const yLid = -40;

  // Komponen di papan.
  const cpu = { x: 110, z: 55, w: 46, d: 46 };
  const ram = { x: 190, z: 35, w: 20, d: 100 };
  const ram2 = { x: 218, z: 35, w: 20, d: 100 };
  const ssd = { x: 35, z: 110, w: 84, d: 38 };
  const tpm = { x: 62, z: 35, w: 20, d: 20 };

  const center = (c: { x: number; z: number; w: number; d: number }, y: number) =>
    iso(c.x + c.w / 2, c.z + c.d / 2, y + 8);

  const callouts: Callout[] = [
    { label: 'CPU', sub: 'ada di daftar resmi', from: center(cpu, yBoard), to: [624, 52], align: 'right' },
    { label: 'RAM', sub: '4 GB atau lebih', from: center(ram2, yBoard), to: [624, 540], align: 'right' },
    { label: 'SSD', sub: '64 GB atau lebih', from: center(ssd, yBoard), to: [16, 540], align: 'left' },
    { label: 'TPM 2.0', sub: 'chip keamanan', from: center(tpm, yBoard), to: [16, 72], blue: true, align: 'left' },
  ];

  // Sudut-sudut untuk garis bantu vertikal antar-lapisan.
  const corners: [number, number][] = [
    [0, 0],
    [W, 0],
    [W, D],
    [0, D],
  ];

  return (
    <svg
      viewBox="0 0 640 600"
      role="img"
      aria-labelledby="ilustrasi-judul"
      className="h-auto w-full"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <title id="ilustrasi-judul">
        Ilustrasi garis laptop yang dibongkar: layar, papan ketik, papan sirkuit berisi CPU, RAM, SSD, dan TPM, serta
        casing bawah.
      </title>

      {/* Garis bantu vertikal (exploded view) */}
      <g stroke={MUTED} strokeWidth={0.75} strokeDasharray="2 5" opacity={0.6}>
        {corners.map(([x, z]) => {
          const a = iso(x, z, yLid);
          const b = iso(x, z, yBase);
          return <line key={`${x}-${z}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />;
        })}
      </g>

      <g stroke={SAND} strokeWidth={1.25}>
        {/* Casing bawah */}
        <path d={slab(0, 0, W, D, yBase, 10)} />
        {/* Papan sirkuit */}
        <path d={quad(10, 10, W - 20, D - 20, yBoard)} />
        <path d={slab(cpu.x, cpu.z, cpu.w, cpu.d, yBoard, 8)} />
        <path d={quad(cpu.x + 12, cpu.z + 12, cpu.w - 24, cpu.d - 24, yBoard + 8)} />
        <path d={slab(ram.x, ram.z, ram.w, ram.d, yBoard, 5)} />
        <path d={slab(ram2.x, ram2.z, ram2.w, ram2.d, yBoard, 5)} />
        <path d={slab(ssd.x, ssd.z, ssd.w, ssd.d, yBoard, 5)} />
        {/* Jalur sirkuit */}
        <g strokeWidth={0.75} opacity={0.7}>
          <path d={`M${iso(cpu.x, cpu.z + 25, yBoard)} L${iso(tpm.x + tpm.w, cpu.z + 25, yBoard)}`} />
          <path d={`M${iso(cpu.x + cpu.w, cpu.z + 20, yBoard)} L${iso(ram.x, cpu.z + 20, yBoard)}`} />
          <path d={`M${iso(cpu.x + 20, cpu.z + cpu.d, yBoard)} L${iso(cpu.x + 20, ssd.z, yBoard)}`} />
        </g>
        {/* Dek papan ketik */}
        <path d={slab(0, 0, W, D, yDeck, 8)} />
        <g strokeWidth={0.75} opacity={0.75}>
          {Array.from({ length: 4 }, (_, r) =>
            Array.from({ length: 10 }, (_, c) => (
              <path key={`${r}-${c}`} d={quad(20 + c * 24, 18 + r * 22, 18, 16, yDeck + 8)} />
            )),
          )}
          <path d={quad(95, 118, 90, 46, yDeck + 8)} />
        </g>
        {/* Layar */}
        <path d={slab(0, 0, W, D, yLid, 6)} />
        <path d={quad(14, 14, W - 28, D - 28, yLid + 6)} strokeWidth={0.75} opacity={0.75} />
      </g>

      {/* TPM: satu-satunya komponen biru */}
      <path d={slab(tpm.x, tpm.z, tpm.w, tpm.d, yBoard, 5)} stroke={BLUE} strokeWidth={1.5} />

      {/* Callout */}
      {callouts.map((c) => {
        const color = c.blue ? BLUE : SAND;
        const textColor = c.blue ? BLUE_TEXT : SAND;
        // Garis penunjuk: mendatar di bawah label, lalu menyerong ke komponen.
        const elbowX = c.align === 'right' ? c.to[0] - 150 : c.to[0] + 150;
        return (
          <g key={c.label}>
            <path
              d={`M${c.to[0]},${c.to[1]} L${elbowX},${c.to[1]} L${c.from[0]},${c.from[1]}`}
              stroke={color}
              strokeWidth={c.blue ? 1.25 : 0.9}
            />
            <circle cx={c.from[0]} cy={c.from[1]} r={2.5} fill={color} />
            <text
              x={c.to[0]}
              y={c.to[1] - 8}
              textAnchor={c.align === 'right' ? 'end' : 'start'}
              fill={textColor}
              style={{ font: '500 12px "IBM Plex Mono", monospace', letterSpacing: '0.12em' }}
            >
              {c.label}
            </text>
            <text
              x={c.to[0]}
              y={c.to[1] + 16}
              textAnchor={c.align === 'right' ? 'end' : 'start'}
              fill={MUTED}
              style={{ font: '400 11px "IBM Plex Mono", monospace' }}
            >
              {c.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
