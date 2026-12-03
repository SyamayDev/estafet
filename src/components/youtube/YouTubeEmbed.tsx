import { useState } from 'react';
import videos from '../../data/videos.json';
import { extractYouTubeId } from '../../lib/youtube';
import { ExternalLink } from '../ui/ExternalLink';
import { Icon } from '../ui/Icon';

export type VideoKey = keyof typeof videos;

type VideoEntry = { url: string; title: string; channel: string; duration: string; searchHint: string };

/**
 * Facade YouTube: sebelum diklik tidak ada satu pun request ke Google (tanpa thumbnail i.ytimg.com).
 * Setelah diklik baru memuat iframe youtube-nocookie.com.
 * Slot kosong: kotak putus-putus di development, tidak dirender di production.
 */
export function YouTubeEmbed({ videoKey }: { videoKey: VideoKey }) {
  const v: VideoEntry = videos[videoKey];
  const id = extractYouTubeId(v.url);
  const [playing, setPlaying] = useState(false);

  if (!id) {
    if (!import.meta.env.DEV) return null;
    return (
      <div className="no-print rounded-[6px] border border-dashed border-muted-on-dark px-4 py-3 font-mono text-[13px] text-muted-on-dark">
        Slot video "{videoKey}" belum diisi — cari: {v.searchHint}
      </div>
    );
  }

  const title = v.title || 'Video tutorial';
  const watchUrl = `https://www.youtube.com/watch?v=${id}`;

  return (
    <figure className="no-print">
      <div className="relative aspect-video w-full overflow-hidden rounded-[6px] border border-line-dark bg-charcoal-950">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex h-full w-full flex-col justify-between p-5 text-left md:p-7"
            aria-label={`Putar video: ${title}`}
          >
            <span className="eyebrow text-muted-on-dark">Video tutorial</span>
            <span className="block">
              <span className="h3-title block max-w-[32ch] text-sand">{title}</span>
              <span className="mt-2 block font-mono text-[13px] text-muted-on-dark">
                {[v.channel, v.duration].filter(Boolean).join(' · ')}
              </span>
            </span>
            <span className="flex items-end justify-between gap-4">
              <span className="max-w-[36ch] text-[13px] text-muted-on-dark">
                Video dimuat dari YouTube setelah kamu menekan putar.
              </span>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[4px] bg-blue-600 text-white transition-colors duration-150 group-hover:bg-blue-700">
                <Icon name="play" size={20} />
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-[13px]">
        <ExternalLink href={watchUrl} className="text-link text-muted-on-dark" label={`Buka di YouTube: ${title}`}>
          Buka di YouTube
        </ExternalLink>
      </figcaption>
    </figure>
  );
}
