import { InventoryTag } from '../../components/ui/InventoryTag';
import { ramLabel, storageLabel, storageTypeLabel, type Answers } from '../../lib/answers';
import type { PathId } from '../../lib/recommend';
import { verdictCopy, type Verdict, type VerdictResult } from '../../lib/verdict';

const stampColor: Record<Verdict, string> = {
  ready: 'border-blue-300 text-blue-300',
  'already-11': 'border-blue-300 text-blue-300',
  almost: 'border-amber text-amber',
  check: 'border-amber text-amber',
  switch: 'border-rust text-rust',
};

export function inventoryStatus(verdict: Verdict, topPath: PathId | undefined): string {
  switch (verdict) {
    case 'ready':
    case 'almost':
    case 'already-11':
      return 'DIOPER KE WINDOWS 11';
    case 'check':
      return 'MENUNGGU KONFIRMASI';
    case 'switch':
      return topPath === 'linux' ? 'DIOPER KE LINUX' : 'TIDAK JADI LIMBAH';
  }
}

type Props = { result: VerdictResult; answers: Answers; topPath: PathId | undefined };

export function VerdictHeader({ result, answers, topPath }: Props) {
  const copy = verdictCopy[result.verdict];
  const cpuText = answers.cpuUnknown || !answers.cpuText.trim() ? 'Tidak tahu' : result.cpu?.label || answers.cpuText.trim();
  const storage =
    answers.storageGB === null || answers.storageGB === 'unknown'
      ? 'Tidak tahu'
      : `${storageLabel(answers.storageGB)}${answers.storageType && answers.storageType !== 'unknown' ? ` ${storageTypeLabel[answers.storageType]}` : ''}`;

  return (
    <section className="border-b border-line-dark">
      <div className="container-x grid grid-cols-1 gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7">
          <p className="eyebrow text-muted-on-dark">Hasil pemeriksaan</p>
          <h1 className="mt-6">
            <span
              className={`inline-block -rotate-[1.5deg] rounded-[4px] border-2 px-5 py-3 font-mono text-[clamp(1.75rem,4.5vw,3.25rem)] font-medium leading-none tracking-[0.08em] ${stampColor[result.verdict]}`}
            >
              {copy.stamp}
            </span>
            <span className="h3-title mt-8 block max-w-[30ch] text-[clamp(1.5rem,2.6vw,2rem)] text-sand">
              {copy.sentence(result.count)}
            </span>
          </h1>
          {result.notes.map((n) => (
            <p key={n} className="measure mt-6 border-l-[3px] border-amber pl-4 text-[15px] text-sand">
              {n}
            </p>
          ))}
        </div>
        <div className="lg:col-span-5 lg:pt-10">
          <InventoryTag
            className="max-w-md"
            title="RINGKASAN"
            rows={[
              { label: 'Prosesor', value: cpuText },
              { label: 'RAM', value: answers.ramGB === null ? 'Tidak tahu' : ramLabel(answers.ramGB) },
              { label: 'Penyimpanan', value: storage },
              { label: 'Status', value: inventoryStatus(result.verdict, topPath) },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
