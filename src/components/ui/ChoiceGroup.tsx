import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from './Icon';

export type ChoiceOption<T extends string> = {
  value: T;
  label: ReactNode;
  /** Teks kecil di bawah label, mis. "terbaca otomatis — ubah kalau berbeda". */
  hint?: string;
};

type BaseProps<T extends string> = {
  label: ReactNode;
  options: ChoiceOption<T>[];
  layout?: 'chips' | 'list';
  hideLabel?: boolean;
  /** id elemen keterangan tambahan (aria-describedby). */
  describedBy?: string;
  className?: string;
};

type SingleProps<T extends string> = BaseProps<T> & {
  multiple?: false;
  value: T | null;
  onChange: (value: T) => void;
};

type MultiProps<T extends string> = BaseProps<T> & {
  multiple: true;
  value: T[];
  onChange: (value: T[]) => void;
};

export type ChoiceGroupProps<T extends string> = SingleProps<T> | MultiProps<T>;

/**
 * Chip pilihan dengan pola radio group / checkbox group (WAI-ARIA):
 * role + aria-checked, roving tabindex, panah untuk berpindah, Spasi untuk memilih.
 * Enter sengaja tidak ditangani di sini supaya bisa dipakai wizard untuk "Lanjut".
 */
export function ChoiceGroup<T extends string>(props: ChoiceGroupProps<T>) {
  const { label, options, layout = 'chips', hideLabel = false, describedBy, className = '' } = props;
  const labelId = useId();
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  const isChecked = (v: T): boolean =>
    props.multiple ? props.value.includes(v) : props.value === v;

  const select = (v: T) => {
    if (props.multiple) {
      const next = props.value.includes(v) ? props.value.filter((x) => x !== v) : [...props.value, v];
      props.onChange(next);
    } else {
      props.onChange(v);
    }
  };

  const selectedIndex = props.multiple ? -1 : options.findIndex((o) => o.value === props.value);
  const tabStop = selectedIndex >= 0 ? selectedIndex : 0;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>, index: number) => {
    const last = options.length - 1;
    let next: number | null = null;
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        next = index === last ? 0 : index + 1;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        next = index === 0 ? last : index - 1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = last;
        break;
      case ' ':
        e.preventDefault();
        select(options[index].value);
        return;
      default:
        return;
    }
    e.preventDefault();
    refs.current[next]?.focus();
    // Pola radio: panah memindahkan fokus sekaligus memilih.
    if (!props.multiple) select(options[next].value);
  };

  const role = props.multiple ? 'checkbox' : 'radio';

  return (
    <div className={className}>
      <p
        id={labelId}
        className={hideLabel ? 'sr-only' : 'mb-3 text-[15px] font-medium text-sand'}
      >
        {label}
      </p>
      <div
        role={props.multiple ? 'group' : 'radiogroup'}
        aria-labelledby={labelId}
        aria-describedby={describedBy}
        className={layout === 'chips' ? 'flex flex-wrap gap-2' : 'flex flex-col gap-2'}
      >
        {options.map((opt, i) => {
          const checked = isChecked(opt.value);
          return (
            <div
              key={opt.value}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role={role}
              aria-checked={checked}
              // Checkbox: tiap opsi bisa dicapai Tab (seperti checkbox asli); radio: roving tabindex.
              tabIndex={props.multiple ? 0 : i === tabStop ? 0 : -1}
              onClick={() => select(opt.value)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`group flex cursor-pointer select-none items-start gap-3 rounded-[4px] border px-3.5 py-2.5 text-[15px] leading-snug transition-colors duration-150 ${
                checked
                  ? 'border-blue bg-charcoal-800 text-sand'
                  : 'border-line-dark text-sand hover:border-muted-on-dark hover:bg-charcoal-800'
              } ${layout === 'list' ? 'w-full' : ''}`}
            >
              <span
                aria-hidden="true"
                className={`mt-[3px] flex h-4 w-4 shrink-0 items-center justify-center border ${
                  props.multiple ? 'rounded-[3px]' : 'rounded-full'
                } ${checked ? 'border-blue bg-blue text-white' : 'border-muted-on-dark'}`}
              >
                {checked && <Icon name="check" size={12} strokeWidth={2.25} />}
              </span>
              <span className="min-w-0">
                <span className="block">{opt.label}</span>
                {opt.hint && <span className="mt-0.5 block font-mono text-[12px] text-blue-300">{opt.hint}</span>}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
