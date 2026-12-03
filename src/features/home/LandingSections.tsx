import { useEffect, useRef, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Footnote } from '../../components/ui/Footnote';
import { Grain } from '../../components/ui/Grain';
import { LaneDivider } from '../../components/ui/LaneDivider';
import { Reveal } from '../../components/ui/Reveal';
import { Term } from '../../components/ui/Term';

// ── 7.5 Masalahnya (sand) ─────────────────────────────────────────

const problemRows = [
  {
    value: '240–400 juta',
    notes: [2, 1],
    text: 'Perkiraan jumlah komputer yang bisa tersingkir karena syarat Windows 11. Canalys memperkirakan 240 juta, US PIRG hingga 400 juta.',
  },
  {
    value: '±1,5 juta ton',
    notes: [3],
    text: 'Perkiraan limbah elektronik jika komputer-komputer itu dibuang (US PIRG, lebih dari 1,54 miliar kg).',
  },
  {
    value: '1 vendor',
    notes: [],
    text: 'yang memutuskan kapan perangkatmu dianggap usang. Pilihan yang biasanya tersisa hanya dua: bayar perpanjangan, atau beli baru.',
  },
];

export function ProblemSection() {
  return (
    <section data-surface="sand" aria-labelledby="masalah-judul" className="relative bg-sand text-charcoal">
      <Grain tone="sand" />
      <div className="relative section-y">
        <LaneDivider lane="01" tone="sand" lines={3} />
        <div className="container-x mt-14">
          <Reveal>
            <p className="eyebrow text-muted-on-sand">01 — Masalahnya</p>
            <h2 id="masalah-judul" className="h2-display mt-6 max-w-[22ch]">
              Laptopnya masih sehat. <span className="serif-accent">Yang berhenti cuma dukungannya.</span>
            </h2>
          </Reveal>
          <dl className="mt-14 border-t border-line-light">
            {problemRows.map((r, i) => (
              <Reveal
                key={r.value}
                index={i}
                className="grid grid-cols-1 gap-3 border-b border-line-light py-8 md:grid-cols-12 md:gap-6 md:py-10"
              >
                <dt className="font-mono text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-none tabular md:col-span-5">
                  {r.value}
                  {r.notes.length > 0 && <Footnote n={r.notes} tone="sand" />}
                </dt>
                <dd className="measure text-[17px] md:col-span-7 md:pt-2 md:text-[19px] md:leading-relaxed">{r.text}</dd>
              </Reveal>
            ))}
          </dl>
          <Reveal>
            <p className="measure mt-10 border-l-[3px] border-blue-700 pl-4 text-[19px] font-medium leading-snug md:text-[22px]">
              Estafet menunjukkan jalur ketiga: pakai laptop yang sama lebih lama, dengan aman.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ── 7.6 Cara kerja (charcoal) ─────────────────────────────────────

const lanes = [
  {
    n: '01',
    label: 'ETAPE 01 — CEK',
    text: 'Browser membaca yang bisa dibaca. Sisanya kamu isi dengan panduan bergambar, tanpa menginstal apa pun.',
  },
  {
    n: '02',
    label: 'ETAPE 02 — PUTUSKAN',
    text: 'Estafet mencocokkan spesifikasimu dengan syarat resmi Windows 11 dan syarat minimum sistem alternatif.',
  },
  {
    n: '03',
    label: 'ETAPE 03 — PINDAH',
    text: 'Panduan langkah demi langkah, video tutorial, dan daftar periksa keamanan untuk jalur yang kamu pilih.',
  },
];

export function HowSection() {
  const laneRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [offsets, setOffsets] = useState<number[]>([]);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduce || typeof IntersectionObserver === 'undefined') return;
    setMotion(true);

    const measure = () => setOffsets(laneRefs.current.map((el) => el?.offsetTop ?? 0));
    measure();
    window.addEventListener('resize', measure);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const idx = laneRefs.current.indexOf(e.target as HTMLLIElement);
            if (idx >= 0) setActive(idx);
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    laneRefs.current.forEach((el) => el && io.observe(el));
    return () => {
      io.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <section id="cara-kerja" aria-labelledby="cara-judul" className="scroll-mt-4 section-y">
      <LaneDivider lane="02" />
      <div className="container-x mt-14">
        <Reveal>
          <p className="eyebrow text-muted-on-dark">02 — Cara kerja</p>
          <h2 id="cara-judul" className="h2-display mt-6 text-sand">
            Tiga etape. <span className="serif-accent">Satu tongkat estafet.</span>
          </h2>
        </Reveal>

        <div className="relative mt-14">
          {/* Tongkat estafet: berpindah antar-lintasan saat di-scroll (mati saat reduced motion). */}
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 z-10 block h-[5px] w-14 bg-blue"
            style={{
              transform: `translateY(${(offsets[active] ?? 0) + 34}px) rotate(-12deg)`,
              transition: motion ? 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
            }}
          />
          <ol>
            {lanes.map((lane, i) => (
              <li
                key={lane.n}
                ref={(el) => {
                  laneRefs.current[i] = el;
                }}
                className="relative grid grid-cols-[4.5rem_1fr] gap-x-4 py-12 md:grid-cols-[9rem_14rem_1fr] md:gap-x-8"
              >
                {/* Garis lintasan */}
                <span aria-hidden="true" className="absolute inset-x-0 top-0 flex flex-col gap-2">
                  <span className="block h-px bg-line-dark" />
                  <span className="block h-px bg-line-dark" />
                </span>
                <span
                  className={`pt-4 font-mono text-[44px] leading-none tabular transition-colors duration-300 md:text-[64px] ${
                    active === i && motion ? 'text-sand' : 'text-muted-on-dark'
                  }`}
                >
                  {lane.n}
                </span>
                <h3 className="eyebrow pt-5 text-blue-300 md:pt-7">{lane.label}</h3>
                <p className="measure col-start-2 mt-3 text-[17px] text-sand md:col-start-3 md:mt-0 md:pt-5 md:text-[19px] md:leading-relaxed">
                  {lane.text}
                </p>
              </li>
            ))}
          </ol>
          <span aria-hidden="true" className="flex flex-col gap-2">
            <span className="block h-px bg-line-dark" />
            <span className="block h-px bg-line-dark" />
          </span>
        </div>
      </div>
    </section>
  );
}

// ── 7.7 CIA Triad (sand) ──────────────────────────────────────────

const cia = [
  {
    letter: 'C',
    name: 'Kerahasiaan',
    meaning: 'Datamu hanya terbaca oleh yang berhak.',
    risk: 'Celah keamanan yang tidak ditambal bisa dipakai untuk mencuri password dan dokumen.',
    guard: 'Enkripsi disk dan 2FA ada di daftar periksa setiap jalur.',
  },
  {
    letter: 'I',
    name: 'Integritas',
    meaning: 'Data dan sistem tidak diubah tanpa izin.',
    risk: 'Installer palsu bisa menyusupkan program jahat.',
    guard: 'checksum',
  },
  {
    letter: 'A',
    name: 'Ketersediaan',
    meaning: 'Data dan laptop bisa dipakai saat kamu butuh.',
    risk: 'Ransomware bisa mengunci file, termasuk tugas akhirmu.',
    guard: 'Backup selalu jadi langkah pertama, bukan catatan kaki.',
  },
];

export function CiaSection() {
  return (
    <section data-surface="sand" aria-labelledby="cia-judul" className="relative bg-sand text-charcoal">
      <Grain tone="sand" />
      <div className="relative section-y">
        <LaneDivider lane="03" tone="sand" lines={3} />
        <div className="container-x mt-14">
          <Reveal>
            <p className="eyebrow text-muted-on-sand">03 — Kenapa harus peduli</p>
            <h2 id="cia-judul" className="h2-display mt-6 max-w-[22ch]">
              Laptop tanpa update keamanan itu <span className="serif-accent">pintu yang lupa dikunci.</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 border-t border-line-light md:grid-cols-3">
            {cia.map((c, i) => (
              <Reveal
                key={c.letter}
                index={i}
                className={`py-10 md:px-8 ${i === 0 ? 'md:pl-0' : 'border-t border-line-light md:border-l md:border-t-0'}`}
              >
                <p aria-hidden="true" className="serif-accent text-[96px] leading-[0.85]">
                  {c.letter}
                </p>
                <h3 className="mt-6 text-[22px] font-medium">
                  <span className="sr-only">{c.letter}: </span>
                  {c.name}
                </h3>
                <p className="mt-2 text-[17px]">{c.meaning}</p>
                <p className="eyebrow-sm mt-8 text-muted-on-sand">Risiko</p>
                <p className="mt-2 text-[16px] leading-relaxed">{c.risk}</p>
                <p className="eyebrow-sm mt-6 text-muted-on-sand">Penjaga</p>
                <p className="mt-2 text-[16px] leading-relaxed">
                  {c.guard === 'checksum' ? (
                    <>
                      Kami mengajarkan cara mencocokkan <Term id="checksum">checksum</Term> sebelum memasang sistem baru.
                    </>
                  ) : (
                    c.guard
                  )}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 7.8 Jejak fisik & kedaulatan (charcoal) ───────────────────────

export function SovereigntySection() {
  return (
    <section aria-labelledby="kedaulatan-judul" className="section-y">
      <LaneDivider lane="04" />
      <div className="container-x mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow text-muted-on-dark">04 — Jejak fisik &amp; kedaulatan</p>
          <h2 id="kedaulatan-judul" className="h2-display mt-6 text-sand">
            Siapa yang berhak memutuskan <span className="serif-accent">laptopmu sudah tua?</span>
          </h2>
          <p className="measure mt-8 text-[17px] text-sand md:text-[19px] md:leading-relaxed">
            Setiap karya digital punya jejak fisik: listrik, air pendingin pusat data, dan limbah elektronik. Saat satu
            vendor menentukan umur perangkat, pengguna kehilangan kendali. Perangkat lunak terbuka seperti Linux memberi
            pilihan untuk memakai perangkat lebih lama, dengan kode dan standar yang bisa diperiksa siapa saja.
          </p>
          <p className="measure mt-6 text-sand">
            Linux bukan tanpa biaya: ada waktu belajar, dan beberapa aplikasi harus diganti. Estafet menunjukkan kedua
            sisinya.
          </p>
        </Reveal>
        <Reveal index={1} className="lg:col-span-5 lg:pt-4">
          <figure className="rounded-[6px] border border-line-dark p-6 md:p-8">
            <p className="eyebrow text-muted-on-dark">Contoh nyata</p>
            <blockquote className="mt-4 text-[16.5px] leading-relaxed text-sand">
              Pemerintah negara bagian Schleswig-Holstein di Jerman beralih dari Microsoft 365 ke perangkat lunak terbuka
              dan menghemat sekitar 15 juta euro biaya lisensi.
              <Footnote n={[5]} /> Migrasinya tidak mulus: 44.000 akun email dipindahkan, dan sempat ada email yang salah
              masuk atau tidak terkirim.
              <Footnote n={[6]} />
            </blockquote>
            <figcaption className="mt-5 border-t border-line-dark pt-4 font-mono text-[12.5px] text-muted-on-dark">
              Sumber: heise, Irish Times
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

// ── 7.9 CTA akhir (satu-satunya blok biru) ────────────────────────

export function CtaSection() {
  return (
    <section data-surface="blue" aria-labelledby="cta-judul" className="bg-blue">
      <div className="container-x flex flex-col items-start gap-10 py-20 md:flex-row md:items-end md:justify-between md:py-28">
        <h2 id="cta-judul" className="h2-display max-w-[16ch] text-white">
          Sebelum beli laptop baru, <span className="serif-accent">cek dulu yang lama.</span>
        </h2>
        <Button to="/cek" variant="charcoal" icon="arrow-right">
          Mulai cek · ±3 menit
        </Button>
      </div>
    </section>
  );
}
