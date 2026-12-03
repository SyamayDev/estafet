import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Icon } from './Icon';

type ExternalLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'target' | 'rel'> & {
  href: string;
  children: ReactNode;
  /** Teks untuk aria-label; default diambil dari children kalau berupa string. */
  label?: string;
  showIcon?: boolean;
};

/** Semua tautan eksternal lewat sini: tab baru, noopener, ikon ↗, label aksesibel. */
export function ExternalLink({
  href,
  children,
  label,
  showIcon = true,
  className = 'text-link',
  ...rest
}: ExternalLinkProps) {
  const text = label ?? (typeof children === 'string' ? children : undefined);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={text ? `${text} (membuka tab baru)` : undefined}
      className={className}
      {...rest}
    >
      {children}
      {showIcon && (
        <Icon name="arrow-up-right" size={14} className="ml-0.5 inline-block align-[-1px]" />
      )}
    </a>
  );
}
