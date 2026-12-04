# -*- coding: utf-8 -*-
"""Pemeriksaan otomatis laporan (PROMPT_LAPORAN Bagian 10.2) atas .docx dan .pdf hasil Word."""
import re
import sys
import zipfile
from pathlib import Path

import pymupdf

LAPORAN = Path(__file__).resolve().parents[1]
DOCX = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else LAPORAN / "Laporan_Akhir_Kelompok6_Estafet.docx"
PDF = DOCX.with_suffix(".pdf")
sys.path.insert(0, str(LAPORAN / "src"))
import content as C  # noqa: E402

problems = []
pdf = pymupdf.open(PDF)
pages = [p.get_text() for p in pdf]
text = "\n".join(pages)
flat = re.sub(r"\s+", " ", text)

# 1. Tanda pisah panjang.
n_em = text.count("—")
print("Tanda pisah panjang (—):", n_em)
if n_em:
    problems.append("ada tanda pisah panjang")

# 2. Placeholder dan sisa draf.
for pat in ["TODO", "lorem", "ipsum", "()", "[]", "{T:", "{G:", "XXX", "Error! Reference", "Error! Bookmark"]:
    if pat.lower() in text.lower():
        problems.append(f"ditemukan '{pat}'")
print("Placeholder:", "tidak ada" if not any("ditemukan" in p for p in problems) else problems)

# 3. Kata dan frasa yang dihindari.
banned = ["krusial", "holistik", "komprehensif", "inovatif", "revolusioner", "memainkan peran penting",
          "sangat penting untuk dicatat", "menariknya", "lebih lanjut lagi", "secara keseluruhan dapat disimpulkan",
          "signifikan", "di era digital", "seiring perkembangan", "dalam dunia yang semakin", "tidak dapat dipungkiri"]
found = [w for w in banned if w in flat.lower()]
found += [w for w in (" kami ", " kita ") if w in f" {flat.lower()} "]
print("Kata terlarang:", found or "tidak ada")
if found:
    problems.append(f"kata terlarang {found}")

# 4. Lembar pengesahan / tanda tangan.
for w in ("LEMBAR PENGESAHAN", "tanda tangan", "Tanda Tangan"):
    if w in text:
        problems.append(f"ada '{w}'")

# 5. Warna teks: hanya isi dokumen, footer, dan gaya yang benar-benar dipakai.
with zipfile.ZipFile(DOCX) as z:
    doc_xml = z.read("word/document.xml").decode("utf-8")
    foot_xml = "".join(z.read(n).decode("utf-8") for n in z.namelist() if re.match(r"word/footer\d*\.xml", n))
    styles_xml = z.read("word/styles.xml").decode("utf-8")
used = set(re.findall(r'w:(?:pStyle|rStyle|tblStyle) w:val="([^"]+)"', doc_xml + foot_xml)) | {"Normal"}
used_style_xml = "".join(m.group(0) for m in re.finditer(r'<w:style [^>]*w:styleId="([^"]+)".*?</w:style>', styles_xml, re.S)
                         if m.group(1) in used)
scope = doc_xml + foot_xml + used_style_xml
colors = set(re.findall(r'<w:color w:val="([0-9A-Fa-f]{6}|auto)"', scope))
fills = set(re.findall(r'w:fill="([0-9A-Fa-f]{6}|auto)"', scope))
theme_colors = set(re.findall(r'w:themeColor="(\w+)"', scope))
underline = re.findall(r'<w:u w:val="(?!none)', scope)
print("Gaya terpakai:", sorted(used))
print("Warna teks:", colors, "| fill:", fills, "| themeColor:", theme_colors or "tidak ada", "| garis bawah:", len(underline))
if colors - {"000000", "auto"}:
    problems.append(f"warna teks lain: {colors - {'000000', 'auto'}}")
if fills - {"D9D9D9", "auto"}:
    problems.append(f"fill lain: {fills - {'D9D9D9', 'auto'}}")
if theme_colors:
    problems.append(f"warna tema: {theme_colors}")
if underline:
    problems.append(f"garis bawah: {len(underline)}")

# 6. Sitasi di teks vs daftar pustaka.
all_text = []
for block in C.FRONT + C.MAIN:
    for part in block[1:]:
        if isinstance(part, str):
            all_text.append(part)
        elif isinstance(part, list):
            for item in part:
                if isinstance(item, str):
                    all_text.append(item)
                elif isinstance(item, (list, tuple)):
                    all_text.extend(x for x in item if isinstance(x, str))
                    for x in item:
                        if isinstance(x, list):
                            all_text.extend(y for y in x if isinstance(y, str))
