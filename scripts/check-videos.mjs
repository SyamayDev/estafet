// Mencetak slot video YouTube yang masih kosong atau ID-nya tidak valid.
// Hanya informasi: exit code selalu 0.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const file = join(here, '..', 'src', 'data', 'videos.json');
const ID_RE = /^[A-Za-z0-9_-]{11}$/;

// Versi ringkas dari src/lib/youtube.ts → extractYouTubeId.
function extractId(input) {
  if (!input) return null;
  const raw = String(input).trim();
  if (ID_RE.test(raw)) return raw;
  let url;
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\.|^m\./, '').toLowerCase();
  let id = null;
  if (host === 'youtu.be') id = url.pathname.split('/')[1] ?? null;
  else if (host === 'youtube.com' || host === 'music.youtube.com') {
    if (url.pathname === '/watch') id = url.searchParams.get('v');
    else id = url.pathname.match(/^\/(?:shorts|embed|live)\/([^/?#]+)/)?.[1] ?? null;
  } else if (host === 'youtube-nocookie.com') {
    id = url.pathname.match(/^\/embed\/([^/?#]+)/)?.[1] ?? null;
  }
  return id && ID_RE.test(id) ? id : null;
}

const videos = JSON.parse(readFileSync(file, 'utf8'));
const entries = Object.entries(videos);
let empty = 0;
let invalid = 0;

console.log(`Memeriksa ${entries.length} slot video di src/data/videos.json\n`);
for (const [key, v] of entries) {
  if (!v.url) {
    empty += 1;
    console.log(`  KOSONG       ${key.padEnd(16)} cari: ${v.searchHint}`);
  } else if (!extractId(v.url)) {
    invalid += 1;
    console.log(`  TIDAK VALID  ${key.padEnd(16)} ${v.url}`);
  } else {
    console.log(`  OK           ${key.padEnd(16)} ${extractId(v.url)}${v.title ? ` · ${v.title}` : ''}`);
  }
}
console.log(`\nRingkasan: ${entries.length - empty - invalid} terisi, ${empty} kosong, ${invalid} tidak valid.`);
process.exit(0);
