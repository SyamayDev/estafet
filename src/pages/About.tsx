import type { ReactNode } from 'react';
import { ExternalLink } from '../components/ui/ExternalLink';
import { LaneDivider } from '../components/ui/LaneDivider';
import { Term } from '../components/ui/Term';
import { distroIds, distros } from '../data/distros';
import { links } from '../data/links';
import { orDash, site } from '../data/site';
import { sources } from '../data/sources';
import { usePageMeta } from '../lib/usePageMeta';

function Block({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`tentang-${n}`} className="grid grid-cols-1 gap-6 border-t border-line-dark py-12 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-4">
        <p className="eyebrow text-muted-on-dark">{n}</p>
        <h2 id={`tentang-${n}`} className="h3-title mt-3 text-sand">
          {title}
        </h2>
      </div>
      <div className="space-y-5 text-sand lg:col-span-8">{children}</div>
    </section>
  );
}

const mapping: [string, string][] = [
  ['Semua pemrosesan di browser, tanpa server, tanpa cookie', 'Modul 13.3 Privacy by Design · CIA: C'],
  ['Mesin aturan deterministik (tanpa AI/ML)', 'Modul 13.4 solusi tepat guna / green computing'],
  ['Jalur Linux & perpanjangan umur laptop', 'Modul 13.4 e-waste & kedaulatan digital'],
  ['Langkah verifikasi checksum ISO', 'CIA: I'],
  ['Backup selalu jadi langkah pertama', 'CIA: A'],
  ['Enkripsi disk, 2FA, Secure Boot, TPM', 'CIA: C · Defense in Depth'],
  ['Embed YouTube mode privasi + baru dimuat setelah diklik', 'Modul 13.3 Privacy by Design'],
  ['Hasil dibagikan lewat hash URL (tidak pernah dikirim ke server)', 'Modul 13.3 · CIA: C'],
  ['Video motion graphic CIA Triad di landing page', 'Modul 12'],
];

const listItem = 'grid grid-cols-[1.75rem_1fr]';

