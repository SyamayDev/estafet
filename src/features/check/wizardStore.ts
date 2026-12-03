import { useCallback, useEffect, useState } from 'react';
import { emptyAnswers, type Answers } from '../../lib/answers';
import { answersSchema } from '../../lib/share';
import { ANSWERS_KEY, readJson, removeKey, writeJson } from '../../lib/storage';

export const STEP_COUNT = 8; // langkah bernomor; ringkasan adalah langkah ke-9 (indeks 8)
export const SUMMARY_STEP = STEP_COUNT;

type Stored = { answers: Answers; step: number };

/** Membaca jawaban dari sessionStorage dan memvalidasinya. Data rusak diabaikan. */
export function loadStored(): Stored | null {
  const raw = readJson<{ answers?: unknown; step?: unknown }>('session', ANSWERS_KEY);
  if (!raw) return null;
  const parsed = answersSchema.safeParse(raw.answers);
  if (!parsed.success) return null;
  const step = typeof raw.step === 'number' && raw.step >= 0 && raw.step <= SUMMARY_STEP ? raw.step : 0;
  return { answers: parsed.data, step };
}

export function loadAnswers(): Answers | null {
  return loadStored()?.answers ?? null;
}

export function saveAnswers(answers: Answers, step = SUMMARY_STEP): void {
  writeJson('session', ANSWERS_KEY, { answers, step });
}

export function clearAnswers(): void {
  removeKey('session', ANSWERS_KEY);
}

/** State wizard yang tersimpan di sessionStorage (hilang saat tab ditutup). */
export function useWizardStore(initial?: () => Stored) {
  const [state, setState] = useState<Stored>(
    () => initial?.() ?? loadStored() ?? { answers: emptyAnswers(), step: 0 },
  );

  useEffect(() => {
    writeJson('session', ANSWERS_KEY, state);
  }, [state]);

  const update = useCallback((patch: Partial<Answers>) => {
    setState((s) => ({ ...s, answers: { ...s.answers, ...patch } }));
  }, []);

  const goTo = useCallback((step: number) => {
    setState((s) => ({ ...s, step: Math.max(0, Math.min(SUMMARY_STEP, step)) }));
  }, []);

  const reset = useCallback(() => {
    clearAnswers();
    setState({ answers: emptyAnswers(), step: 0 });
  }, []);

  return { answers: state.answers, step: state.step, update, goTo, reset };
}
