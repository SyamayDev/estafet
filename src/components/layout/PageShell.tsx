import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Grain } from '../ui/Grain';
import { AnnouncementBar } from './AnnouncementBar';
import { Footer } from './Footer';
import { Nav } from './Nav';
import { SkipLink } from './SkipLink';

/**
 * Kerangka semua halaman. Mengatur scroll saat pindah rute: ke elemen hash kalau ada,
 * selain itu ke atas, lalu memindahkan fokus ke <main> supaya pembaca layar ikut pindah.
 */
export function PageShell() {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const isFirst = first.current;
    first.current = false;

    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      // Tunggu satu frame supaya halaman baru sudah dirender.
      const raf = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: 'start' });
      });
      return () => cancelAnimationFrame(raf);
    }

    if (!isFirst) {
      window.scrollTo(0, 0);
      mainRef.current?.focus({ preventScroll: true });
    }
    return undefined;
  }, [location.pathname, location.hash]);

  return (
    <>
      <SkipLink />
      <AnnouncementBar />
      <Nav />
      <main id="konten" ref={mainRef} tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <Grain />
    </>
  );
}
