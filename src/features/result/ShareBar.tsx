import { useRef, useState } from 'react';
import { Button } from '../../components/ui/Button';
import type { Answers } from '../../lib/answers';
import { shareUrl } from '../../lib/share';

type Props = { answers: Answers; onRestart: () => void };

export function ShareBar({ answers, onRestart }: Props) {
  const [status, setStatus] = useState<string | null>(null);
  const [fallback, setFallback] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const copy = async () => {
    const url = shareUrl(window.location.origin, answers);
    try {
      await navigator.clipboard.writeText(url);
      setFallback(null);
      setStatus('Tautan disalin. Hasilnya tersimpan di tautan itu sendiri, bukan di server.');
    } catch {
      // Clipboard bisa diblokir; tampilkan tautan untuk disalin manual.
      setFallback(url);
      setStatus('Salin tautan di bawah ini secara manual.');
      requestAnimationFrame(() => inputRef.current?.select());
    }
  };

  return (
    <div className="no-print">
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline" icon="copy" iconPosition="start" onClick={copy}>
          Salin tautan hasil
        </Button>
        <Button variant="outline" icon="printer" iconPosition="start" onClick={() => window.print()}>
          Simpan sebagai PDF
        </Button>
        <Button variant="text" onClick={onRestart}>
          Ulangi pemeriksaan
        </Button>
      </div>
      <p role="status" aria-live="polite" className="mt-3 min-h-6 text-[14px] text-muted-on-dark">
        {status}
      </p>
      {fallback && (
        <input
          ref={inputRef}
          readOnly
          value={fallback}
          aria-label="Tautan hasil"
          className="mt-2 w-full rounded-[4px] border border-line-dark bg-charcoal-950 px-3 py-2 font-mono text-[13px] text-sand"
          onFocus={(e) => e.currentTarget.select()}
        />
      )}
    </div>
  );
}
