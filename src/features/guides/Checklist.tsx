import { useCallback, useEffect, useState } from 'react';
import { CiaTag, type CiaLetter } from '../../components/ui/CiaTag';
import { RichText } from '../../components/ui/RichText';
import { guideKey, readJson, removeKey, writeJson } from '../../lib/storage';

export type Checks = Record<string, boolean>;

/** Centang panduan disimpan di localStorage (`estafet:v1:guide:{slug}`). */
export function useGuideChecks(slug: string) {
  const key = guideKey(slug);
  const [checks, setChecks] = useState<Checks>(() => readJson<Checks>('local', key) ?? {});

  useEffect(() => {
    setChecks(readJson<Checks>('local', key) ?? {});
  }, [key]);

  const toggle = useCallback(
    (id: string) => {
      setChecks((prev) => {
        const next = { ...prev, [id]: !prev[id] };
        writeJson('local', key, next);
        return next;
      });
    },
    [key],
  );

  const reset = useCallback(() => {
    removeKey('local', key);
    setChecks({});
  }, [key]);

  return { checks, toggle, reset };
}

type CheckRowProps = {
  id: string;
  checked: boolean;
  onToggle: () => void;
  text: string;
  cia?: CiaLetter;
};

export function CheckRow({ id, checked, onToggle, text, cia }: CheckRowProps) {
  const inputId = `cek-${id.replace(/[^a-z0-9-]/gi, '-')}`;
  return (
    <div className="flex items-start gap-3">
      <input
        id={inputId}
        type="checkbox"
        checked={checked}
        onChange={onToggle}
        className="mt-[5px] h-[18px] w-[18px] shrink-0 cursor-pointer accent-blue"
      />
      <div className="min-w-0">
        <label htmlFor={inputId} className={`cursor-pointer ${checked ? 'text-muted-on-dark line-through decoration-1' : 'text-sand'}`}>
          <RichText text={text} />
        </label>
        {cia && (
          <span className="ml-2 inline-block align-middle">
            <CiaTag letter={cia} />
          </span>
        )}
      </div>
    </div>
  );
}

type ChecklistProps = {
  stepId: string;
  items: { id: string; text: string; cia?: CiaLetter }[];
  checks: Checks;
  toggle: (id: string) => void;
};

export function Checklist({ stepId, items, checks, toggle }: ChecklistProps) {
  return (
    <ul className="space-y-3 rounded-[6px] border border-line-dark p-4 md:p-5">
      {items.map((item) => {
        const id = `${stepId}:${item.id}`;
        return (
          <li key={id}>
            <CheckRow id={id} checked={!!checks[id]} onToggle={() => toggle(id)} text={item.text} cia={item.cia} />
          </li>
        );
      })}
    </ul>
  );
}
