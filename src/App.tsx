import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import { PageShell } from './components/layout/PageShell';
import Home from './pages/Home';

// Halaman selain landing dimuat terpisah supaya chunk awal tetap ringan.
const Check = lazy(() => import('./pages/Check'));
const Result = lazy(() => import('./pages/Result'));
const Guide = lazy(() => import('./pages/Guide'));
const GuidesIndex = lazy(() => import('./pages/GuidesIndex'));
const About = lazy(() => import('./pages/About'));
const NotFound = lazy(() => import('./pages/NotFound'));

function Loading() {
  return (
    <div className="container-x section-y" aria-live="polite">
      <p className="eyebrow text-muted-on-dark">Memuat…</p>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<PageShell />}>
          <Route index element={<Home />} />
          <Route path="cek" element={<Check />} />
          <Route path="hasil" element={<Result />} />
          <Route path="panduan" element={<GuidesIndex />} />
          <Route path="panduan/:slug" element={<Guide />} />
          <Route path="tentang" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