export default function About() {
  usePageMeta(
    'Tentang proyek',
    'Tentang Estafet: kaitannya dengan CIA Triad, metode mesin aturan, batasan, privasi by design, sumber data, tim, dan lisensi.',
  );
  return (
    <>
      <section className="container-x pb-12 pt-14 md:pt-20">
        <p className="eyebrow text-muted-on-dark">Tentang</p>
        <h1 className="h2-display mt-6 max-w-[20ch] text-sand">
          Satu laptop yang tidak dibuang <span className="serif-accent">sudah berarti.</span>
        </h1>
        <p className="measure mt-6 text-[17px] text-sand md:text-[19px] md:leading-relaxed">
          Estafet membantu pemilik laptop Windows 10 mengambil keputusan dalam sekitar 3 menit: cek, putuskan, lalu
          pindah. Setiap jalur menyertakan daftar periksa keamanan yang dipetakan ke CIA Triad. Data pengguna tidak pernah
          meninggalkan perangkat.
        </p>
      </section>
      <LaneDivider lane="00" lines={3} />

      <div className="container-x pb-20 pt-6">
        <Block n="01" title="Asal proyek">
          <p className="measure">
            Estafet adalah proyek akhir mata kuliah {orDash(site.course)}. Proyek ini menggabungkan dua studi kasus.
            Kelompok 3 membuat video animasi pembelajaran tentang CIA Triad dengan tokoh seorang mahasiswa yang khawatir
            akan keamanan digitalnya. Kelompok 4 membahas berakhirnya dukungan Windows 10: limbah elektronik,
            ketergantungan pada satu vendor, dan perangkat lunak terbuka.
          </p>
          <p className="measure">
            Raka di video penjelasan adalah tokoh rekaan untuk menyatukan keduanya: mahasiswa yang laptopnya masih sehat
            tetapi tidak lagi menerima update keamanan.
          </p>
        </Block>

        <Block n="02" title="CIA Triad dan materi kuliah">
          <p className="measure">
            Keamanan informasi punya tiga pilar. <strong className="font-semibold">Kerahasiaan</strong> (Confidentiality):
            data hanya terbaca oleh yang berhak. <strong className="font-semibold">Integritas</strong> (Integrity): data
            dan sistem tidak diubah tanpa izin. <strong className="font-semibold">Ketersediaan</strong> (Availability):
            data dan perangkat bisa dipakai saat dibutuhkan.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[15px]">
              <caption className="eyebrow-sm mb-2 text-left text-muted-on-dark">Fitur Estafet dan materi yang dipraktikkan</caption>
              <thead>
                <tr className="border-b border-line-dark">
                  <th scope="col" className="eyebrow-sm py-2 pr-6 font-medium text-muted-on-dark">Fitur</th>
                  <th scope="col" className="eyebrow-sm py-2 font-medium text-muted-on-dark">Materi</th>
                </tr>
              </thead>
              <tbody>
                {mapping.map(([f, m]) => (
                  <tr key={f} className="border-b border-line-dark align-top">
                    <td className="py-3 pr-6">{f}</td>
                    <td className="py-3 font-mono text-[13.5px] text-blue-300">{m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Block>

        <Block n="03" title="Metode">
          <p className="measure">
            Keputusan dibuat oleh mesin aturan deterministik, bukan AI. Jawabanmu dicocokkan dengan syarat resmi Windows 11
            (dicek {site.checkedAt}):
          </p>
          <ul className="measure space-y-2">
            {[
              'Prosesor 1 GHz atau lebih, 2 core atau lebih, 64-bit, dan ada di daftar CPU yang didukung.',
              'RAM 4 GB atau lebih; penyimpanan 64 GB atau lebih.',
              'Firmware UEFI yang mendukung Secure Boot; TPM 2.0.',
              'Grafis DirectX 12 / WDDM 2.0 dan layar 720p lebih dari 9 inci. Dua syarat ini tidak ditanyakan karena hampir semua laptop yang lolos syarat prosesor juga lolos syarat ini.',
            ].map((t, i) => (
              <li key={t} className={listItem}>
                <span className="font-mono text-blue-300">{String(i + 1).padStart(2, '0')}</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <p className="measure">
            Hasilnya satu dari lima putusan: siap naik, hampir siap, perlu dipastikan, pindah jalur, atau sudah Windows 11.
            Kalau tidak bisa naik, Estafet menyaring <Term id="distro">distro</Term> Linux berdasarkan syarat minimumnya:
          </p>
          <ul className="measure divide-y divide-line-dark border-y border-line-dark text-[15px]">
            {distroIds.map((id) => (
              <li key={id} className="grid gap-1 py-2.5 md:grid-cols-[13rem_1fr]">
                <span className="font-medium">{distros[id].name}</span>
                <span className="font-mono text-[13px] text-muted-on-dark">{distros[id].requirements}</span>
              </li>
            ))}
          </ul>
          <p className="measure text-[15px] text-muted-on-dark">
            Sumber syarat:{' '}
            <ExternalLink href={links.win11Requirements} className="text-link text-blue-300">
              syarat Windows 11
            </ExternalLink>
            ,{' '}
            <ExternalLink href={links.intelCpuList} className="text-link text-blue-300">
              daftar prosesor Intel
            </ExternalLink>
            ,{' '}
            <ExternalLink href={links.amdCpuList} className="text-link text-blue-300">
              daftar prosesor AMD
            </ExternalLink>
            ,{' '}
            <ExternalLink href={links.zorinRequirements} className="text-link text-blue-300">
              syarat Zorin OS
            </ExternalLink>
            .
          </p>
        </Block>

        <Block n="04" title="Batasan">
          <ul className="measure space-y-3">
            {[
              'Hasil Estafet adalah perkiraan berdasarkan jawabanmu. Pemeriksa resmi adalah aplikasi PC Health Check dari Microsoft.',
              'Browser tidak bisa membaca jenis prosesor, TPM, atau Secure Boot. Bagian itu kamu isi sendiri, dan salah ketik bisa mengubah hasil.',
              'Daftar resmi untuk Celeron, Pentium, Athlon, dan beberapa model lain tidak selalu jelas. Untuk prosesor seperti itu, Estafet tidak menyatakan "pasti" dan mengarahkan ke PC Health Check.',
              'Perkiraan RAM dari browser dibulatkan dan dibatasi, jadi hanya dipakai sebagai petunjuk, bukan jawaban.',
              'Ketersediaan dan pilihan pendaftaran ESU bisa berbeda di tiap negara.',
              'Linux butuh waktu belajar, dan beberapa aplikasi harus diganti.',
            ].map((t, i) => (
              <li key={t} className={listItem}>
                <span className="font-mono text-amber">{String(i + 1).padStart(2, '0')}</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block n="05" title="Privasi by design di Estafet">
          <ul className="measure space-y-3">
            {[
              'Tidak ada server yang menerima jawabanmu. Semua perhitungan berjalan di browser.',
              'Tidak ada cookie, analytics, atau piksel pelacak. Tidak ada login.',
              'Font disimpan di situs ini sendiri, bukan diambil dari Google Fonts.',
              'Jawaban wizard disimpan di sessionStorage, jadi hilang saat tab ditutup. Tombol "Hapus jawabanku" menghapusnya lebih cepat.',
              'Centang di panduan disimpan di localStorage browser-mu saja, dan bisa direset.',
              'Tautan hasil menyimpan jawaban di bagian setelah tanda # pada alamat. Browser tidak mengirim bagian itu ke server.',
              'Video YouTube memakai mode privasi (youtube-nocookie.com) dan baru dimuat setelah kamu menekan putar. Sebelum itu tidak ada satu pun permintaan ke Google.',
              'Deteksi otomatis hanya membaca info umum (versi Windows, arsitektur, jumlah thread, perkiraan RAM). Estafet tidak memakai teknik fingerprinting.',
            ].map((t, i) => (
              <li key={t} className={listItem}>
                <span className="font-mono text-blue-300">{String(i + 1).padStart(2, '0')}</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block n="06" title="Sumber">
          <ol className="measure space-y-2 text-[15px]">
            {sources.map((s) => (
              <li key={s.n} className={listItem}>
                <span className="font-mono text-muted-on-dark">{s.n}.</span>
                <span>
                  <ExternalLink href={s.url} className="text-link text-blue-300">
                    {s.publisher}
                  </ExternalLink>
                  <span className="text-muted-on-dark"> — {s.claim}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="text-[14px] text-muted-on-dark">Fakta dan tautan dicek {site.checkedAt}.</p>
        </Block>

        <Block n="07" title="Tim">
          <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <dt className="eyebrow-sm text-muted-on-dark">Mata kuliah</dt>
              <dd className="mt-1">{orDash(site.course)}</dd>
            </div>
            <div>
              <dt className="eyebrow-sm text-muted-on-dark">Kelompok</dt>
              <dd className="mt-1">{orDash(site.group)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="eyebrow-sm text-muted-on-dark">Institusi</dt>
              <dd className="mt-1">{orDash(site.institution)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="eyebrow-sm text-muted-on-dark">Anggota</dt>
              <dd className="mt-1">
                {site.members.length > 0 ? (
                  <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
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
        </Block>

        <Block n="08" title="Lisensi">
          <p className="measure">Remotion gratis untuk perorangan dan tim berisi maksimal 3 orang.</p>
          <p className="measure">
            Font IBM Plex Sans, IBM Plex Mono, dan Instrument Serif memakai SIL Open Font License.
          </p>
          <p className="measure text-muted-on-dark">
            Estafet adalah proyek edukasi dan tidak berafiliasi dengan Microsoft, Canonical, Linux Mint, atau Zorin.
            Windows adalah merek dagang Microsoft.
          </p>
        </Block>
      </div>
    </>
  );
}
