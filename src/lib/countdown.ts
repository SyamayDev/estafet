/** Batas akhir ESU gratis untuk perangkat pribadi. */
export const ESU_END = { year: 2027, month: 10, day: 12 } as const;

const DAY_MS = 86_400_000;

/** Selisih hari kalender (tanggal lokal) dari `from` ke tanggal target. Tidak pernah negatif. */
export function daysUntil(
  target: { year: number; month: number; day: number } = ESU_END,
  from: Date = new Date(),
): number {
  // Pakai UTC dari tanggal lokal supaya pergantian jam musim panas tidak menggeser hasil.
  const a = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  const b = Date.UTC(target.year, target.month - 1, target.day);
  return Math.max(0, Math.round((b - a) / DAY_MS));
}
