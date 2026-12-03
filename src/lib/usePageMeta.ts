import { useEffect } from 'react';

const SUFFIX = ' — Estafet';

/** Mengatur <title> dan meta description berbahasa Indonesia untuk tiap halaman. */
export function usePageMeta(title: string, description: string, options: { raw?: boolean } = {}) {
  useEffect(() => {
    document.title = options.raw ? title : `${title}${SUFFIX}`;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [title, description, options.raw]);
}
