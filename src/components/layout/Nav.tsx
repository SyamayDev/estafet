import { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { buttonClass } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { Wordmark } from './Wordmark';

// route = NavLink dengan status aktif; anchor = Link ke section di halaman lain; hash = section di halaman ini.
type NavItem = { label: string; to: string; kind: 'route' | 'anchor' | 'hash' };

const items: NavItem[] = [
  { label: 'Cara kerja', to: '/#cara-kerja', kind: 'anchor' },
  { label: 'Panduan', to: '/panduan', kind: 'route' },
  { label: 'Tentang', to: '/tentang', kind: 'route' },
  // Footer (berisi #sumber) ada di setiap halaman.
  { label: 'Sumber', to: '#sumber', kind: 'hash' },
];

const linkCls =
  'text-[15px] text-sand underline-offset-4 decoration-1 hover:underline aria-[current=page]:underline';

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {items.map((item) =>
        item.kind === 'hash' ? (
          <li key={item.label}>
            <a href={item.to} className={linkCls} onClick={onNavigate}>
              {item.label}
            </a>
          </li>
        ) : item.kind === 'anchor' ? (
          <li key={item.label}>
            <Link to={item.to} className={linkCls} onClick={onNavigate}>
              {item.label}
            </Link>
          </li>
        ) : (
          <li key={item.label}>
            <NavLink to={item.to} end className={linkCls} onClick={onNavigate}>
              {item.label}
            </NavLink>
          </li>
        ),
      )}
    </>
  );
}

export function Nav() {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const location = useLocation();

  // Tutup menu lipat setiap kali pindah halaman.
  useEffect(() => {
    if (detailsRef.current) detailsRef.current.open = false;
  }, [location.pathname, location.hash]);

  const close = () => {
    if (detailsRef.current) detailsRef.current.open = false;
  };

  return (
    <header className="no-print border-b border-line-dark bg-charcoal">
      <nav aria-label="Navigasi utama" className="container-x flex h-16 items-center justify-between gap-6">
        <Link to="/" className="text-sand" aria-label="Estafet, ke beranda">
          <Wordmark />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            <NavItems />
          </ul>
          <Link to="/cek" className={buttonClass('primary', 'py-2.5')}>
            Cek laptopku
          </Link>
        </div>

        <details ref={detailsRef} className="group relative md:hidden">
          <summary className="flex items-center gap-1.5 rounded-[4px] border border-line-dark px-3 py-2 font-mono text-[13px] uppercase tracking-[0.12em] text-sand">
            Menu
            <Icon name="chevron-down" size={16} className="transition-transform duration-150 group-open:rotate-180" />
          </summary>
          <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-64 rounded-[6px] border border-line-dark bg-charcoal-800 p-4">
            <ul className="flex flex-col gap-3">
              <NavItems onNavigate={close} />
            </ul>
            <Link to="/cek" onClick={close} className={buttonClass('primary', 'mt-4 w-full')}>
              Cek laptopku
            </Link>
          </div>
        </details>
      </nav>
    </header>
  );
}
