import { Button } from '../components/ui/Button';
import { LaneDivider } from '../components/ui/LaneDivider';
import { usePageMeta } from '../lib/usePageMeta';

export default function NotFound() {
  usePageMeta('Halaman tidak ditemukan', 'Halaman yang kamu cari tidak ada di Estafet.');
  return (
    <section className="section-y">
      <div className="container-x">
        <p className="eyebrow text-muted-on-dark">404 · Lintasan tidak ditemukan</p>
        <h1 className="h1-display mt-6 max-w-[14ch] text-sand">
          Jalur ini <span className="serif-accent">buntu.</span>
        </h1>
        <p className="measure mt-6 text-muted-on-dark">
          Alamat yang kamu buka tidak ada. Mungkin tautannya salah ketik, atau halamannya sudah pindah.
        </p>
        <div className="mt-10">
          <Button to="/" icon="arrow-right">
            Kembali ke beranda
          </Button>
        </div>
      </div>
      <LaneDivider lane="00" className="mt-24" />
    </section>
  );
}
