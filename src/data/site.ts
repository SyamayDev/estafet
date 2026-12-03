export type PhotoCredit = { file: string; author: string; source: string; license: string };

export const site = {
  name: 'Estafet',
  slogan: 'Pass the baton, keep it on.',
  closingLine: 'Another lap, not the scrap.',
  url: 'https://estafet.vercel.app', // TODO(tim): ganti dengan URL final setelah deploy
  course: 'Pengantar Ilmu Komputer',
  group: 'Kelompok 6',
  // Nama saja; NIM sengaja tidak ditampilkan di situs publik (privasi).
  members: [
    'Gilbert Kindly Maribur Panggabean',
    'Syahril Maimubdy',
    'Zafran Ali Ihsan Nasution',
    'Sabitha Sarah',
    'Askar Rasyid HA',
    'Glen Neal',
    'El Nino Vincitore',
    'M Faizul Khairi R',
  ] as string[],
  institution: 'Program Studi S1 Ilmu Komputer, Fakultas Ilmu Komputer dan Teknologi Informasi, Universitas Sumatera Utara',
  photoCredits: [] as PhotoCredit[],
  checkedAt: '3 Desember 2026',
} as const;

/** Field kosong dirender sebagai "—", bukan teks contoh. */
export function orDash(value: string | null | undefined): string {
  return value && value.trim().length > 0 ? value : '—';
}

/** URL situs tanpa skema, untuk tampilan mono. */
export function displayUrl(url: string = site.url): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}
