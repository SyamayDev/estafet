# Folder Laporan — Proyek Estafet (Kelompok 6)

| Berkas | Isi |
|---|---|
| `Laporan_Akhir_Kelompok6_Estafet.docx` | Laporan akhir (Word). Daftar Isi/Tabel/Gambar sudah diperbarui oleh Microsoft Word. |
| `Laporan_Akhir_Kelompok6_Estafet.pdf` | Ekspor PDF dari Word (49 halaman; BAB I–V 35 halaman). |
| `FAKTA.md` | Daftar fakta yang dipakai laporan beserta asalnya. |
| `OUTLINE.md` | Kerangka laporan. |
| `CATATAN_KEKURANGAN.md` | Hal yang dilewati karena datanya tidak ada atau sumbernya tidak bisa diverifikasi. |
| `src/content.py` | Seluruh isi laporan (sumber yang disunting bila ada revisi). |
| `assets/logo-usu.png` | Logo untuk cover. |
| `dokumentasi/` | Tangkapan layar situs dan cuplikan video yang dipakai di laporan. |
| `bukti/` | Keluaran `typecheck`, `test`, `build`, dan `check:videos` saat laporan disusun. |
| `tools/` | Alat bantu: pembuat docx, pemeriksa laporan, skrip Playwright (screenshot & pengujian skenario), render cuplikan video, dan hasil pengujian (`qa-results*.json`). |

## Membangun ulang setelah revisi

```bash
# 1. Sunting laporan/src/content.py
# 2. Bangun .docx (Python 3.11, virtualenv di laporan/tools/.venv berisi python-docx, pymupdf, pillow)
laporan/tools/.venv/Scripts/python -I laporan/tools/build_report.py
```

Lalu perbarui field dan ekspor PDF dengan Word (PowerShell, dari folder `laporan`):

```powershell
$path = (Resolve-Path "Laporan_Akhir_Kelompok6_Estafet.docx").Path
$pdf  = [System.IO.Path]::ChangeExtension($path, ".pdf")
$word = New-Object -ComObject Word.Application
$word.Visible = $false; $word.DisplayAlerts = 0
$doc = $word.Documents.Open($path)
$doc.Fields.Update() | Out-Null
foreach ($t in $doc.TablesOfContents) { $t.Update() }
$doc.Save(); $doc.ExportAsFixedFormat($pdf, 17); $doc.Close(); $word.Quit()
```

Terakhir jalankan pemeriksaan otomatis (tanda pisah panjang, placeholder, warna, sitasi, penomoran):

```bash
laporan/tools/.venv/Scripts/python -I laporan/tools/check_report.py
```

## Mengulang screenshot dan pengujian skenario

```bash
npm run build && npm run preview -- --port 4173     # di root repo, biarkan berjalan
cd laporan/tools && npm install && npx playwright install chromium
node screenshots.mjs            # → laporan/dokumentasi/*.jpg
node video-stills.mjs --dokumentasi
node qa-scenarios.mjs && node qa-guides.mjs && node qa-misc.mjs
```
