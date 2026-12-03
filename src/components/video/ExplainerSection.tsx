import { durationLabel, FPS, HEIGHT, WIDTH } from '../../video/timing';
import { Reveal } from '../ui/Reveal';
import { LazyExplainerPlayer } from './LazyExplainerPlayer';
import { Transcript } from './Transcript';

// MP4 hasil `npm run video:render`, dideteksi saat build.
const mp4 = Object.keys(import.meta.glob('/public/video/estafet-explainer.mp4'))[0]?.replace(/^\/public/, '') ?? null;

export function ExplainerSection() {
  return (
    <section id="video" aria-labelledby="video-judul" className="scroll-mt-4 bg-charcoal-950 section-y">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow text-muted-on-dark">Video · {durationLabel()}</p>
          <h2 id="video-judul" className="h2-display mt-6 max-w-[20ch] text-sand">
            Sembilan puluh detik untuk paham <span className="serif-accent">kenapa ini penting.</span>
          </h2>
        </Reveal>
        <Reveal index={1} className="mt-12">
          <p className="mb-3 font-mono text-[12px] tracking-[0.08em] text-muted-on-dark">
            ESTAFET_EXPLAINER.MP4 — {WIDTH}×{HEIGHT} — {FPS}FPS
          </p>
          <div className="overflow-hidden rounded-[6px] border border-line-dark">
            <LazyExplainerPlayer />
          </div>
          {mp4 && (
            <p className="mt-3 text-[14px]">
              <a href={mp4} download className="text-link text-blue-300">
                Unduh MP4
              </a>
            </p>
          )}
          <Transcript />
        </Reveal>
      </div>
    </section>
  );
}
