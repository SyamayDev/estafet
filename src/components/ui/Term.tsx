import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { terms, type TermId } from '../../data/terms';

type PopoverProps = {
  /** Isi tombol pemicu. */
  trigger: ReactNode;
  /** Label kecil di atas penjelasan. */
  label: ReactNode;
  children: ReactNode;
  buttonClassName?: string;
  ariaLabel?: string;
};

/**
 * Popover penjelasan dengan pola disclosure: tombol membuka/menutup,
 * bisa dipakai dengan keyboard, ditutup dengan Esc atau klik di luar.
 */
export function InfoPopover({ trigger, label, children, buttonClassName = 'term-btn', ariaLabel }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const [alignRight, setAlignRight] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const popId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const toggle = () => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (rect) setAlignRight(rect.left + 288 > window.innerWidth - 16);
    setOpen((v) => !v);
  };

  return (
    <span ref={wrapRef} className="term-wrap">
      <button
        ref={btnRef}
        type="button"
        className={buttonClassName}
        aria-expanded={open}
        aria-controls={popId}
        aria-label={ariaLabel}
        onClick={toggle}
      >
        {trigger}
      </button>
      <span id={popId} role="note" hidden={!open} className={`term-pop ${alignRight ? 'term-pop-right' : ''}`}>
        <span className="term-pop-label">{label}</span>
        {children}
      </span>
    </span>
  );
}

type TermProps = { id: TermId; children: ReactNode };

/** Istilah teknis dengan definisi awam (Bagian 5.7). */
export function Term({ id, children }: TermProps) {
  return (
    <InfoPopover trigger={children} label={children}>
      {terms[id]}
    </InfoPopover>
  );
}
