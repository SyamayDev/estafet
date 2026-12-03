const ID_RE = /^[A-Za-z0-9_-]{11}$/;

/**
 * Mengambil ID video dari ID polos atau URL youtube.com/watch?v=, youtu.be/,
 * youtube.com/shorts/, youtube.com/embed/, youtube-nocookie.com/embed/.
 */
export function extractYouTubeId(input: string | null | undefined): string | null {
  if (!input) return null;
  const raw = input.trim();
  if (ID_RE.test(raw)) return raw;

  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\.|^m\./, '').toLowerCase();
  let candidate: string | null = null;

  if (host === 'youtu.be') {
    candidate = url.pathname.split('/')[1] ?? null;
  } else if (host === 'youtube.com' || host === 'music.youtube.com') {
    if (url.pathname === '/watch') candidate = url.searchParams.get('v');
    else {
      const m = url.pathname.match(/^\/(?:shorts|embed|live)\/([^/?#]+)/);
      candidate = m ? m[1] : null;
    }
  } else if (host === 'youtube-nocookie.com') {
    const m = url.pathname.match(/^\/embed\/([^/?#]+)/);
    candidate = m ? m[1] : null;
  }

  return candidate && ID_RE.test(candidate) ? candidate : null;
}
