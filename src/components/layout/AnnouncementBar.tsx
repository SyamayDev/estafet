import { Link } from 'react-router';

/** Bar pengumuman biru. Seluruh bar adalah tautan ke /panduan/esu. */
export function AnnouncementBar() {
  return (
    <Link
      to="/panduan/esu"
      data-surface="blue"
      className="no-print group block bg-blue-600 text-white transition-colors duration-150 hover:bg-blue-700"
    >
      <span className="container-x flex min-h-9 items-center py-2 text-[15px] font-semibold leading-snug">
        <span>
          <span className="font-mono tracking-[0.08em]">BARU</span>
          <span aria-hidden="true"> · </span>
          ESU gratis Windows 10 untuk perangkat pribadi diperpanjang sampai 12 Oktober 2027{' '}
          <span aria-hidden="true">→</span>{' '}
          <span className="underline decoration-1 underline-offset-[3px] group-hover:underline-offset-4">
            Apa artinya untuk laptopmu
          </span>
        </span>
      </span>
    </Link>
  );
}
