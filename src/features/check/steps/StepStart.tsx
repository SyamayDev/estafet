import { ChoiceGroup } from '../../../components/ui/ChoiceGroup';
import type { WindowsVersion } from '../../../lib/answers';
import { archReadout, ramReadout, systemReadout } from '../../../lib/detect';
import { Kbd, needsWindowsQuestion, type StepProps } from './shared';

export function StepStart({ answers, update, detected }: StepProps) {
  const rows: [string, string][] = detected
    ? [
        ['Sistem', systemReadout(detected)],
        ['Arsitektur', archReadout(detected)],
        ['Thread prosesor', detected.logicalCores !== null ? String(detected.logicalCores) : 'tidak terbaca'],
        ['RAM (perkiraan browser)', ramReadout(detected)],
      ]
    : [];

  const askWindows = needsWindowsQuestion(answers, detected);

  return (
    <div className="space-y-10">
      <section aria-labelledby="deteksi-judul" className="rounded-[6px] border border-line-dark bg-charcoal-950">
        <h2 id="deteksi-judul" className="eyebrow border-b border-line-dark px-5 py-3 text-muted-on-dark">
          Yang terbaca dari browser-mu
        </h2>
        <div className="px-5 py-4" aria-live="polite">
          {detected ? (
            <dl className="space-y-2 font-mono text-[14px]">
              {rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-1 gap-x-4 sm:grid-cols-[13rem_1fr]">
                  <dt className="text-muted-on-dark">{k}</dt>
                  <dd className="text-sand">{v}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="font-mono text-[14px] text-muted-on-dark">Membaca…</p>
          )}
          <p className="mt-4 border-t border-line-dark pt-4 text-[14px] leading-relaxed text-muted-on-dark">
            Info ini dibaca di perangkatmu dan tidak dikirim ke mana pun. Browser tidak bisa melihat jenis prosesor,
            TPM, atau Secure Boot, jadi itu akan kita cek bersama.
          </p>
        </div>
      </section>

      <ChoiceGroup
        label="Apakah ini laptop yang mau dicek?"
        layout="list"
        value={answers.forThisDevice}
        onChange={(v) => update({ forThisDevice: v })}
        options={[
          { value: 'yes', label: 'Ya, ini laptop yang mau dicek' },
          { value: 'no', label: 'Bukan, aku mengisi untuk laptop lain' },
        ]}
      />

      {askWindows && (
        <div className="space-y-3">
          <ChoiceGroup<WindowsVersion>
            label="Windows apa yang terpasang di laptop itu?"
            value={answers.windowsVersion}
            onChange={(v) => update({ windowsVersion: v })}
            describedBy="winver-bantuan"
            options={[
              { value: '10', label: 'Windows 10' },
              { value: '11', label: 'Windows 11' },
              { value: 'older', label: 'Windows 7 atau 8' },
              { value: 'unknown', label: 'Tidak tahu' },
            ]}
          />
          <p id="winver-bantuan" className="text-[14px] text-muted-on-dark">
            Tekan <Kbd>Windows</Kbd> + <Kbd>R</Kbd>, ketik <code className="text-sand">winver</code>, lalu{' '}
            <Kbd>Enter</Kbd>.
          </p>
        </div>
      )}
    </div>
  );
}
