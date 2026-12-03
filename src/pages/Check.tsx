import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { Button } from '../components/ui/Button';
import { definite, needsWindowsQuestion } from '../features/check/steps/shared';
import { steps } from '../features/check/steps';
import { StepSummary } from '../features/check/steps/StepSummary';
import { WizardShell } from '../features/check/WizardShell';
import { loadStored, SUMMARY_STEP, useWizardStore } from '../features/check/wizardStore';
import { emptyAnswers } from '../lib/answers';
import { detect, type AutoDetect } from '../lib/detect';
import { usePageMeta } from '../lib/usePageMeta';

const FIRMWARE_STEP = 4;

export default function Check() {
  usePageMeta(
    'Cek laptopmu',
    'Pemeriksaan kelayakan Windows 11 dalam 8 langkah. Semua jawaban diproses di browser-mu dan tidak dikirim ke server.',
  );
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();

  // "?ulang=firmware" (dari panduan firmware): jawaban lain dipertahankan, TPM & firmware ditanya ulang.
  const { answers, step, update, goTo, reset } = useWizardStore(() => {
    const stored = loadStored() ?? { answers: emptyAnswers(), step: 0 };
    if (params.get('ulang') === 'firmware') {
      return {
        answers: { ...stored.answers, tpm: null, biosMode: null, secureBoot: null, healthCheck: null },
        step: FIRMWARE_STEP,
      };
    }
    return stored;
  });

  useEffect(() => {
    if (params.has('ulang')) setParams({}, { replace: true });
  }, [params, setParams]);

  const [detected, setDetected] = useState<AutoDetect | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    let alive = true;
    detect()
      .then((d) => alive && setDetected(d))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  // Langkah tipe sistem: pilihkan default kalau deteksi membaca x86 64-bit.
  useEffect(() => {
    if (
      step === 6 &&
      answers.systemType === null &&
      answers.forThisDevice === 'yes' &&
      detected?.architecture === 'x86' &&
      detected.bitness === '64'
    ) {
      update({ systemType: 'x64-64', systemTypeAuto: true });
    }
  }, [step, answers.systemType, answers.forThisDevice, detected, update]);

  const isSummary = step >= SUMMARY_STEP;
  const def = isSummary ? null : steps[step];

  const next = (): boolean => {
    if (!def) return false;
    if (!def.valid(answers, detected)) {
      setError('Pilih jawaban dulu. Kalau tidak yakin, pilih "Tidak tahu".');
      return false;
    }
    if (step === 0 && answers.forThisDevice === 'yes' && !needsWindowsQuestion(answers, detected)) {
      // Versi Windows terbaca pasti dari browser ini.
      if (detected && definite(detected.windowsVersion)) update({ windowsVersion: detected.windowsVersion });
    }
    setError(null);
    setCleared(false);
    goTo(step + 1);
    return true;
  };

  const back = () => {
    setError(null);
    goTo(step - 1);
  };

  if (isSummary) {
    return (
      <WizardShell
        step={step}
        isSummary
        title="Cek ulang jawabanmu"
        error={null}
        onBack={back}
        onNext={() => undefined}
        onEnter={() => false}
        footer={
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <Button onClick={() => navigate('/hasil')} icon="arrow-right">
              Lihat hasil
            </Button>
            <Button
              variant="text"
              onClick={() => {
                reset();
                setCleared(true);
              }}
            >
              Hapus jawabanku
            </Button>
          </div>
        }
      >
        <StepSummary
          answers={answers}
          onEdit={(s) => {
            setError(null);
            goTo(s);
          }}
        />
      </WizardShell>
    );
  }

  if (!def) return null;
  const Body = def.Body;

  return (
    <WizardShell
      step={step}
      isSummary={false}
      title={def.title}
      help={def.help}
      error={error}
      onBack={back}
      onNext={next}
      onEnter={next}
    >
      {cleared && step === 0 && (
        <p role="status" className="mb-8 border-l-[3px] border-blue-300 pl-4 text-[15px] text-sand">
          Jawabanmu sudah dihapus dari browser ini.
        </p>
      )}
      <Body answers={answers} update={update} detected={detected} />
    </WizardShell>
  );
}
