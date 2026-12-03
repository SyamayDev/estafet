import {
  biosLabel,
  ramLabel,
  secureBootLabel,
  skillLabel,
  storageLabel,
  storageTypeLabel,
  systemTypeLabel,
  tpmLabel,
  useLabel,
  windowsVersionLabel,
  type Answers,
} from '../../../lib/answers';

type Row = { q: string; a: string; step: number };

export function summaryRows(a: Answers): Row[] {
  const dash = 'Belum dijawab';
  return [
    {
      q: 'Laptop',
      a: a.forThisDevice === 'yes' ? 'Laptop ini' : a.forThisDevice === 'no' ? 'Laptop lain' : dash,
      step: 0,
    },
    { q: 'Windows', a: a.windowsVersion ? windowsVersionLabel[a.windowsVersion] : 'Tidak tahu', step: 0 },
    { q: 'Prosesor', a: a.cpuUnknown || !a.cpuText.trim() ? 'Tidak tahu' : a.cpuText.trim(), step: 1 },
    { q: 'RAM', a: a.ramGB === null ? dash : ramLabel(a.ramGB), step: 2 },
    {
      q: 'Penyimpanan',
      a: `${a.storageGB === null ? dash : storageLabel(a.storageGB)} · ${a.storageType ? storageTypeLabel[a.storageType] : dash}`,
      step: 3,
    },
    { q: 'TPM', a: a.tpm ? tpmLabel[a.tpm] : dash, step: 4 },
    { q: 'BIOS Mode', a: a.biosMode ? biosLabel[a.biosMode] : dash, step: 5 },
    { q: 'Secure Boot State', a: a.secureBoot ? secureBootLabel[a.secureBoot] : dash, step: 5 },
    { q: 'Tipe sistem', a: a.systemType ? systemTypeLabel[a.systemType] : dash, step: 6 },
    { q: 'Dipakai untuk', a: a.uses.length ? a.uses.map((u) => useLabel[u]).join('; ') : '—', step: 7 },
    { q: 'Kenyamanan teknis', a: a.skill ? skillLabel[a.skill] : '—', step: 7 },
    {
      q: 'Tampilan mirip Windows',
      a: a.windowsLook === 'ya' ? 'Ya' : a.windowsLook === 'tidak' ? 'Tidak masalah' : '—',
      step: 7,
    },
  ];
}

export function StepSummary({ answers, onEdit }: { answers: Answers; onEdit: (step: number) => void }) {
  return (
    <table className="w-full border-collapse text-left text-[15px]">
      <caption className="sr-only">Ringkasan jawaban</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Pertanyaan</th>
          <th scope="col">Jawabanmu</th>
          <th scope="col">Ubah</th>
        </tr>
      </thead>
      <tbody>
        {summaryRows(answers).map((r) => (
          <tr key={r.q} className="border-b border-line-dark align-top">
            <th scope="row" className="eyebrow-sm w-[34%] py-3.5 pr-4 font-medium text-muted-on-dark">
              {r.q}
            </th>
            <td className="break-words py-3.5 pr-4 font-mono text-[14px] text-sand">{r.a}</td>
            <td className="py-3 text-right">
              <button
                type="button"
                onClick={() => onEdit(r.step)}
                className="text-[15px] text-blue-300 underline decoration-1 underline-offset-[3px] hover:underline-offset-4"
                aria-label={`Ubah ${r.q}`}
              >
                Ubah
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
