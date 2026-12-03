import { ChoiceGroup } from '../../../components/ui/ChoiceGroup';
import type { TpmAnswer } from '../../../lib/answers';
import type { StepProps } from './shared';

export function StepTpm({ answers, update }: StepProps) {
  return (
    <ChoiceGroup<TpmAnswer>
      label="Specification Version"
      hideLabel
      layout="list"
      value={answers.tpm}
      onChange={(v) => update({ tpm: v })}
      options={[
        { value: '2.0', label: '2.0' },
        { value: '1.2', label: '1.2' },
        { value: 'not-found', label: 'Muncul tulisan "Compatible TPM cannot be found"' },
        { value: 'unknown', label: 'Tidak tahu' },
      ]}
    />
  );
}
