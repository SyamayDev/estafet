import { InfoPopover } from './Term';

export type CiaLetter = 'C' | 'I' | 'A';

export const ciaInfo: Record<CiaLetter, { name: string; text: string }> = {
  C: { name: 'Kerahasiaan (Confidentiality)', text: 'Langkah ini menjaga supaya datamu hanya terbaca oleh yang berhak.' },
  I: { name: 'Integritas (Integrity)', text: 'Langkah ini menjaga supaya data dan sistem tidak diubah tanpa izin.' },
  A: { name: 'Ketersediaan (Availability)', text: 'Langkah ini menjaga supaya data dan laptop tetap bisa dipakai saat kamu butuh.' },
};

/** Tag mono [C]/[I]/[A] dengan penjelasan CIA Triad. */
export function CiaTag({ letter }: { letter: CiaLetter }) {
  return (
    <InfoPopover
      trigger={`[${letter}]`}
      label={ciaInfo[letter].name}
      ariaLabel={`${letter}: ${ciaInfo[letter].name}. Tampilkan penjelasan`}
      buttonClassName="cia-tag"
    >
      {ciaInfo[letter].text}
    </InfoPopover>
  );
}
