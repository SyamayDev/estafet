import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Button } from '../../components/ui/Button';
import { Icon } from '../../components/ui/Icon';
import { STEP_COUNT } from './wizardStore';

export type HelpContent = {
  /** Judul ringkas panel; default "Di mana aku melihatnya?". */
  title?: string;
  body: ReactNode;
  /** Catatan label Windows; default tampil. */
  windowsNote?: boolean;
};

type WizardShellProps = {
  step: number;
  isSummary: boolean;
  title: ReactNode;
  help?: HelpContent;
  children: ReactNode;
  error: string | null;
  onBack: () => void;
  onNext: () => void;
  /** Dipanggil saat Enter ditekan di input/chip; mengembalikan true kalau ditangani. */
  onEnter: () => boolean;
  footer?: ReactNode;
};

/** Progres berupa lintasan: 8 segmen; selesai = sand, aktif = biru, sisanya line-dark. */
function ProgressLane({ step, isSummary }: { step: number; isSummary: boolean }) {
  return (
    <div>
      <p className="eyebrow text-muted-on-dark" aria-live="polite">
        {isSummary ? 'RINGKASAN' : `ETAPE ${step + 1} / ${STEP_COUNT}`}
      </p>
      <div
        className="mt-3 grid grid-cols-8 gap-1.5"
        role="progressbar"
        aria-label="Kemajuan pemeriksaan"
        aria-valuemin={0}
        aria-valuemax={STEP_COUNT}
        aria-valuenow={isSummary ? STEP_COUNT : step + 1}
      >
        {Array.from({ length: STEP_COUNT }, (_, i) => {
          const done = isSummary || i < step;
          const active = !isSummary && i === step;
          return (
            <span
              key={i}
              className={`block h-[3px] ${done ? 'bg-sand' : active ? 'bg-blue' : 'bg-line-dark'}`}
            />
          );
        })}
      </div>
    </div>
  );
}

function useIsDesktop(): boolean {
  const [desktop] = useState(() => {
    try {
      return window.matchMedia('(min-width: 1024px)').matches;
    } catch {
      return true;
    }
  });
  return desktop;
}

export function WizardShell({
  step,
  isSummary,
  title,
  help,
  children,
  error,
  onBack,
  onNext,
  onEnter,
  footer,
}: WizardShellProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  const isDesktop = useIsDesktop();
  const [helpOpen, setHelpOpen] = useState(isDesktop);

  // Fokus pindah ke judul langkah setiap kali berganti langkah.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, isSummary]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Enter' || e.shiftKey || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target as HTMLElement;
    const role = t.getAttribute('role');
    const isField = t.tagName === 'INPUT' && (t as HTMLInputElement).type === 'text';
    if (isField || role === 'radio' || role === 'checkbox' || t === headingRef.current) {
      if (onEnter()) e.preventDefault();
    }
  };

  return (
    <div className="container-x section-y !pt-12 md:!pt-16" onKeyDown={onKeyDown}>
      <ProgressLane step={step} isSummary={isSummary} />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="h2-display text-sand outline-none focus-visible:outline-2"
          >
            {title}
          </h1>
          <div className="mt-8">{children}</div>

          <p aria-live="polite" className="mt-6 min-h-6 text-[15px] text-amber">
            {error}
          </p>

          {!isSummary && (
            <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-line-dark pt-6">
              {step > 0 && (
                <Button variant="text" onClick={onBack}>
                  Kembali
                </Button>
              )}
              <Button onClick={onNext} icon="arrow-right" className="ml-auto sm:ml-0">
                Lanjut
              </Button>
            </div>
          )}
          {footer}
        </div>

        {help && (
          <aside className="lg:col-span-5" aria-label="Bantuan">
            <details
              open={helpOpen}
              onToggle={(e) => setHelpOpen(e.currentTarget.open)}
              className="group rounded-[6px] border border-line-dark bg-charcoal-950"
            >
              <summary className="flex items-center justify-between gap-3 px-5 py-4 text-[15px] font-medium text-sand">
                {help.title ?? 'Di mana aku melihatnya?'}
                <Icon name="chevron-down" className="shrink-0 transition-transform duration-150 group-open:rotate-180" />
              </summary>
              <div className="space-y-5 border-t border-line-dark px-5 py-5 text-[15px] leading-relaxed text-sand">
                {help.body}
                {help.windowsNote !== false && (
                  <p className="text-[14px] text-muted-on-dark">
                    Label bisa sedikit berbeda tergantung bahasa Windows-mu.
                  </p>
                )}
              </div>
            </details>
          </aside>
        )}
      </div>
    </div>
  );
}
