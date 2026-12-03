import { ChoiceGroup } from '../../../components/ui/ChoiceGroup';
import { systemTypeLabel, type SystemType } from '../../../lib/answers';
import type { StepProps } from './shared';

const ORDER: SystemType[] = ['x64-64', 'x64-32', 'x86-32', 'arm', 'unknown'];

export function StepSystemType({ answers, update }: StepProps) {
  return (
    <ChoiceGroup<SystemType>
      label="System type"
      hideLabel
      layout="list"
      value={answers.systemType}
      onChange={(v) => update({ systemType: v, systemTypeAuto: false })}
      options={ORDER.map((value) => ({
        value,
        label: value === 'unknown' ? 'Tidak tahu' : <span className="font-mono text-[14px]">{systemTypeLabel[value]}</span>,
        hint:
          value === 'x64-64' && answers.systemTypeAuto && answers.systemType === 'x64-64'
            ? 'terbaca otomatis — ubah kalau berbeda'
            : undefined,
      }))}
    />
  );
}
