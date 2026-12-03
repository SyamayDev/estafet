import type { CritStatus } from '../../lib/verdict';
import { Icon, type IconName } from './Icon';

const config: Record<CritStatus, { label: string; color: string; icon: IconName }> = {
  pass: { label: 'LULUS', color: 'text-blue-300 border-blue-300', icon: 'check' },
  warn: { label: 'PERHATIAN', color: 'text-amber border-amber', icon: 'minus' },
  fixable: { label: 'PERLU DIUBAH', color: 'text-amber border-amber', icon: 'minus' },
  fail: { label: 'TIDAK LULUS', color: 'text-rust border-rust', icon: 'cross' },
  unknown: { label: 'BELUM TAHU', color: 'text-amber border-amber', icon: 'question' },
};

export function statusLabel(status: CritStatus): string {
  return config[status].label;
}

/** Chip status. Hanya dipakai di atas permukaan gelap (Bagian 5.1). */
export function StatusTag({ status }: { status: CritStatus }) {
  const c = config[status];
  return (
    <span
      className={`eyebrow-sm inline-flex items-center gap-1.5 whitespace-nowrap rounded-[4px] border px-2 py-1 ${c.color}`}
    >
      <Icon name={c.icon} size={13} />
      {c.label}
    </span>
  );
}
