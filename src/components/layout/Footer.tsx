import { Link } from 'react-router';
import { orDash, site } from '../../data/site';
import { sources } from '../../data/sources';
import { ExternalLink } from '../ui/ExternalLink';
import { Wordmark } from './Wordmark';

const colTitle = 'eyebrow mb-4 text-muted-on-dark';
const footLink = 'text-sand underline-offset-4 decoration-1 hover:underline';

export function Footer() {
  return (
    <footer id="sumber" className="no-print scroll-mt-4 border-t border-line-dark bg-charcoal-950">
      <div className="container-x py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-3">
            <Link to="/" className="text-sand" aria-label="Estafet, ke beranda">
              <Wordmark />
            </Link>
            <p className="serif-accent mt-4 text-[22px] leading-tight text-sand">{site.slogan}</p>
          </div>

          <div className="md:col-span-2">
            <h2 className={colTitle}>Jelajahi</h2>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <Link to="/cek" className={footLink}>
                  Cek
                </Link>
              </li>
              <li>
                <Link to="/panduan" className={footLink}>
                  Panduan
                </Link>
              </li>
              <li>
                <Link to="/tentang" className={footLink}>
                  Tentang
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className={colTitle}>Proyek</h2>
            <dl className="space-y-3 text-[15px]">
              <div>
                <dt className="eyebrow-sm text-muted-on-dark">Mata kuliah</dt>
                <dd className="text-sand">{orDash(site.course)}</dd>
              </div>
              <div>
                <dt className="eyebrow-sm text-muted-on-dark">Kelompok</dt>
                <dd className="text-sand">{orDash(site.group)}</dd>
              </div>
              <div>
                <dt className="eyebrow-sm text-muted-on-dark">Anggota</dt>
                <dd className="text-sand">
                  {site.members.length > 0 ? (
                    <ul className="space-y-0.5">
                      {site.members.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  ) : (
                    '—'
                  )}
                </dd>
              </div>
            </dl>
          </div>

          <div className="md:col-span-4">
            <h2 className={colTitle}>Sumber</h2>
            <ol className="space-y-2.5 text-[14px] leading-snug">
              {sources.map((s) => (
                <li key={s.n} id={`sumber-${s.n}`} className="grid grid-cols-[1.75rem_1fr] scroll-mt-4">
                  <span className="font-mono tabular text-muted-on-dark">{s.n}.</span>
                  <span className="text-sand">
                    <ExternalLink href={s.url} label={`${s.publisher}: ${s.claim}`} className="text-link text-sand">
                      {s.publisher}
                    </ExternalLink>
                    <span className="text-muted-on-dark"> — {s.claim}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 border-t border-line-dark pt-8 text-[14px] leading-relaxed text-muted-on-dark md:grid-cols-2 md:gap-10">
          <p className="measure">
            Estafet adalah proyek edukasi dan tidak berafiliasi dengan Microsoft, Canonical, Linux Mint, atau Zorin.
            Windows adalah merek dagang Microsoft. Hasil pemeriksaan adalah perkiraan; pemeriksa resmi adalah aplikasi PC
            Health Check.
          </p>
          <div className="space-y-4">
            <p className="measure">
              Situs ini tidak memasang pelacak atau cookie. Video YouTube baru dimuat setelah kamu menekan putar.
            </p>
            {site.photoCredits.length > 0 && (
              <ul className="space-y-1">
                {site.photoCredits.map((c) => (
                  <li key={c.file}>
                    Foto: {c.author}, {c.source} ({c.license})
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <p className="serif-accent mt-12 text-[28px] leading-tight text-sand md:text-[36px]">{site.closingLine}</p>
      </div>
    </footer>
  );
}
