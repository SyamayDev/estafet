import { ChoiceGroup } from '../../../components/ui/ChoiceGroup';
import { RAM_OPTIONS, ramLabel } from '../../../lib/answers';
import type { StepProps } from './shared';

export function StepRam({ answers, update, detected }: StepProps) {
  const value = answers.ramGB === null ? null : String(answers.ramGB);
  const approx = answers.forThisDevice === 'yes' ? detected?.approxRamGB ?? null : null;

  return (
    <div className="space-y-4">
      <ChoiceGroup
        label="Kapasitas RAM"
        hideLabel
        value={value}
        onChange={(v) => update({ ramGB: v === 'unknown' ? 'unknown' : Number(v) })}
        options={[
          ...RAM_OPTIONS.map((gb) => ({ value: String(gb), label: ramLabel(gb) })),
          { value: 'unknown', label: 'Tidak tahu' },
        ]}
      />
      {approx !== null && (
        <p className="font-mono text-[14px] text-blue-300">
          {approx >= 8 ? 'Browser memperkirakan 8 GB atau lebih' : `Browser memperkirakan sekitar ${approx} GB`}
        </p>
      )}
    </div>
  );
}
