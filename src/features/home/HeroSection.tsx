import { Button, buttonClass } from '../../components/ui/Button';
import { Footnote } from '../../components/ui/Footnote';
import { InventoryTag } from '../../components/ui/InventoryTag';
import { Reveal } from '../../components/ui/Reveal';
import { heroExampleTag } from '../../data/heroExample';
import { durationLabel } from '../../video/timing';
import { HeroIllustration } from './HeroIllustration';
import { heroPhotoUrl } from './heroPhoto';

const stats = [
  { value: '240–400 jt', text: 'komputer bisa tersingkir karena tidak memenuhi syarat Windows 11', notes: [2, 1] },
  { value: '43%', text: 'komputer Windows 10 dalam sebuah studi 2022 tidak bisa naik ke Windows 11', notes: [1] },
  { value: '12.10.2027', text: 'batas akhir ESU gratis untuk perangkat pribadi', notes: [4] },
];

export function HeroSection() {
  return (
    <section aria-labelledby="hero-judul" className="relative overflow-hidden">
      <div className="container-x grid grid-cols-1 gap-14 pb-20 pt-14 md:pt-20 lg:grid-cols-12 lg:gap-6 lg:pb-28">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow text-muted-on-dark">Pemeriksa kelayakan laptop Windows 10</p>
          </Reveal>
          <Reveal index={1}>
            <h1 id="hero-judul" className="h1-display mt-6 text-sand">
              Windows 10 berhenti.
              <br />
              <span className="serif-accent">Laptopmu belum.</span>
            </h1>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-8 max-w-[36rem] text-[17px] text-sand md:text-[19px] md:leading-relaxed">
              Cek dalam sekitar 3 menit apakah laptopmu bisa naik ke Windows 11. Kalau tidak bisa, Estafet menunjukkan
              sistem pengganti yang cocok dan memandumu pindah dengan aman, langkah demi langkah.
            </p>
          </Reveal>
          <Reveal index={3}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button to="/cek" icon="arrow-right">
                Cek laptopku
              </Button>
              <a href="#video" className={buttonClass('outline')}>
                Tonton penjelasan · {durationLabel()}
              </a>
            </div>
            <p className="eyebrow-sm mt-6 text-muted-on-dark">
              Gratis · Tanpa login · Spesifikasimu tidak dikirim ke server
            </p>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <Reveal index={2} className="relative">
            {heroPhotoUrl ? (
              <img
                src={heroPhotoUrl}
                alt="Tumpukan perangkat elektronik bekas, foto hitam-putih"
                width={1200}
                height={1400}
                className="aspect-[6/7] w-full rounded-[6px] object-cover"
                style={{ filter: 'grayscale(1) contrast(1.1)' }}
              />
            ) : (
              <div className="rounded-[6px] border border-line-dark p-2 sm:p-4">
                <HeroIllustration />
              </div>
            )}
            <InventoryTag
              className="relative mt-4 max-w-sm lg:absolute lg:-bottom-12 lg:left-4 lg:mt-0 lg:w-[23rem]"
              title={heroExampleTag.title}
              summary={heroExampleTag.summary}
              rows={[
                { label: 'Windows 11', value: heroExampleTag.windows11 },
                { label: 'Saran', value: heroExampleTag.suggestion },
                { label: 'Status', value: heroExampleTag.status },
              ]}
            />
          </Reveal>
        </div>
      </div>

      <div className="container-x pb-14">
        <dl className="grid grid-cols-1 border-y border-line-dark sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal
              key={s.value}
              index={i}
              className={`py-6 sm:px-6 sm:py-7 ${i > 0 ? 'border-t border-line-dark sm:border-l sm:border-t-0' : 'sm:pl-0'}`}
            >
              <dt className="font-mono text-[clamp(2rem,3.6vw,3rem)] font-medium leading-none tabular text-sand">
                {s.value}
                <Footnote n={s.notes} />
              </dt>
              <dd className="mt-3 max-w-[30ch] text-[15px] leading-snug text-muted-on-dark">{s.text}</dd>
            </Reveal>
          ))}
        </dl>
        <p className="eyebrow-sm mt-5 text-muted-on-dark">
          Data dari&nbsp;&nbsp;<span className="text-sand">US PIRG · Canalys · Microsoft</span>
        </p>
      </div>
    </section>
  );
}
