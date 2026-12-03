import { useLayoutEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  /** Urutan untuk stagger; jarak antar-elemen 60ms. */
  index?: number;
  className?: string;
  id?: string;
};

type RevealState = 'idle' | 'pending' | 'done';

/**
 * Reveal sekali saat masuk layar: opacity 0→1 dan translateY 12px→0, 500ms.
 * Dengan prefers-reduced-motion atau tanpa IntersectionObserver, konten langsung tampil.
 */
export function Reveal({ children, as: Tag = 'div', index = 0, className = '', id }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<RevealState>('idle');

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduce) return;

    setState('pending');
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState('done');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stateClass = state === 'pending' ? 'reveal-pending' : state === 'done' ? 'reveal-done' : '';
  return (
    <Tag
      ref={ref}
      id={id}
      className={`${stateClass} ${className}`.trim() || undefined}
      style={state === 'done' && index > 0 ? { transitionDelay: `${index * 60}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
