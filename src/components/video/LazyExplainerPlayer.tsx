import { lazy, Suspense, useState } from 'react';
import { durationLabel } from '../../video/timing';
import { Icon } from '../ui/Icon';

// Remotion (player + komposisi) baru dimuat setelah tombol putar ditekan,
// jadi tidak pernah masuk chunk awal landing page.
const ExplainerPlayer = lazy(() => import('./ExplainerPlayer'));

/** Poster statis HTML yang meniru frame S1: tanggal mono + tombol putar + durasi. */
function Poster({ onPlay, loading = false }: { onPlay?: () => void; loading?: boolean }) {
  return (
    <button
      type="button"
      onClick={onPlay}
      disabled={loading}
      aria-label={loading ? 'Memuat video' : `Putar video penjelasan, durasi ${durationLabel()}`}
      className="group relative flex aspect-video w-full flex-col items-start justify-between overflow-hidden bg-charcoal p-[5%] text-left"
    >
      <span className="eyebrow text-muted-on-dark">Estafet · Video penjelasan</span>
      <span className="font-mono text-[clamp(2.5rem,11vw,9.5rem)] font-medium leading-none tabular tracking-[-0.02em] text-sand">
        14.10.2025
      </span>
      <span className="flex w-full items-end justify-between gap-6">
        <span className="max-w-[40ch] text-[clamp(0.85rem,1.6vw,1.15rem)] text-muted-on-dark">
          Hari itu, Windows 10 berhenti menerima update keamanan gratis.
        </span>
        <span className="flex shrink-0 items-center gap-3">
          <span className="font-mono text-[14px] text-sand">{loading ? 'memuat…' : durationLabel()}</span>
          <span className="flex h-14 w-14 items-center justify-center rounded-[4px] bg-blue-600 text-white transition-colors duration-150 group-hover:bg-blue-700 md:h-16 md:w-16">
            <Icon name="play" size={26} />
          </span>
        </span>
      </span>
    </button>
  );
}

export function LazyExplainerPlayer() {
  const [play, setPlay] = useState(false);
  if (!play) return <Poster onPlay={() => setPlay(true)} />;
  return (
    <Suspense fallback={<Poster loading />}>
      <ExplainerPlayer />
    </Suspense>
  );
}
