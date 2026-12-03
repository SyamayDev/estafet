import { Link } from 'react-router';
import { StatusTag } from '../../components/ui/StatusTag';
import {
  biosLabel,
  ramLabel,
  secureBootLabel,
  storageLabel,
  storageTypeLabel,
  systemTypeLabel,
  tpmLabel,
  type Answers,
} from '../../lib/answers';
import { fixInfo, type Criterion, type CriterionId, type VerdictResult } from '../../lib/verdict';

export function answerText(id: CriterionId, a: Answers): string {
  switch (id) {
    case 'cpu':
      return a.cpuUnknown || !a.cpuText.trim() ? 'Tidak tahu' : a.cpuText.trim();
    case 'ram':
      return a.ramGB === null ? 'Tidak tahu' : ramLabel(a.ramGB);
    case 'storage':
      return `${a.storageGB === null ? 'Tidak tahu' : storageLabel(a.storageGB)} · ${
        a.storageType ? storageTypeLabel[a.storageType] : 'Tidak tahu'
      }`;
    case 'tpm':
      return a.tpm ? tpmLabel[a.tpm] : 'Tidak tahu';
    case 'firmware':
      return `BIOS Mode: ${a.biosMode ? biosLabel[a.biosMode] : 'Tidak tahu'} · Secure Boot State: ${
        a.secureBoot ? secureBootLabel[a.secureBoot] : 'Tidak tahu'
      }`;
    case 'systemType':
      return a.systemType ? systemTypeLabel[a.systemType] : 'Tidak tahu';
  }
}

function Explanation({ c }: { c: Criterion }) {
  return (
    <>
      {c.detail}
      {c.note && <span className="mt-1 block text-muted-on-dark">{c.note}</span>}
    </>
  );
}

export function SpecSheet({ result, answers }: { result: VerdictResult; answers: Answers }) {
  const actions = [...result.fixes, ...result.tips];
  return (
    <section aria-labelledby="lembar-spek" className="container-x py-14 md:py-20">
      <p className="eyebrow text-muted-on-dark">01 — Lembar spesifikasi</p>
      <h2 id="lembar-spek" className="h3-title mt-4 text-sand">
        Jawabanmu dibandingkan dengan syarat resmi Windows 11
      </h2>

      {/* Desktop: tabel */}
      <div className="mt-8 hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-[15px]">
          <thead>
            <tr className="border-b border-line-dark">
              {['Kriteria', 'Jawabanmu', 'Syarat', 'Status', 'Penjelasan'].map((h) => (
                <th key={h} scope="col" className="eyebrow-sm py-3 pr-5 font-medium text-muted-on-dark">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {result.criteria.map((c) => (
              <tr key={c.id} className="print-break-avoid border-b border-line-dark align-top">
                <th scope="row" className="py-4 pr-5 font-medium text-sand">
                  {c.title}
                </th>
                <td className="max-w-[16rem] break-words py-4 pr-5 font-mono text-[13.5px] text-sand">
                  {answerText(c.id, answers)}
                </td>
                <td className="max-w-[12rem] py-4 pr-5 font-mono text-[13.5px] text-muted-on-dark">{c.requirement}</td>
                <td className="py-4 pr-5">
                  <StatusTag status={c.status} />
                </td>
                <td className="py-4 text-[14.5px] leading-relaxed text-sand">
                  <Explanation c={c} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: daftar */}
      <ul className="mt-8 space-y-0 md:hidden">
        {result.criteria.map((c) => (
          <li key={c.id} className="print-break-avoid border-b border-line-dark py-5 first:border-t">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-medium text-sand">{c.title}</h3>
              <StatusTag status={c.status} />
            </div>
            <dl className="mt-3 space-y-2 text-[14px]">
              <div>
                <dt className="eyebrow-sm text-muted-on-dark">Jawabanmu</dt>
                <dd className="break-words font-mono text-sand">{answerText(c.id, answers)}</dd>
              </div>
              <div>
                <dt className="eyebrow-sm text-muted-on-dark">Syarat</dt>
                <dd className="font-mono text-muted-on-dark">{c.requirement}</dd>
              </div>
            </dl>
            <p className="mt-3 text-[15px] leading-relaxed text-sand">
              <Explanation c={c} />
            </p>
          </li>
        ))}
      </ul>

      {actions.length > 0 && (
        <div className="mt-10 rounded-[6px] border border-line-dark p-5 md:p-6">
          <h3 className="eyebrow text-muted-on-dark">
            {result.fixes.length > 0 ? 'Yang perlu diubah' : 'Saran tambahan'}
          </h3>
          <ol className="mt-4 space-y-3">
            {actions.map((f, i) => (
              <li key={f} className="grid grid-cols-[2rem_1fr] text-[15px]">
                <span className="font-mono tabular text-blue-300">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-sand">
                  {fixInfo[f].title}
                  {result.tips.includes(f) && !result.fixes.includes(f) && (
                    <span className="text-muted-on-dark"> (disarankan, tidak wajib)</span>
                  )}
                  {fixInfo[f].to && (
                    <>
                      {' · '}
                      <Link to={fixInfo[f].to} className="text-link text-blue-300">
                        Lihat caranya
                      </Link>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
