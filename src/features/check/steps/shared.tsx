import type { ReactNode } from 'react';
import type { Answers } from '../../../lib/answers';
import type { AutoDetect } from '../../../lib/detect';

export type StepProps = {
  answers: Answers;
  update: (patch: Partial<Answers>) => void;
  detected: AutoDetect | null;
};

/** Tombol keyboard bergaya mono. */
export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded-[4px] border border-line-dark bg-charcoal-800 px-1.5 py-0.5 font-mono text-[13px] text-sand">
      {children}
    </kbd>
  );
}

/** Daftar langkah bernomor untuk panel bantuan. */
export function HelpSteps({ steps }: { steps: ReactNode[] }) {
  return (
    <ol className="space-y-2.5">
      {steps.map((s, i) => (
        <li key={i} className="grid grid-cols-[1.75rem_1fr]">
          <span className="font-mono tabular text-blue-300">{String(i + 1).padStart(2, '0')}</span>
          <span>{s}</span>
        </li>
      ))}
    </ol>
  );
}

export const definite = (v: AutoDetect['windowsVersion'] | undefined): v is '10' | '11' | 'older' =>
  v === '10' || v === '11' || v === 'older';

/** Pertanyaan tambahan versi Windows muncul dari HP, untuk laptop lain, atau kalau versi tak terbaca. */
export function needsWindowsQuestion(a: Answers, d: AutoDetect | null): boolean {
  if (a.forThisDevice === 'no') return true;
  if (a.forThisDevice !== 'yes') return false;
  return !d || d.isMobile || !definite(d.windowsVersion);
}

/** Baris msinfo32 dari spesifikasi (Bagian 9.2, langkah 2). */
export const MSINFO_ROWS = [
  { k: 'OS Name', v: 'Microsoft Windows 10 Home' },
  { k: 'System Type', v: 'x64-based PC' },
  {
    k: 'Processor',
    v: 'Intel(R) Core(TM) i5-7200U CPU @ 2.50GHz, 2701 Mhz, 2 Core(s), 4 Logical Processor(s)',
  },
  { k: 'BIOS Mode', v: 'UEFI' },
  { k: 'Secure Boot State', v: 'On' },
  { k: 'Installed Physical Memory (RAM)', v: '4.00 GB' },
];

export const msinfoRows = (highlight: string[]) =>
  MSINFO_ROWS.map((r) => ({ ...r, highlight: highlight.includes(r.k) }));
