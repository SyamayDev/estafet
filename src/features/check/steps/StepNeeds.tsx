import { ChoiceGroup } from '../../../components/ui/ChoiceGroup';
import { useLabel, type Skill, type UseId } from '../../../lib/answers';
import type { StepProps } from './shared';

const USES: UseId[] = ['office', 'design', 'windows-only', 'gaming', 'coding'];

export function StepNeeds({ answers, update }: StepProps) {
  return (
    <div className="space-y-10">
      <ChoiceGroup<UseId>
        multiple
        label="Pilih semua yang sesuai."
        layout="list"
        value={answers.uses}
        onChange={(v) => update({ uses: v })}
        options={USES.map((value) => ({ value, label: useLabel[value] }))}
      />
      <ChoiceGroup<Skill>
        label="Seberapa nyaman kamu mengutak-atik komputer?"
        value={answers.skill}
        onChange={(v) => update({ skill: v })}
        options={[
          { value: 'pemula', label: 'Pemula' },
          { value: 'lumayan', label: 'Lumayan' },
          { value: 'mahir', label: 'Mahir' },
        ]}
      />
      <ChoiceGroup<'ya' | 'tidak'>
        label="Mau tampilan yang semirip mungkin dengan Windows?"
        value={answers.windowsLook}
        onChange={(v) => update({ windowsLook: v })}
        options={[
          { value: 'ya', label: 'Ya' },
          { value: 'tidak', label: 'Tidak masalah' },
        ]}
      />
    </div>
  );
}