body = " ".join(all_text)
ref_keys = []
for ref in C.REFS:
    m = re.search(r"\((\d{4}[ab]?|t\.t\.(?:-[ab])?)", ref)
    if not m:
        problems.append(f"pustaka tidak terbaca: {ref[:40]}")
        continue
    author = ref[: m.start()].strip().strip("*").rstrip(".").strip()
    ref_keys.append((author, m.group(1)))
missing = []
for author, year in ref_keys:
    multi = author.split(",")[0].strip()
    short = multi if author.startswith(("End of 10", "Zorin Group", "Remotion AG", "World Wide")) else multi.split()[0]
    if author.startswith("China joins"):
        short = "China joins Europe"
    if author == "World Wide Web Consortium":
        ok = "W3C], 2025" in body or "W3C, 2025" in body
    else:
        ok = re.search(re.escape(short) + r"[^()]{0,40}?\(?\s*" + re.escape(year.split(",")[0]), body) is not None \
            or re.search(re.escape(short) + r"[^.]{0,30}, " + re.escape(year), body) is not None
    if not ok:
        missing.append(f"{author} ({year})")
print("Pustaka yang tidak dikutip di teks:", missing or "tidak ada")
if missing:
    problems.append(f"pustaka tidak dikutip: {missing}")

cited = set(re.findall(r"[(;] ?([A-Z][A-Za-z ]+?)(?: dkk\.)?, (\d{4}[ab]?|t\.t\.(?:-[ab])?)[);]", body))
cited |= set(re.findall(r"([A-Z][a-z]+)(?: dkk\.)? \((\d{4}[ab]?)\)", body))
ref_pairs = {(a.split(",")[0].strip().split()[0], y) for a, y in ref_keys}
ref_pairs |= {(a.split(",")[0].strip().split()[-1], y) for a, y in ref_keys}  # mis. "Zorin Group (2026a)"
uncited = sorted({c for c in cited if (c[0].split()[0], c[1]) not in ref_pairs})
print("Sitasi tanpa entri pustaka:", uncited or "tidak ada")
if uncited:
    problems.append(f"sitasi tanpa pustaka: {uncited}")

# 7. Halaman kosong.
blank = [i + 1 for i, t in enumerate(pages) if len(t.strip()) < 5]
print("Halaman kosong:", blank or "tidak ada")
if blank:
    problems.append(f"halaman kosong {blank}")

# 8. Penomoran halaman: nomor = blok teks terbawah yang pendek.
def page_number(page):
    blocks = [b for b in page.get_text("blocks") if b[4].strip()]
    if not blocks:
        return ""
    low = max(blocks, key=lambda b: b[1])
    txt = low[4].strip()
    return txt if low[1] > page.rect.height * 0.88 and len(txt) <= 5 else ""


nums = [page_number(p) for p in pdf]
first_bab = next(i for i, t in enumerate(pages) if re.search(r"^BAB I\s*$", t, re.M))
print("Cover tanpa nomor:", nums[0] == "")
print("Nomor halaman depan:", nums[1:first_bab])
print("BAB I di halaman PDF", first_bab + 1, "bernomor", nums[first_bab], "| terakhir:", nums[-1])
if nums[0] != "":
    problems.append("cover bernomor")
if nums[first_bab] != "1":
    problems.append("BAB I tidak bernomor 1")
expected = [str(i) for i in range(1, len(pages) - first_bab + 1)]
if nums[first_bab:] != expected:
    problems.append("nomor halaman isi tidak berurutan")

# 9. Penomoran tabel/gambar urut.
for kind in ("Tabel", "Gambar"):
    nums = re.findall(rf"^{kind} (\d+)\.(\d+) ", text, re.M)
    seq = {}
    for ch, n in nums:
        seq.setdefault(int(ch), []).append(int(n))
    bad = {ch: v for ch, v in seq.items() if sorted(set(v)) != list(range(1, max(v) + 1))}
    print(f"Penomoran {kind}:", {ch: max(v) for ch, v in seq.items()}, "lompat" if bad else "urut")
    if bad:
        problems.append(f"{kind} lompat {bad}")

# 10. Jumlah halaman isi BAB I–V.
pustaka = next(i for i, t in enumerate(pages) if re.search(r"^DAFTAR PUSTAKA\s*$", t, re.M) and i > first_bab)
print(f"Total halaman PDF: {len(pages)}; BAB I–V: {pustaka - first_bab} halaman")

print("\nMASALAH:" if problems else "\nSemua pemeriksaan otomatis lulus.")
for p in problems:
    print(" -", p)
