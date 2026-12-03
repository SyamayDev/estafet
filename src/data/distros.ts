import { links } from './links';

export type DistroId = 'mint-cinnamon' | 'mint-xfce' | 'zorin-core' | 'zorin-lite' | 'ubuntu';

export type Distro = {
  id: DistroId;
  name: string;
  /** Keluarga distro untuk penyaringan syarat disk. */
  family: 'mint' | 'zorin' | 'ubuntu';
  /** Syarat minimum yang dipakai untuk penyaringan. */
  minRamGB: number;
  minDiskGB: number;
  /** Teks syarat untuk UI. */
  requirements: string;
  reason: string;
  downloadUrl: string;
  extraUrl?: { label: string; href: string };
  videoKey: 'installMint' | 'installZorin' | 'installUbuntu';
};

// Syarat minimum dicek 3 Desember 2026. Jangan menulis nomor versi Mint/Zorin di UI.
export const distros: Record<DistroId, Distro> = {
  'mint-cinnamon': {
    id: 'mint-cinnamon',
    name: 'Linux Mint (Cinnamon)',
    family: 'mint',
    minRamGB: 2,
    minDiskGB: 20,
    requirements: 'RAM 2 GB (disarankan 4 GB) · disk 20 GB (disarankan 100 GB) · 64-bit',
    reason: 'Edisi utama, komunitas besar, ramah pemula.',
    downloadUrl: links.mintDownload,
    videoKey: 'installMint',
  },
  'mint-xfce': {
    id: 'mint-xfce',
    name: 'Linux Mint (Xfce)',
    family: 'mint',
    minRamGB: 2,
    minDiskGB: 20,
    requirements: 'RAM 2 GB (disarankan 4 GB) · disk 20 GB (disarankan 100 GB) · 64-bit',
    reason: 'Lebih ringan untuk laptop tua atau HDD.',
    downloadUrl: links.mintDownload,
    videoKey: 'installMint',
  },
  'zorin-core': {
    id: 'zorin-core',
    name: 'Zorin OS (Core)',
    family: 'zorin',
    minRamGB: 2,
    minDiskGB: 15,
    requirements: 'CPU 1 GHz dual-core 64-bit · RAM 2 GB · disk 15 GB',
    reason: 'Tampilan bisa dibuat mirip Windows.',
    downloadUrl: links.zorinDownload,
    extraUrl: { label: 'Syarat sistem Zorin OS', href: links.zorinRequirements },
    videoKey: 'installZorin',
  },
  'zorin-lite': {
    id: 'zorin-lite',
    name: 'Zorin OS (Lite)',
    family: 'zorin',
    minRamGB: 2,
    minDiskGB: 15,
    requirements: 'CPU 1 GHz dual-core 64-bit · RAM 2 GB · disk 15 GB',
    reason: 'Berbasis Xfce. Seri 18 adalah Lite terakhir; didukung setidaknya sampai Juni 2029.',
    downloadUrl: links.zorinDownload,
    extraUrl: { label: 'Cara mendapatkan Zorin OS Lite', href: links.zorinLite },
    videoKey: 'installZorin',
  },
  ubuntu: {
    id: 'ubuntu',
    name: 'Ubuntu 26.04 LTS',
    family: 'ubuntu',
    minRamGB: 6,
    minDiskGB: 25,
    requirements: 'CPU 2 GHz dual-core · RAM 6 GB · disk 25 GB',
    reason: 'Syarat RAM naik dari 4 GB ke 6 GB di 26.04.',
    downloadUrl: links.ubuntuDownload,
    videoKey: 'installUbuntu',
  },
};

export const distroIds = Object.keys(distros) as DistroId[];

export function isDistroId(value: string | null | undefined): value is DistroId {
  return value !== null && value !== undefined && value in distros;
}
