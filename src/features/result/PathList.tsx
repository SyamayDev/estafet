import { Button } from '../../components/ui/Button';
import { ExternalLink } from '../../components/ui/ExternalLink';
import type { DistroRecommendation, PathItem } from '../../lib/recommend';
import type { Verdict } from '../../lib/verdict';
import { pathContent } from './pathContent';

type Props = { paths: PathItem[]; verdict: Verdict; distros: DistroRecommendation };

/** Jalur yang disarankan, bergaya lintasan bernomor (bukan kartu identik). */
export function PathList({ paths, verdict, distros }: Props) {
  const firstDistro = distros.distros[0]?.id;
  return (
    <section aria-labelledby="jalur" className="container-x py-14 md:py-20">
      <p className="eyebrow text-muted-on-dark">02 — Jalur yang disarankan</p>
      <h2 id="jalur" className="h3-title mt-4 text-sand">
        Urutan ini disusun dari jawabanmu
      </h2>

      <ol className="mt-8 border-t border-line-dark">
        {paths.map((p, i) => {
          const c = pathContent[p.id];
          const to = p.id === 'linux' && firstDistro ? `${c.to}?distro=${firstDistro}` : c.to;
          return (
            <li key={p.id} className="print-break-avoid grid grid-cols-[3rem_1fr] gap-x-4 border-b border-line-dark py-8 md:grid-cols-[6rem_1fr_auto] md:gap-x-8">
              <span className="font-mono text-[32px] leading-none tabular text-muted-on-dark md:text-[44px]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="h3-title text-sand">{c.title}</h3>
                  {p.label && (
                    <span className="eyebrow-sm rounded-[4px] border border-amber px-2 py-1 text-amber">{p.label}</span>
                  )}
                </div>
                <p className="measure mt-3 text-sand">{c.reason(verdict)}</p>
                {p.note && <p className="measure mt-2 border-l-[3px] border-blue-300 pl-3 text-[15px] text-sand">{p.note}</p>}
                <p className="mt-3 font-mono text-[13px] text-muted-on-dark">{c.cost}</p>

                {p.id === 'linux' && (
                  <div className="mt-6">
                    {distros.reason && <p className="text-[15px] text-muted-on-dark">{distros.reason}</p>}
                    {distros.distros.length > 0 && (
                      <ul className="mt-3 divide-y divide-line-dark border-y border-line-dark">
                        {distros.distros.map((d) => (
                          <li key={d.id} className="grid gap-1 py-3 md:grid-cols-[14rem_1fr]">
                            <span className="font-medium text-sand">{d.name}</span>
                            <span className="text-[15px] text-sand">
                              {d.reason}
                              <span className="mt-1 block font-mono text-[12.5px] text-muted-on-dark">{d.requirements}</span>
                              <ExternalLink href={d.downloadUrl} className="text-link mt-1 inline-block text-[14px] text-blue-300">
                                Halaman unduhan resmi
                              </ExternalLink>
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {distros.advice.map((a) => (
                      <p key={a} className="mt-3 text-[15px] text-sand">
                        {a}
                      </p>
                    ))}
                  </div>
                )}
              </div>
              <div className="no-print col-start-2 mt-6 md:col-start-3 md:mt-0">
                <Button to={to} variant={i === 0 ? 'primary' : 'outline'} icon="arrow-right">
                  Buka panduan
                </Button>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
