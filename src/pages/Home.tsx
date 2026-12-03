import { ExplainerSection } from '../components/video/ExplainerSection';
import { HeroSection } from '../features/home/HeroSection';
import { CiaSection, CtaSection, HowSection, ProblemSection, SovereigntySection } from '../features/home/LandingSections';
import { usePageMeta } from '../lib/usePageMeta';

export default function Home() {
  usePageMeta(
    'Estafet — Cek laptop Windows 10 sebelum dibuang',
    'Cek dalam sekitar 3 menit apakah laptop Windows 10 bisa naik ke Windows 11. Kalau tidak bisa, Estafet menunjukkan sistem pengganti dan memandumu pindah dengan aman.',
    { raw: true },
  );
  return (
    <>
      <HeroSection />
      <ExplainerSection />
      <ProblemSection />
      <HowSection />
      <CiaSection />
      <SovereigntySection />
      <CtaSection />
    </>
  );
}
