// Transkrip video penjelasan (Bagian 8.3), teks persis.
export const TRANSCRIPT = [
  '14 Oktober 2025. Hari itu, Windows 10 berhenti menerima update keamanan gratis.',
  'Kenalkan Raka, mahasiswa. Laptopnya dibeli tahun 2017: Intel Core i5-7200U, RAM 4 GB, kondisinya masih sehat. Tapi laptop ini tidak memenuhi syarat Windows 11.',
  'Pilihan yang biasanya ditawarkan ada dua: beli laptop baru, yang mahal dan membuat laptop lama jadi limbah, atau tetap memakai Windows 10 tanpa update, yang gratis tapi makin rawan diserang. Dua-duanya merugikan.',
  'Hingga 400 juta komputer bisa tersingkir karena syarat Windows 11 (perkiraan US PIRG; Canalys memperkirakan 240 juta). Itu berarti sekitar 1,5 juta ton calon limbah elektronik.',
  'Kenapa laptop tanpa update berbahaya? Keamanan informasi punya tiga pilar: C, I, dan A.',
  'Confidentiality, atau kerahasiaan: hanya yang berhak boleh membaca datamu. Celah yang tidak ditambal bisa membuat file dan password-mu terbaca orang lain.',
  'Integrity, atau integritas: data tidak boleh diubah diam-diam, misalnya nomor rekening tujuan transfer yang ditukar.',
  'Availability, atau ketersediaan: data dan laptop harus bisa dipakai saat dibutuhkan. Ransomware bisa mengunci file, termasuk skripsimu.',
  'Estafet. Pass the baton, keep it on. Jangan buang laptopmu; oper ke jalur berikutnya.',
  'Cara kerjanya: cek spesifikasi laptopmu, putuskan apakah bisa naik ke Windows 11 atau perlu pindah sistem, lalu pindah dengan panduan langkah demi langkah: backup data, cocokkan checksum, aktifkan enkripsi dan 2FA.',
  'Cek laptopmu sebelum membuangnya. Gratis, tanpa login, dan datamu tetap di perangkatmu. Another lap, not the scrap.',
];

export function Transcript() {
  return (
    <details className="group mt-6 rounded-[6px] border border-line-dark">
      <summary className="flex items-center justify-between gap-3 px-5 py-4 text-[15px] font-medium text-sand">
        Transkrip
        <span aria-hidden="true" className="font-mono text-[13px] text-muted-on-dark group-open:hidden">
          + buka
        </span>
        <span aria-hidden="true" className="hidden font-mono text-[13px] text-muted-on-dark group-open:inline">
          − tutup
        </span>
      </summary>
      <div className="space-y-4 border-t border-line-dark px-5 py-6">
        {TRANSCRIPT.map((p) => (
          <p key={p.slice(0, 24)} className="measure text-sand">
            {p}
          </p>
        ))}
      </div>
    </details>
  );
}
