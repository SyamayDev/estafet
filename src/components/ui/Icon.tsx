import type { ReactNode, SVGProps } from 'react';

export type IconName =
  | 'arrow-right'
  | 'arrow-up-right'
  | 'check'
  | 'cross'
  | 'minus'
  | 'question'
  | 'play'
  | 'copy'
  | 'printer'
  | 'chevron-down';

const paths: Record<IconName, ReactNode> = {
  'arrow-right': (
    <>
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </>
  ),
  'arrow-up-right': (
    <>
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  check: <path d="M4.5 12.5l5 5L19.5 7" />,
  cross: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </>
  ),
  minus: <path d="M5 12h14" />,
  question: (
    <>
      <path d="M9.25 9.25a2.75 2.75 0 1 1 4.1 2.4c-.85.48-1.35 1.05-1.35 2.1v.5" />
      <path d="M12 17.75v.01" />
    </>
  ),
  play: <path d="M8 5.5v13l10.5-6.5L8 5.5z" />,
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11" height="11" rx="1.5" />
      <path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" />
    </>
  ),
  printer: (
    <>
      <path d="M7 9V4.5h10V9" />
      <rect x="4" y="9" width="16" height="7.5" rx="1.5" />
      <path d="M7 14h10v5.5H7z" />
    </>
  ),
  'chevron-down': <path d="M6 9.5l6 6 6-6" />,
};

type IconProps = Omit<SVGProps<SVGSVGElement>, 'name'> & {
  name: IconName;
  size?: number;
  /** Isi label kalau ikon bermakna; kosongkan kalau dekoratif. */
  label?: string;
};

export function Icon({ name, size = 18, label, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
