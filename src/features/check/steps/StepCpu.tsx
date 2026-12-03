import { useId } from 'react';
import { Button } from '../../../components/ui/Button';
import { cpuReadout, parseCpu } from '../../../lib/cpu';
import type { StepProps } from './shared';

export function StepCpu({ answers, update }: StepProps) {
  const inputId = useId();
  const readoutId = useId();
  const text = answers.cpuText;
  const info = text.trim() ? parseCpu(text) : null;

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor={inputId} className="mb-3 block text-[15px] font-medium text-sand">
          Teks prosesor dari baris "Processor"
        </label>
        <input
          id={inputId}
          type="text"
          autoComplete="off"
          spellCheck={false}
          maxLength={200}
          value={text}
          onChange={(e) => update({ cpuText: e.target.value, cpuUnknown: false })}
          placeholder="contoh: Intel Core i5-7200U atau AMD Ryzen 5 3500U"
          aria-describedby={readoutId}
          className="w-full rounded-[4px] border border-line-dark bg-charcoal-950 px-4 py-3.5 font-mono text-[15px] text-sand placeholder:text-muted-on-dark hover:border-muted-on-dark focus-visible:border-blue-300"
        />
        <p
          id={readoutId}
          aria-live="polite"
          className={`mt-3 min-h-6 font-mono text-[14px] ${
            info?.status === 'uncertain' ? 'text-amber' : info?.status === 'unrecognized' ? 'text-muted-on-dark' : 'text-blue-300'
          }`}
        >
          {answers.cpuUnknown ? 'Ditandai: tidak tahu. Kamu bisa lanjut.' : info ? cpuReadout(info) : ''}
        </p>
      </div>

      <Button
        variant="outline"
        onClick={() => update({ cpuUnknown: true, cpuText: '' })}
        aria-label="Aku tidak menemukannya (tandai prosesor sebagai tidak tahu)"
      >
        Aku tidak menemukannya
      </Button>
    </div>
  );
}
