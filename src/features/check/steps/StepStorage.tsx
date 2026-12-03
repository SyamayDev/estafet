import { ChoiceGroup } from '../../../components/ui/ChoiceGroup';
import { STORAGE_OPTIONS, storageLabel, type StorageType } from '../../../lib/answers';
import type { StepProps } from './shared';

export function StepStorage({ answers, update }: StepProps) {
  const value = answers.storageGB === null ? null : String(answers.storageGB);
  return (
    <div className="space-y-10">
      <ChoiceGroup
        label="Kapasitas"
        value={value}
        onChange={(v) => update({ storageGB: v === 'unknown' ? 'unknown' : Number(v) })}
        options={[
          ...STORAGE_OPTIONS.map((gb) => ({ value: String(gb), label: storageLabel(gb) })),
          { value: 'unknown', label: 'Tidak tahu' },
        ]}
      />
      <ChoiceGroup<StorageType>
        label="Jenis"
        value={answers.storageType}
        onChange={(v) => update({ storageType: v })}
        options={[
          { value: 'ssd', label: 'SSD' },
          { value: 'hdd', label: 'HDD' },
          { value: 'emmc', label: 'eMMC (laptop murah, penyimpanan menyatu)' },
          { value: 'unknown', label: 'Tidak tahu' },
        ]}
      />
    </div>
  );
}
