import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router';
import { Icon, type IconName } from './Icon';

export type ButtonVariant = 'primary' | 'outline' | 'outline-dark' | 'charcoal' | 'text' | 'text-dark';

const base =
  'inline-flex items-center justify-center gap-2 rounded-[4px] text-[15px] leading-none ' +
  'transition-colors duration-150 ease-out select-none text-center [&>svg]:shrink-0 ' +
  'disabled:cursor-not-allowed disabled:opacity-60';

const variants: Record<ButtonVariant, string> = {
  // Teks di atas biru selalu putih, ≥15px, semibold. Latarnya blue-600 karena putih di atas
  // #2F6BFF hanya 4,498:1 (di bawah WCAG 4,5:1); lihat contrast.test.ts dan README.
  primary: 'bg-blue-600 text-white font-semibold px-5 py-3.5 hover:bg-blue-700',
  outline: 'border border-sand text-sand font-medium px-5 py-[13px] hover:bg-charcoal-800',
  'outline-dark': 'border border-charcoal text-charcoal font-medium px-5 py-[13px] hover:bg-sand-200',
  charcoal: 'bg-charcoal text-white font-semibold px-5 py-3.5 hover:bg-charcoal-800',
  text: 'text-sand font-medium px-1 py-2 underline decoration-1 underline-offset-[3px] hover:underline-offset-4',
  'text-dark':
    'text-charcoal font-medium px-1 py-2 underline decoration-1 underline-offset-[3px] hover:underline-offset-4',
};

type CommonProps = {
  variant?: ButtonVariant;
  icon?: IconName;
  iconPosition?: 'start' | 'end';
  className?: string;
  children: ReactNode;
};

type AsLink = CommonProps & { to: string; href?: never; onClick?: () => void; 'aria-label'?: string };
type AsAnchor = CommonProps & { href: string; to?: never; onClick?: () => void; 'aria-label'?: string; download?: string };
type AsButton = CommonProps & { to?: never; href?: never } & ButtonHTMLAttributes<HTMLButtonElement>;

export type ButtonProps = AsLink | AsAnchor | AsButton;

export function buttonClass(variant: ButtonVariant = 'primary', extra = ''): string {
  return `${base} ${variants[variant]} ${extra}`.trim();
}

export function Button(props: ButtonProps) {
  const { variant = 'primary', icon, iconPosition = 'end', className = '', children } = props;
  const cls = buttonClass(variant, className);
  const content = (
    <>
      {icon && iconPosition === 'start' && <Icon name={icon} size={18} />}
      <span>{children}</span>
      {icon && iconPosition === 'end' && <Icon name={icon} size={18} />}
    </>
  );

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={cls} onClick={props.onClick} aria-label={props['aria-label']}>
        {content}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    return (
      <a
        href={props.href}
        className={cls}
        onClick={props.onClick}
        aria-label={props['aria-label']}
        download={'download' in props ? props.download : undefined}
      >
        {content}
      </a>
    );
  }

  const {
    variant: _v,
    icon: _i,
    iconPosition: _p,
    className: _c,
    children: _ch,
    type = 'button',
    ...buttonRest
  } = props as AsButton;
  return (
    <button type={type} className={cls} {...buttonRest}>
      {content}
    </button>
  );
}
