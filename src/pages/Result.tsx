import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Button } from '../components/ui/Button';
import { HealthCheckBlock } from '../features/result/HealthCheckBlock';
import { PathList } from '../features/result/PathList';
import { ciaByPath } from '../features/result/pathContent';
import { ShareBar } from '../features/result/ShareBar';
import { SpecSheet } from '../features/result/SpecSheet';
import { VerdictHeader } from '../features/result/VerdictHeader';
import { clearAnswers, loadAnswers, saveAnswers } from '../features/check/wizardStore';
import type { Answers, HealthCheck } from '../lib/answers';
import { distroInputFrom, recommendDistros, recommendPaths } from '../lib/recommend';
import { decodeAnswers, readShareHash } from '../lib/share';
import { usePageMeta } from '../lib/usePageMeta';
import { evaluate } from '../lib/verdict';

type Source = { kind: 'hash'; answers: Answers } | { kind: 'session'; answers: Answers } | { kind: 'broken' } | { kind: 'empty' };

function readSource(hash: string): Source {
  const data = readShareHash(hash);
  if (hash.startsWith('#r=')) {
    if (!data) return { kind: 'broken' };
    const decoded = decodeAnswers(data);
    return decoded.ok ? { kind: 'hash', answers: decoded.answers } : { kind: 'broken' };
  }
  const stored = loadAnswers();
  return stored ? { kind: 'session', answers: stored } : { kind: 'empty' };
}

function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <section className="container-x section-y">
      <p className="eyebrow text-muted-on-dark">Hasil pemeriksaan</p>
      <h1 className="h2-display mt-6 max-w-[20ch] text-sand">{title}</h1>
      <p className="measure mt-6 text-muted-on-dark">{text}</p>
      <div className="mt-10">
        <Button to="/cek" icon="arrow-right">
          Mulai cek
        </Button>
      </div>
    </section>
  );
}

export default function Result() {
  usePageMeta(
    'Hasil pemeriksaan',
    'Hasil kelayakan Windows 11 dan jalur yang disarankan untuk laptopmu. Dihitung di browser, tidak dikirim ke server.',
  );
  const location = useLocation();
  const navigate = useNavigate();
  const source = useMemo(() => readSource(location.hash), [location.hash]);
  const [override, setOverride] = useState<{ hash: string; healthCheck: HealthCheck | null } | null>(null);

  if (source.kind === 'broken') {
    return (
      <EmptyState
        title="Tautan hasil ini rusak atau sudah kedaluwarsa."
        text="Isinya tidak bisa dibaca. Kamu bisa mengulang pemeriksaan; hanya butuh sekitar 3 menit."
      />
    );
  }
  if (source.kind === 'empty') {
    return (
      <EmptyState
        title="Belum ada jawaban untuk dihitung."
        text="Jawabanmu disimpan di tab ini saja dan hilang saat tab ditutup. Mulai pemeriksaan untuk melihat hasil."
      />
    );
  }

  const healthCheck =
    override && override.hash === location.hash ? override.healthCheck : source.answers.healthCheck;
  const answers: Answers = { ...source.answers, healthCheck };

  return (
    <ResultView
      answers={answers}
      showHealthCheck={evaluate({ ...answers, healthCheck: null }).verdict === 'check'}
      onHealthCheck={(v) => {
        setOverride({ hash: location.hash, healthCheck: v });
        // Simpan keputusan ini di state wizard (tab ini) kalau sumbernya dari wizard.
        if (source.kind === 'session') saveAnswers({ ...source.answers, healthCheck: v });
      }}
      onRestart={() => {
        clearAnswers();
        navigate('/cek');
      }}
    />
  );
}

type ViewProps = {
  answers: Answers;
  showHealthCheck: boolean;
  onHealthCheck: (v: HealthCheck | null) => void;
  onRestart: () => void;
};

function ResultView({ answers, showHealthCheck, onHealthCheck, onRestart }: ViewProps) {
  const result = evaluate(answers);
  const distros = recommendDistros(distroInputFrom(answers));
  const paths = recommendPaths(result, answers, distros.distros.length);
  const top = paths[0]?.id;
  const cia = top ? ciaByPath[top] : [];

  return (
    <>
      <VerdictHeader result={result} answers={answers} topPath={top} />
      {showHealthCheck && (
        <div className="pt-12">
          <HealthCheckBlock value={answers.healthCheck} onChange={onHealthCheck} />
        </div>
      )}
      <SpecSheet result={result} answers={answers} />
      <div className="border-t border-line-dark">
        <PathList paths={paths} verdict={result.verdict} distros={distros} />
      </div>

      <section aria-labelledby="cia-ringkas" className="border-t border-line-dark">
        <div className="container-x py-14 md:py-20">
          <p className="eyebrow text-muted-on-dark">03 — Keamanan di jalur ini</p>
          <h2 id="cia-ringkas" className="h3-title mt-4 text-sand">
            Tiga hal yang dijaga, sesuai CIA Triad
          </h2>
          <dl className="mt-8 border-t border-line-dark">
            {cia.map((line) => (
              <div key={line.letter} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-line-dark py-5 md:grid-cols-[3rem_12rem_1fr]">
                <dt className="serif-accent text-[40px] leading-none text-blue-300" aria-hidden="true">
                  {line.letter}
                </dt>
                <dt className="eyebrow self-center text-muted-on-dark">
                  {line.letter} — {line.name}
                </dt>
                <dd className="col-start-2 text-sand md:col-start-3">{line.text}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12">
            <ShareBar answers={answers} onRestart={onRestart} />
          </div>
          <p className="measure mt-8 text-[14px] text-muted-on-dark">
            Hasil ini perkiraan berdasarkan jawabanmu. Pemeriksa resmi adalah aplikasi PC Health Check dari Microsoft.
          </p>
        </div>
      </section>
    </>
  );
}
