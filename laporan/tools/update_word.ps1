# Memperbarui Daftar Isi/field di Word, menyimpan, lalu mengekspor PDF.
# Aman bila Word milik pengguna sedang terbuka: dokumen lain tidak disentuh dan Word tidak ditutup.
# Pakai: powershell -File laporan\tools\update_word.ps1 -Path laporan\Laporan_Akhir_Kelompok6_Estafet.docx
param([Parameter(Mandatory = $true)][string]$Path)

$full = (Resolve-Path $Path).Path
$pdf = [System.IO.Path]::ChangeExtension($full, ".pdf")
$m = [Type]::Missing

$word = New-Object -ComObject Word.Application
$shared = $word.Documents.Count -gt 0   # true = instance Word yang sedang dipakai pengguna
if (-not $shared) {
  $word.Visible = $false
  $word.DisplayAlerts = 0
}

try {
  # Open(FileName, ConfirmConversions, ReadOnly, AddToRecentFiles, ..., Visible)
  $doc = $word.Documents.Open($full, $false, $false, $false, $m, $m, $m, $m, $m, $m, $m, $false)
  $doc.Fields.Update() | Out-Null
  foreach ($t in $doc.TablesOfContents) { $t.Update() }
  $doc.Fields.Update() | Out-Null
  foreach ($t in $doc.TablesOfContents) { $t.UpdatePageNumbers() }
  $doc.Save()
  $doc.ExportAsFixedFormat($pdf, 17)
  "Halaman: " + $doc.ComputeStatistics(2)
  $doc.Close($false)
}
finally {
  if (-not $shared) { $word.Quit() }
}
"Instance Word bersama: $shared"
"PDF: $pdf"
