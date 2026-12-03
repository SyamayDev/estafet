import { Link } from 'react-router';
import { Icon } from '../components/ui/Icon';
import { getGuide, GUIDE_SLUGS, guideSummaries } from '../features/guides/content';
import { usePageMeta } from '../lib/usePageMeta';

export default function GuidesIndex() {
  usePageMeta(
    'Semua panduan',
    'Lima panduan Estafet: naik ke Windows 11, siapkan firmware, pindah ke Linux, daftar ESU, serta oper atau daur ulang laptop dengan aman.',
  );
  return (
    <section className="container-x section-y">
      <p className="eyebrow text-muted-on-dark">Panduan</p>
      <h1 className="h2-display mt-6 max-w-[18ch] text-sand">
        Lima jalur, <span className="serif-accent">satu tujuan.</span>
      </h1>
      <p className="measure mt-6 text-sand">
        Tidak yakin jalur mana yang cocok? Mulai dari pemeriksaan; hasilnya akan mengurutkan panduan ini untukmu.
      </p>
      <ol className="mt-12 border-t border-line-dark">
        {GUIDE_SLUGS.map((slug) => {
          const g = getGuide(slug);
          return (
            <li key={slug} className="border-b border-line-dark">
              <Link
                to={`/panduan/${slug}`}
                className="group grid grid-cols-[3rem_1fr_auto] items-start gap-x-4 py-7 md:grid-cols-[6rem_1fr_auto] md:gap-x-8"
              >
                <span className="font-mono text-[28px] leading-none tabular text-muted-on-dark md:text-[40px]">{g.lane}</span>
                <span>
                  <span className="h3-title block text-sand group-hover:underline group-hover:underline-offset-4">
                    {g.title} {g.accent}
                  </span>
                  <span className="measure mt-2 block text-[15.5px] text-muted-on-dark">{guideSummaries[slug]}</span>
                </span>
                <Icon name="arrow-right" size={22} className="mt-1 text-blue-300" />
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
