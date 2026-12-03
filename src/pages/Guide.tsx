import { Link, useParams, useSearchParams } from 'react-router';
import { ExternalLink } from '../components/ui/ExternalLink';
import { distroIds, distros, isDistroId } from '../data/distros';
import { getGuide, isGuideSlug } from '../features/guides/content';
import { GuideView } from '../features/guides/GuideView';
import { daysUntil } from '../lib/countdown';
import { usePageMeta } from '../lib/usePageMeta';
import NotFound from './NotFound';

function EsuCountdown() {
  const days = daysUntil();
  return (
    <div className="container-x pb-14 md:pb-20">
      <div className="border-t border-line-dark pt-10">
        <p className="font-mono text-[clamp(3.5rem,10vw,8rem)] font-medium leading-none tabular text-sand">{days}</p>
        <p className="eyebrow mt-4 text-muted-on-dark">hari lagi menuju 12 Oktober 2027</p>
        <p className="measure mt-6 text-sand">
          ESU hanya memberi update keamanan. Tidak ada fitur baru. Ini menunda masalah, bukan menyelesaikannya.
        </p>
        <p className="mt-2 text-[13px] text-muted-on-dark">Dihitung dari tanggal hari ini di perangkatmu.</p>
      </div>
    </div>
  );
}

function DistroHeader({ selected }: { selected: (typeof distros)[keyof typeof distros] }) {
  return (
    <div className="container-x pb-14 md:pb-20">
      <div className="grid grid-cols-1 gap-8 border-t border-line-dark pt-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7">
          <p className="eyebrow text-muted-on-dark">Distro terpilih</p>
          <p className="h3-title mt-3 text-sand">{selected.name}</p>
          <p className="mt-2 text-sand">{selected.reason}</p>
          <p className="mt-2 font-mono text-[13px] text-muted-on-dark">Syarat minimum: {selected.requirements}</p>
          <p className="mt-3 text-[15px]">
            <ExternalLink href={selected.downloadUrl} className="text-link text-blue-300">
              Halaman unduhan resmi (versi terbaru)
            </ExternalLink>
          </p>
        </div>
        <nav aria-label="Pilih distro lain" className="lg:col-span-5">
          <p className="eyebrow text-muted-on-dark">Pilih distro lain</p>
          <ul className="mt-3 divide-y divide-line-dark border-y border-line-dark">
            {distroIds.map((id) => (
              <li key={id}>
                <Link
                  to={`/panduan/linux?distro=${id}`}
                  aria-current={id === selected.id ? 'true' : undefined}
                  className={`flex items-center justify-between py-2.5 text-[15px] ${
                    id === selected.id ? 'text-blue-300' : 'text-sand hover:underline hover:underline-offset-4'
                  }`}
                >
                  {distros[id].name}
                  {id === selected.id && <span className="eyebrow-sm">Dipilih</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default function Guide() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const distroParam = params.get('distro');
  const distro = distros[isDistroId(distroParam) ? distroParam : 'mint-cinnamon'];
  const valid = isGuideSlug(slug);
  const guide = valid ? getGuide(slug, distro) : null;

  usePageMeta(
    guide?.metaTitle ?? 'Halaman tidak ditemukan',
    guide?.metaDescription ?? 'Halaman yang kamu cari tidak ada di Estafet.',
  );

  if (!guide) return <NotFound />;

  const extra =
    guide.slug === 'esu' ? <EsuCountdown /> : guide.slug === 'linux' ? <DistroHeader selected={distro} /> : undefined;

  return <GuideView key={guide.slug + distro.id} guide={guide} extra={extra} />;
}
