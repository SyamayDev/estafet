// Merender cuplikan frame video Estafet dengan Remotion (bundle sekali, banyak still).
// Pakai: node video-stills.mjs <folder-output> <frame1> <frame2> ...  (nama file: frame-<n>.jpg)
//        node video-stills.mjs --dokumentasi   (frame tengah tiap adegan → laporan/dokumentasi/video-sN.jpg)
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..', '..');

// Sama dengan src/video/timing.ts → SCENES.
const SCENES = [
  { id: 'S1Date', from: 0, duration: 150 },
  { id: 'S2Raka', from: 150, duration: 240 },
  { id: 'S3Fork', from: 390, duration: 300 },
  { id: 'S4Numbers', from: 690, duration: 300 },
  { id: 'S5Cia', from: 990, duration: 720 },
  { id: 'S6Estafet', from: 1710, duration: 240 },
  { id: 'S7How', from: 1950, duration: 540 },
  { id: 'S8Cta', from: 2490, duration: 210 },
];

const args = process.argv.slice(2);
let jobs;
if (args[0] === '--dokumentasi') {
  const out = join(root, 'laporan', 'dokumentasi');
  mkdirSync(out, { recursive: true });
  // Frame representatif di bagian tengah tiap adegan, saat animasi utamanya sudah selesai
  // (frame tepat-tengah kadang menangkap angka yang masih menghitung).
  const frames = [75, 300, 600, 900, 1460, 1900, 2220, 2660];
  jobs = frames.map((frame, i) => ({ frame, file: join(out, `video-s${i + 1}.jpg`) }));
} else {
  const out = resolve(args[0]);
  mkdirSync(out, { recursive: true });
  jobs = args.slice(1).map((f) => ({ frame: Number(f), file: join(out, `frame-${f}.jpg`) }));
}

const serveUrl = await bundle({ entryPoint: join(root, 'src', 'video', 'index.ts') });
const composition = await selectComposition({ serveUrl, id: 'EstafetExplainer', inputProps: {} });
for (const job of jobs) {
  await renderStill({
    serveUrl,
    composition,
    frame: job.frame,
    output: job.file,
    imageFormat: 'jpeg',
    jpegQuality: 85,
  });
  console.log(`frame ${job.frame} → ${job.file}`);
}
