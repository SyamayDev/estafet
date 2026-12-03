import { ExternalLink } from '../../components/ui/ExternalLink';
import { Icon } from '../../components/ui/Icon';
import { links } from '../../data/links';
import type { HealthCheck } from '../../lib/answers';

type Props = { value: HealthCheck | null; onChange: (v: HealthCheck | null) => void };

/** Blok PC Health Check untuk putusan "check" (Bagian 12.3). */
export function HealthCheckBlock({ value, onChange }: Props) {
  const choice = (v: HealthCheck, label: string) => (
    <button
      type="button"
      aria-pressed={value === v}
      onClick={() => onChange(value === v ? null : v)}
      className={`inline-flex items-center gap-2 rounded-[4px] border px-4 py-3 text-[15px] font-medium transition-colors duration-150 ${
        value === v ? 'border-blue bg-charcoal-800 text-sand' : 'border-line-dark text-sand hover:bg-charcoal-800'
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex h-4 w-4 items-center justify-center rounded-full border ${
          value === v ? 'border-blue bg-blue text-white' : 'border-muted-on-dark'
        }`}
      >
        {value === v && <Icon name="check" size={12} strokeWidth={2.25} />}
      </span>
      {label}
    </button>
  );

  return (
    <section aria-labelledby="pchc" className="container-x pb-4">
      <div className="rounded-[6px] border border-amber/70 bg-charcoal-950 p-5 md:p-8">
        <p className="eyebrow text-amber">Perlu dipastikan</p>
        <h2 id="pchc" className="h3-title mt-3 text-sand">
          Satu langkah lagi: jalankan pemeriksa resmi Microsoft.
        </h2>
        <ol className="mt-6 space-y-3 text-[15px] text-sand">
          <li className="grid grid-cols-[2rem_1fr]">
            <span className="font-mono text-blue-300">01</span>
            <span>
              Unduh PC Health Check dari{' '}
              <ExternalLink href={links.pcHealthCheck} className="text-link text-blue-300">
                tautan resmi Microsoft
              </ExternalLink>
              .
            </span>
          </li>
          <li className="grid grid-cols-[2rem_1fr]">
            <span className="font-mono text-blue-300">02</span>
            <span>Buka aplikasinya.</span>
          </li>
          <li className="grid grid-cols-[2rem_1fr]">
            <span className="font-mono text-blue-300">03</span>
            <span>
              Klik <strong className="font-semibold">Check now</strong> di bagian Windows 11.
            </span>
          </li>
        </ol>
        <p className="mt-6 text-[15px] text-muted-on-dark">Apa kata PC Health Check?</p>
        <div className="no-print mt-3 flex flex-wrap gap-3">
          {choice('pass', 'Hasilnya: bisa naik')}
          {choice('fail', 'Hasilnya: tidak bisa')}
        </div>
        {value && (
          <p role="status" className="mt-4 text-[14px] text-muted-on-dark">
            Putusan di atas sudah dihitung ulang dengan jawaban ini. Tekan lagi untuk membatalkan.
          </p>
        )}
      </div>
    </section>
  );
}
