import { Link } from 'react-router';
import { Button } from '../../components/ui/Button';
import { CiaTag } from '../../components/ui/CiaTag';
import { ExternalLink } from '../../components/ui/ExternalLink';
import { RichText } from '../../components/ui/RichText';
import { YouTubeEmbed } from '../../components/youtube/YouTubeEmbed';
import { downloadEsuReminder } from '../../lib/ics';
import { CheckRow, Checklist, type Checks } from './Checklist';
import type { Block, GuideStep as Step } from './types';

function BlockView({ block, stepId, checks, toggle }: { block: Block; stepId: string; checks: Checks; toggle: (id: string) => void }) {
  switch (block.type) {
    case 'p':
      return (
        <p className="measure text-sand">
          <RichText text={block.text} />
        </p>
      );
    case 'note':
      return (
        <p className="measure text-[15px] text-muted-on-dark">
          <RichText text={block.text} />
        </p>
      );
    case 'list':
      return (
        <ol className="measure space-y-2">
          {block.items.map((item, i) => (
            <li key={item} className="grid grid-cols-[2rem_1fr]">
              <span className="font-mono tabular text-blue-300">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-sand">
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ol>
      );
    case 'code':
      return (
        <div className="rounded-[6px] border border-line-dark bg-charcoal-950">
          <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[14px] text-blue-300">
            <code>{block.code}</code>
          </pre>
          <dl className="space-y-1.5 border-t border-line-dark px-4 py-3.5 text-[14.5px]">
            {block.explain.map((e) => (
              <div key={e.part} className="grid gap-x-4 md:grid-cols-[minmax(0,16rem)_1fr]">
                <dt className="break-all font-mono text-sand">{e.part}</dt>
                <dd className="text-muted-on-dark">{e.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
      );
    case 'table':
      return (
        <div className="overflow-x-auto">
          <table className="w-full max-w-2xl border-collapse text-left text-[15px]">
            <caption className="eyebrow-sm mb-2 text-left text-muted-on-dark">{block.caption}</caption>
            <thead>
              <tr className="border-b border-line-dark">
                {block.head.map((h) => (
                  <th key={h} scope="col" className="eyebrow-sm py-2 pr-6 font-medium text-muted-on-dark">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join('|')} className="border-b border-line-dark">
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={cell} scope="row" className="py-2.5 pr-6 font-medium text-sand">
                        {cell}
                      </th>
                    ) : (
                      <td key={cell} className="py-2.5 font-mono text-[14px] text-sand">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {block.note && <p className="mt-2 text-[14px] text-muted-on-dark">{block.note}</p>}
        </div>
      );
    case 'checklist':
      return <Checklist stepId={stepId} items={block.items} checks={checks} toggle={toggle} />;
    case 'options':
      return (
        <div className="divide-y divide-line-dark rounded-[6px] border border-line-dark">
          {block.items.map((o) => (
            <div key={o.title} className="p-4 md:p-5">
              <p className="flex flex-wrap items-center gap-2 font-medium text-sand">
                {o.cia && <CiaTag letter={o.cia} />}
                {o.title}
              </p>
              <p className="measure mt-1.5 text-[15.5px] text-sand">
                <RichText text={o.text} />
              </p>
            </div>
          ))}
        </div>
      );
    case 'links':
      return (
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {block.items.map((l) => (
            <li key={l.href + l.label}>
              {l.internal ? (
                <Link to={l.href} className="text-link text-blue-300">
                  {l.label}
                </Link>
              ) : (
                <ExternalLink href={l.href} className="text-link text-blue-300">
                  {l.label}
                </ExternalLink>
              )}
            </li>
          ))}
        </ul>
      );
    case 'action':
      return block.kind === 'ics' ? (
        <Button variant="outline" onClick={downloadEsuReminder} icon="arrow-right">
          Unduh pengingat kalender (.ics)
        </Button>
      ) : (
        <Button to="/cek?ulang=firmware" icon="arrow-right">
          Cek ulang di Estafet
        </Button>
      );
  }
}

type Props = { step: Step; index: number; checks: Checks; toggle: (id: string) => void };

export function GuideStep({ step, index, checks, toggle }: Props) {
  return (
    <li
      id={step.id}
      className="print-break-avoid grid scroll-mt-6 grid-cols-[2.75rem_1fr] gap-x-4 border-b border-line-dark py-10 md:grid-cols-[6rem_1fr] md:gap-x-8"
    >
      <span className="font-mono text-[28px] leading-none tabular text-muted-on-dark md:text-[40px]">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="min-w-0 space-y-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h2 className="h3-title text-sand">{step.title}</h2>
          {step.cia?.map((c) => <CiaTag key={c} letter={c} />)}
        </div>

        {step.warning && (
          <p className="measure border-l-[3px] border-amber pl-4 text-sand">
            <span className="eyebrow-sm mb-1 block text-amber">Perhatian</span>
            {step.warning}
          </p>
        )}

        {step.blocks.map((b, i) => (
          <BlockView key={i} block={b} stepId={step.id} checks={checks} toggle={toggle} />
        ))}

        {step.videoKey && <YouTubeEmbed videoKey={step.videoKey} />}

        {step.checklist && (
          <div className="border-t border-line-dark pt-4">
            <CheckRow
              id={`${step.id}:selesai`}
              checked={!!checks[`${step.id}:selesai`]}
              onToggle={() => toggle(`${step.id}:selesai`)}
              text="Sudah kulakukan"
            />
          </div>
        )}
      </div>
    </li>
  );
}
