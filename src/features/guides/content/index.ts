import { distros, type Distro } from '../../../data/distros';
import type { Guide, GuideSlug } from '../types';
import { esuGuide } from './esu';
import { firmwareGuide } from './firmware';
import { linuxGuide } from './linux';
import { operGuide } from './oper';
import { windows11Guide } from './windows11';

export const GUIDE_SLUGS: GuideSlug[] = ['windows-11', 'siapkan-firmware', 'linux', 'esu', 'oper'];

export function isGuideSlug(s: string | undefined): s is GuideSlug {
  return !!s && (GUIDE_SLUGS as string[]).includes(s);
}

export function getGuide(slug: GuideSlug, distro: Distro = distros['mint-cinnamon']): Guide {
  switch (slug) {
    case 'windows-11':
      return windows11Guide;
    case 'siapkan-firmware':
      return firmwareGuide;
    case 'linux':
      return linuxGuide(distro);
    case 'esu':
      return esuGuide;
    case 'oper':
      return operGuide;
  }
}

/** Ringkasan untuk daftar panduan. */
export const guideSummaries: Record<GuideSlug, string> = {
  'windows-11': 'Upgrade resmi dan gratis untuk laptop yang memenuhi syarat, lalu daftar periksa keamanan setelahnya.',
  'siapkan-firmware': 'Aktifkan TPM, nyalakan Secure Boot, dan ubah mode Legacy ke UEFI.',
  linux: 'Backup, unduh ISO resmi, cocokkan checksum, buat flashdisk, coba, lalu instal.',
  esu: 'Daftar perpanjangan update keamanan Windows 10 sampai 12 Oktober 2027, plus pengingat kalender.',
  oper: 'Hapus data dengan benar sebelum laptop dioper, didonasikan, atau didaur ulang.',
};
