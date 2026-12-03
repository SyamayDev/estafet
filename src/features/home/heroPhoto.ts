// Foto hero opsional. Dideteksi saat build lewat import.meta.glob, bukan lewat request yang gagal di runtime.
// Tambahkan public/images/hero-ewaste.avif (atau .webp/.jpg) beserta kreditnya di site.ts → photoCredits.
const found = import.meta.glob('/public/images/hero-ewaste.{avif,webp,jpg}');

const order = ['avif', 'webp', 'jpg'];

/** URL publik foto hero, atau null kalau tidak ada. */
export const heroPhotoUrl: string | null =
  Object.keys(found)
    .sort((a, b) => order.indexOf(a.split('.').pop() ?? '') - order.indexOf(b.split('.').pop() ?? ''))
    .map((path) => path.replace(/^\/public/, ''))[0] ?? null;
