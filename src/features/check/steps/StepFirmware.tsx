import { ChoiceGroup } from '../../../components/ui/ChoiceGroup';
import { Term } from '../../../components/ui/Term';
import type { BiosMode, SecureBoot } from '../../../lib/answers';
import type { StepProps } from './shared';

export function StepFirmware({ answers, update }: StepProps) {
  return (
    <div className="space-y-10">
      <ChoiceGroup<BiosMode>
        label={
          <>
            A. <span className="font-mono">BIOS Mode</span> (mode firmware: <Term id="uefi">UEFI</Term> atau Legacy)
          </>
        }
        value={answers.biosMode}
        onChange={(v) => update({ biosMode: v })}
        options={[
          { value: 'uefi', label: 'UEFI' },
          { value: 'legacy', label: 'Legacy' },
          { value: 'unknown', label: 'Tidak tahu' },
        ]}
      />
      <ChoiceGroup<SecureBoot>
        label={
          <>
            B. <span className="font-mono">Secure Boot State</span> (status Secure Boot)
          </>
        }
        value={answers.secureBoot}
        onChange={(v) => update({ secureBoot: v })}
        options={[
          { value: 'on', label: 'On' },
          { value: 'off', label: 'Off' },
          { value: 'unsupported', label: 'Unsupported' },
          { value: 'unknown', label: 'Tidak tahu' },
        ]}
      />
    </div>
  );
}
