import type { CiaLetter } from '../../components/ui/CiaTag';
import type { VideoKey } from '../../components/youtube/YouTubeEmbed';

export type LinkItem = { label: string; href: string; internal?: boolean };

export type Block =
  | { type: 'p'; text: string }
  | { type: 'note'; text: string }
  | { type: 'code'; code: string; explain: { part: string; meaning: string }[] }
  | { type: 'table'; caption: string; head: string[]; rows: string[][]; note?: string }
  | { type: 'list'; items: string[] }
  | { type: 'checklist'; items: { id: string; text: string; cia?: CiaLetter }[] }
  | { type: 'options'; items: { title: string; text: string; cia?: CiaLetter }[] }
  | { type: 'action'; kind: 'ics' | 'recheck-firmware' }
  | { type: 'links'; items: LinkItem[] };

export type GuideStep = {
  id: string;
  title: string;
  cia?: CiaLetter[];
  warning?: string;
  /** Langkah bisa dicentang "selesai" (disimpan di localStorage). */
  checklist?: boolean;
  videoKey?: VideoKey;
  blocks: Block[];
};

export type GuideSlug = 'windows-11' | 'siapkan-firmware' | 'linux' | 'esu' | 'oper';

export type Guide = {
  slug: GuideSlug;
  /** Nomor panduan untuk eyebrow & lintasan. */
  lane: string;
  title: string;
  /** Satu frasa serif italic di judul. */
  accent: string;
  intro: string;
  needs: string[];
  time: string;
  topWarning?: string;
  steps: GuideStep[];
  metaTitle: string;
  metaDescription: string;
};
