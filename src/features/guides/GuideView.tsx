import type { ReactNode } from 'react';
import { Button } from '../../components/ui/Button';
import { RichText } from '../../components/ui/RichText';
import { useGuideChecks } from './Checklist';
import { GuideStep } from './GuideStep';
import type { Guide } from './types';

type Props = {
  guide: Guide;
  /** Konten tambahan di bawah intro, mis. hitung mundur ESU atau pemilih distro. */
  extra?: ReactNode;
};

export function GuideView({ guide, extra }: Props) {
  const { checks, toggle, reset } = useGuideChecks(guide.slug);
  const hasChecks = guide.steps.some((s) => s.checklist || s.blocks.some((b) => b.type === 'checklist'));
  const checkedCount = Object.values(checks).filter(Boolean).length;

  return (
    <>
      <section className="border-b border-line-dark">
        <div className="container-x grid grid-cols-1 gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <p className="eyebrow text-muted-on-dark">Panduan {guide.lane}</p>
            <h1 className="h2-display mt-6 text-sand">
              {guide.title} <span className="serif-accent">{guide.accent}</span>
            </h1>
            <p className="measure mt-6 text-sand">
              <RichText text={guide.intro} />
            </p>
            {guide.topWarning && (
              <p className="measure mt-6 border-l-[3px] border-amber pl-4 text-sand">
                <span className="eyebrow-sm mb-1 block text-amber">Sebelum mulai</span>
                {guide.topWarning}
              </p>
            )}
          </div>
          <aside className="lg:col-span-5" aria-labelledby="kebutuhan">
            <div className="rounded-[6px] border border-line-dark p-5 md:p-6">
              <h2 id="kebutuhan" className="eyebrow text-muted-on-dark">
                Yang kamu butuhkan
              </h2>
              <ul className="mt-4 space-y-2 text-[15px] text-sand">
                {guide.needs.map((n) => (
                  <li key={n} className="grid grid-cols-[1.25rem_1fr]">
                    <span aria-hidden="true" className="text-blue-300">
                      —
                    </span>
                    {n}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line-dark pt-4 font-mono text-[13px] text-muted-on-dark">
                ESTIMASI WAKTU · <span className="text-sand">{guide.time}</span>
              </p>
            </div>
          </aside>
        </div>
        {extra}
      </section>

      <section className="container-x pb-16">
        <ol>
          {guide.steps.map((step, i) => (
            <GuideStep key={step.id} step={step} index={i} checks={checks} toggle={toggle} />
          ))}
        </ol>
        {hasChecks && (
          <div className="no-print mt-8 flex flex-wrap items-center gap-4">
            <p className="font-mono text-[13px] text-muted-on-dark" aria-live="polite">
              {checkedCount} butir dicentang · tersimpan di browser ini saja
            </p>
            <Button variant="text" onClick={reset}>
              Reset centang
            </Button>
          </div>
        )}
      </section>
    </>
  );
}
