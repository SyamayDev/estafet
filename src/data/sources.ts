import { links } from './links';

export type Source = {
  /** Nomor catatan kaki di landing page. */
  n: number;
  publisher: string;
  claim: string;
  url: string;
};

// Sumber angka di landing page. Nomor = catatan kaki.
export const sources: Source[] = [
  {
    n: 1,
    publisher: 'US PIRG',
    claim: 'Perkiraan hingga 400 juta komputer & temuan 43%',
    url: 'https://pirg.org/articles/r-i-p-windows-10-and-hundreds-of-millions-of-pcs-that-depended-on-it/',
  },
  {
    n: 2,
    publisher: 'ITPro (Canalys)',
    claim: 'Perkiraan 240 juta perangkat',
    url: 'https://www.itpro.com/software/windows/windows-10-end-of-life-could-prompt-torrent-of-e-waste-as-240-million-devices-set-for-scrapheap',
  },
  {
    n: 3,
    publisher: 'ExtremeTech via Yahoo',
    claim: '1,54 miliar kg e-waste',
    url: 'https://tech.yahoo.com/computing/articles/loss-windows-10-support-could-170044769.html',
  },
  {
    n: 4,
    publisher: 'Microsoft',
    claim: 'Program ESU konsumen (diperpanjang sampai 12 Oktober 2027)',
    url: links.esuSupport,
  },
  {
    n: 5,
    publisher: 'heise',
    claim: 'Penghematan ±15 juta euro Schleswig-Holstein',
    url: 'https://heise.de/-11105459',
  },
  {
    n: 6,
    publisher: 'Irish Times',
    claim: 'Kendala migrasi email Schleswig-Holstein',
    url: 'https://www.irishtimes.com/business/2026/04/04/inside-the-german-state-trying-to-break-free-from-microsoft/',
  },
  {
    n: 7,
    publisher: 'End of 10',
    claim: 'Kampanye migrasi ke Linux',
    url: links.endOf10,
  },
];

export function sourceById(n: number): Source {
  const found = sources.find((s) => s.n === n);
  if (!found) throw new Error(`Sumber nomor ${n} tidak ada`);
  return found;
}
