# -*- coding: utf-8 -*-
"""Membangun laporan/Laporan_Akhir_Kelompok6_Estafet.docx dari laporan/src/content.py.

Pakai:  laporan/tools/.venv/Scripts/python -I laporan/tools/build_report.py
"""
import re
import sys
from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK, WD_TAB_ALIGNMENT, WD_TAB_LEADER
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from PIL import Image

LAPORAN = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(LAPORAN / "src"))
import content as C  # noqa: E402

OUT = LAPORAN / "Laporan_Akhir_Kelompok6_Estafet.docx"
FONT = "Times New Roman"
BLACK = RGBColor(0, 0, 0)
TEXT_WIDTH_CM = 15.92
MAX_FIG_HEIGHT_CM = 17.5


# ── Utilitas XML ─────────────────────────────────────────────────────────

def el(tag, **attrs):
    e = OxmlElement(tag)
    for k, v in attrs.items():
        e.set(qn(k), str(v))
    return e


def fix_rpr_fonts(rpr):
    """Paksa Times New Roman di semua skrip dan buang font tema."""
    rfonts = rpr.find(qn("w:rFonts"))
    if rfonts is None:
        rfonts = el("w:rFonts")
        rpr.insert(0, rfonts)
    for a in ("w:asciiTheme", "w:hAnsiTheme", "w:eastAsiaTheme", "w:cstheme"):
        rfonts.attrib.pop(qn(a), None)
    for a in ("w:ascii", "w:hAnsi", "w:eastAsia", "w:cs"):
        rfonts.set(qn(a), FONT)


def force_black(rpr):
    color = rpr.find(qn("w:color"))
    if color is None:
        color = el("w:color")
        rpr.append(color)
    color.set(qn("w:val"), "000000")
    for a in ("w:themeColor", "w:themeShade", "w:themeTint"):
        color.attrib.pop(qn(a), None)


def style_font(style, size=12, bold=False, italic=False):
    style.font.name = FONT
    style.font.size = Pt(size)
    style.font.bold = bold
    style.font.italic = italic
    style.font.underline = False
    style.font.color.rgb = BLACK
    rpr = style.element.get_or_add_rPr()
    fix_rpr_fonts(rpr)
    force_black(rpr)


def para_fmt(style, align=WD_ALIGN_PARAGRAPH.JUSTIFY, first=0.0, left=0.0, before=0, after=0,
             spacing=1.5, keep_next=False, page_break=False):
    pf = style.paragraph_format
    pf.alignment = align
    pf.first_line_indent = Cm(first)
    pf.left_indent = Cm(left)
    pf.right_indent = Cm(0)
    pf.space_before = Pt(before)
    pf.space_after = Pt(after)
    pf.line_spacing = spacing
    pf.widow_control = True
    pf.keep_with_next = keep_next
    pf.page_break_before = page_break


def get_or_create_style(doc, name, style_id=None, base="Normal"):
    styles = doc.styles
    for s in styles:
        if s.name == name:
            return s
    if style_id:
        # Gaya bawaan Word (mis. "toc 1") dibuat langsung dengan nama internalnya.
        xml = el("w:style", **{"w:type": "paragraph", "w:styleId": style_id})
        xml.append(el("w:name", **{"w:val": name}))
        xml.append(el("w:basedOn", **{"w:val": "Normal"}))
        xml.append(el("w:next", **{"w:val": "Normal"}))
        xml.append(el("w:uiPriority", **{"w:val": "39"}))
        xml.append(el("w:unhideWhenUsed"))
        styles.element.append(xml)
        for s in styles:
            if s.name == name:
                return s
        raise RuntimeError(name)
    s = styles.add_style(name, WD_STYLE_TYPE.PARAGRAPH)
    s.base_style = styles[base]
    s.quick_style = True
    return s


def add_tab_stop(style, pos_cm, align=WD_TAB_ALIGNMENT.LEFT, leader=WD_TAB_LEADER.SPACES):
    style.paragraph_format.tab_stops.add_tab_stop(Cm(pos_cm), align, leader)


# ── Gaya ─────────────────────────────────────────────────────────────────

def setup_styles(doc):
    styles = doc.styles

    # Bawaan dokumen: Times New Roman, bahasa Indonesia.
    defaults = styles.element.find(qn("w:docDefaults"))
    rpr_default = defaults.find(qn("w:rPrDefault")).find(qn("w:rPr"))
    fix_rpr_fonts(rpr_default)
    lang = rpr_default.find(qn("w:lang"))
    if lang is None:
        lang = el("w:lang")
        rpr_default.append(lang)
    lang.set(qn("w:val"), "id-ID")
    lang.set(qn("w:eastAsia"), "id-ID")
    lang.set(qn("w:bidi"), "ar-SA")

    normal = styles["Normal"]
    style_font(normal, 12)
    para_fmt(normal, WD_ALIGN_PARAGRAPH.JUSTIFY, first=1.27, spacing=1.5)

    h1 = styles["Heading 1"]
    style_font(h1, 14, bold=True)
    h1.font.all_caps = False
    para_fmt(h1, WD_ALIGN_PARAGRAPH.CENTER, before=0, after=18, spacing=1.5, keep_next=True, page_break=True)

    h2 = styles["Heading 2"]
    style_font(h2, 12, bold=True)
    para_fmt(h2, WD_ALIGN_PARAGRAPH.LEFT, before=6, after=0, spacing=1.5, keep_next=True)

    h3 = styles["Heading 3"]
    style_font(h3, 12, bold=True)
    para_fmt(h3, WD_ALIGN_PARAGRAPH.LEFT, before=3, after=0, spacing=1.5, keep_next=True)

    for level, indent in ((1, 0.0), (2, 0.63), (3, 1.27)):
        s = get_or_create_style(doc, f"toc {level}", style_id=f"TOC{level}")
        style_font(s, 12)
        para_fmt(s, WD_ALIGN_PARAGRAPH.LEFT, left=indent, spacing=1.5)
        add_tab_stop(s, TEXT_WIDTH_CM, WD_TAB_ALIGNMENT.RIGHT, WD_TAB_LEADER.DOTS)

    s = get_or_create_style(doc, "Keterangan Tabel")
    style_font(s, 12, bold=True)
    para_fmt(s, WD_ALIGN_PARAGRAPH.CENTER, before=6, after=6, spacing=1.0, keep_next=True)

    s = get_or_create_style(doc, "Keterangan Gambar")
    style_font(s, 12, bold=True)
    para_fmt(s, WD_ALIGN_PARAGRAPH.CENTER, before=3, after=12, spacing=1.0)

    s = get_or_create_style(doc, "Keterangan Lampiran")
    style_font(s, 11, italic=True)
    para_fmt(s, WD_ALIGN_PARAGRAPH.CENTER, before=3, after=12, spacing=1.0)

    s = get_or_create_style(doc, "Gambar")
    style_font(s, 12)
    para_fmt(s, WD_ALIGN_PARAGRAPH.CENTER, before=6, after=0, spacing=1.0, keep_next=True)

    s = get_or_create_style(doc, "Isi Tabel")
    style_font(s, 11)
    para_fmt(s, WD_ALIGN_PARAGRAPH.LEFT, spacing=1.0)

    s = get_or_create_style(doc, "Daftar Pustaka")
    style_font(s, 12)
    para_fmt(s, WD_ALIGN_PARAGRAPH.LEFT, first=-1.27, left=1.27, after=12, spacing=1.0)

    s = get_or_create_style(doc, "Daftar Angka")
    style_font(s, 12)
    para_fmt(s, WD_ALIGN_PARAGRAPH.JUSTIFY, first=-0.63, left=0.63, spacing=1.5)
    add_tab_stop(s, 0.63)

    s = get_or_create_style(doc, "Daftar Huruf")
    style_font(s, 12)
    para_fmt(s, WD_ALIGN_PARAGRAPH.JUSTIFY, first=-0.63, left=1.27, spacing=1.5)
    add_tab_stop(s, 1.27)

    s = get_or_create_style(doc, "Sampul")
    style_font(s, 12)
    para_fmt(s, WD_ALIGN_PARAGRAPH.CENTER, spacing=1.15)

    # Word membungkus entri TOC (\h) dengan gaya karakter "Hyperlink". Gaya ini didefinisikan lebih dulu
    # sebagai hitam tanpa garis bawah, supaya Word tidak memakai versi bawaannya yang biru.
    hyperlink = None
    for st in styles:
        if st.name == "Hyperlink":
            hyperlink = st
    if hyperlink is None:
        xml = el("w:style", **{"w:type": "character", "w:styleId": "Hyperlink"})
        xml.append(el("w:name", **{"w:val": "Hyperlink"}))
        xml.append(el("w:basedOn", **{"w:val": "DefaultParagraphFont"}))
        xml.append(el("w:uiPriority", **{"w:val": "99"}))
        xml.append(el("w:unhideWhenUsed"))
        rpr = el("w:rPr")
        rpr.append(el("w:color", **{"w:val": "000000"}))
        rpr.append(el("w:u", **{"w:val": "none"}))
        xml.append(rpr)
        styles.element.append(xml)

    # Gaya lain yang mungkin dipakai Word saat memperbarui field.
    for name in ("Footer", "Title", "Caption"):
        try:
            st = styles[name]
        except KeyError:
            continue
        style_font(st, st.font.size.pt if st.font.size else 12, bold=bool(st.font.bold))


# ── Teks dengan markup ───────────────────────────────────────────────────

NUMBERS: dict = {}


def resolve(text):
    def rep(m):
        kind, key = m.group(1), m.group(2)
        num = NUMBERS[(kind, key)]
        return f"{'Tabel' if kind == 'T' else 'Gambar'} {num}"
    return re.sub(r"\{([TG]):([a-z0-9_]+)\}", rep, text)


LITERAL_STAR = "\ue000"  # penanda tanda bintang literal; ditulis "\\*" di content.py


def add_text(p, text, bold=None, size=None, italic_base=False):
    text = resolve(text).replace("\\*", LITERAL_STAR)
    parts = re.split(r"(\*[^*]+\*)", text)
    for part in parts:
        if not part:
            continue
        is_italic = part.startswith("*") and part.endswith("*") and len(part) > 2
        chunk = (part[1:-1] if is_italic else part).replace(LITERAL_STAR, "*")
        lines = chunk.split("\n")
        for i, line in enumerate(lines):
            run = p.add_run(line)
            run.italic = True if (is_italic or italic_base) else None
            if bold is not None:
                run.bold = bold
            if size:
                run.font.size = Pt(size)
            if i < len(lines) - 1:
                run.add_break(WD_BREAK.LINE)


def plain(text):
    t = resolve(text).replace("\\*", LITERAL_STAR).replace("*", "").replace(LITERAL_STAR, "*")
    return t.replace("\n", " ")


# ── Field ────────────────────────────────────────────────────────────────

def fld(run, kind):
    run._r.append(el("w:fldChar", **{"w:fldCharType": kind}))


def instr(run, code):
    t = el("w:instrText")
    t.set(qn("xml:space"), "preserve")
    t.text = f" {code} "
    run._r.append(t)


def add_page_field(paragraph):
    r = paragraph.add_run()
    fld(r, "begin")
    r2 = paragraph.add_run()
    instr(r2, "PAGE")
    r3 = paragraph.add_run()
    fld(r3, "separate")
    paragraph.add_run("1")
    r4 = paragraph.add_run()
    fld(r4, "end")


def add_toc_field(doc, code, entries):
    """Field TOC dengan hasil awal yang sudah berisi entri; nomor halaman diperbarui Word."""
    if not entries:
        entries = [("toc 1", "")]
    for i, (style, text) in enumerate(entries):
        p = doc.add_paragraph(style=style)
        if i == 0:
            r = p.add_run()
            fld(r, "begin")
            r = p.add_run()
            instr(r, code)
            r = p.add_run()
            fld(r, "separate")
        p.add_run(text)
        if text:
            p.add_run("\t")
        if i == len(entries) - 1:
            r = p.add_run()
            fld(r, "end")


# ── Tabel dan gambar ─────────────────────────────────────────────────────

def set_cell_width(cell, cm):
    cell.width = Cm(cm)
    tcpr = cell._tc.get_or_add_tcPr()
    w = tcpr.find(qn("w:tcW"))
    if w is None:
        w = el("w:tcW")
        tcpr.append(w)
    w.set(qn("w:w"), str(int(cm * 567)))
    w.set(qn("w:type"), "dxa")


def table_props(table, widths, borders=True):
    """Susun ulang tblPr dengan urutan skema: tblStyle, tblW, jc, tblBorders, tblLayout, tblLook."""
    tbl = table._tbl
    tblpr = tbl.tblPr
    style = tblpr.find(qn("w:tblStyle"))
    look = tblpr.find(qn("w:tblLook"))
    for child in list(tblpr):
        tblpr.remove(child)
    if style is not None:
        tblpr.append(style)
    tblpr.append(el("w:tblW", **{"w:w": str(int(sum(widths) * 567)), "w:type": "dxa"}))
    tblpr.append(el("w:jc", **{"w:val": "center"}))
    borders_el = el("w:tblBorders")
    for side in ("top", "left", "bottom", "right", "insideH", "insideV"):
        if borders:
            borders_el.append(el(f"w:{side}", **{"w:val": "single", "w:sz": "4", "w:space": "0", "w:color": "000000"}))
        else:
            borders_el.append(el(f"w:{side}", **{"w:val": "nil"}))
    tblpr.append(borders_el)
    tblpr.append(el("w:tblLayout", **{"w:type": "fixed"}))
    if look is not None:
        tblpr.append(look)
    grid = tbl.tblGrid
    for i, gc in enumerate(grid.findall(qn("w:gridCol"))):
        gc.set(qn("w:w"), str(int(widths[i] * 567)))


def row_props(row, header=False):
    trpr = row._tr.get_or_add_trPr()
    trpr.append(el("w:cantSplit"))
    if header:
        trpr.append(el("w:tblHeader"))


def shade(cell, fill):
    tcpr = cell._tc.get_or_add_tcPr()
    tcpr.append(el("w:shd", **{"w:val": "clear", "w:color": "auto", "w:fill": fill}))


CENTER_HEADS = {"No", "Fase", "Urutan", "Jumlah", "Lulus", "Status", "RAM", "Penyimpanan", "Durasi", "*Frame*",
                "Ukuran", "Setelah Gzip", "Versi"}


def add_table(doc, headers, rows, widths, header_fill=True, size=11, center_cols=None):
    table = doc.add_table(rows=1 + len(rows), cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    table_props(table, widths)
    centers = center_cols if center_cols is not None else {i for i, h in enumerate(headers) if h in CENTER_HEADS}
    total = 1 + len(rows)
    keep_upto = total - 1 if total <= 16 else 3
    for r_i, row in enumerate([headers] + rows):
        tr = table.rows[r_i]
        row_props(tr, header=(r_i == 0))
        for c_i, val in enumerate(row):
            cell = tr.cells[c_i]
            set_cell_width(cell, widths[c_i])
            p = cell.paragraphs[0]
            p.style = doc.styles["Isi Tabel"]
            if c_i in centers or r_i == 0:
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER if (c_i in centers or r_i == 0) else None
            if r_i == 0:
                add_text(p, val, bold=True, size=size)
                if header_fill:
                    shade(cell, "D9D9D9")
            else:
                last_total = row[0] == "Jumlah"
                add_text(p, val, bold=True if last_total else None, size=size)
            if r_i < keep_upto:
                p.paragraph_format.keep_with_next = True
    return table


def fit_width(path, width_cm, max_h=MAX_FIG_HEIGHT_CM):
    with Image.open(path) as im:
        w, h = im.size
    height = width_cm * h / w
    if height > max_h:
        width_cm = max_h * w / h
    return width_cm


def add_picture_para(doc_or_cell, path, width_cm, style="Gambar", max_h=MAX_FIG_HEIGHT_CM):
    p = doc_or_cell.add_paragraph(style=style) if hasattr(doc_or_cell, "add_paragraph") else None
    p.paragraph_format.first_line_indent = Cm(0)
    run = p.add_run()
    run.add_picture(str(path), width=Cm(fit_width(path, width_cm, max_h)))
    return p


def add_pair(doc, path_a, path_b, captions=None, cell_width=7.96, img_width=7.6, max_h=10.5):
    table = doc.add_table(rows=1, cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    table_props(table, [cell_width, cell_width], borders=False)
    row_props(table.rows[0])
    for i, path in enumerate((path_a, path_b)):
        cell = table.rows[0].cells[i]
        set_cell_width(cell, cell_width)
        p = cell.paragraphs[0]
        p.style = doc.styles["Gambar"]
        p.paragraph_format.keep_with_next = True
        p.add_run().add_picture(str(path), width=Cm(fit_width(path, img_width, max_h)))
        if captions:
            cp = cell.add_paragraph(style="Keterangan Lampiran")
            add_text(cp, captions[i], italic_base=True, size=11)
    return table


# ── Penomoran ────────────────────────────────────────────────────────────

ROMAN = {"I": 1, "II": 2, "III": 3, "IV": 4, "V": 5}


def assign_numbers(blocks):
    chapter = 0
    t = g = 0
    for b in blocks:
        if b[0] == "h1":
            m = re.match(r"BAB ([IV]+)", b[1])
            if m:
                chapter = ROMAN[m.group(1)]
                t = g = 0
        elif b[0] == "table":
            t += 1
            NUMBERS[("T", b[1])] = f"{chapter}.{t}"
        elif b[0] in ("fig", "figpair"):
            g += 1
            NUMBERS[("G", b[1])] = f"{chapter}.{g}"


def toc_entries(blocks):
    isi, tabel, gambar = [], [], []
    for b in blocks:
        if b[0] == "h1":
            isi.append(("toc 1", plain(b[1])))
        elif b[0] == "h2":
            isi.append(("toc 2", plain(b[1])))
        elif b[0] == "h3":
            isi.append(("toc 3", plain(b[1])))
        elif b[0] == "table":
            tabel.append(("toc 1", f"Tabel {NUMBERS[('T', b[1])]} {plain(b[2])}"))
        elif b[0] == "fig":
            gambar.append(("toc 1", f"Gambar {NUMBERS[('G', b[1])]} {plain(b[3])}"))
        elif b[0] == "figpair":
            gambar.append(("toc 1", f"Gambar {NUMBERS[('G', b[1])]} (a) {plain(b[4])}; (b) {plain(b[5])}"))
    return isi, tabel, gambar


# ── Render blok ──────────────────────────────────────────────────────────

class Renderer:
    def __init__(self, doc, toc):
        self.doc = doc
        self.toc = toc
        self.after_table = False

    def para(self, text, style="Normal", no_indent=False):
        p = self.doc.add_paragraph(style=style)
        if no_indent:
            p.paragraph_format.first_line_indent = Cm(0)
        if self.after_table:
            p.paragraph_format.space_before = Pt(6)
            self.after_table = False
        add_text(p, text)
        return p

    def render(self, b):
        kind = b[0]
        doc = self.doc
        if kind == "h1":
            p = doc.add_paragraph(style="Heading 1")
            add_text(p, b[1])
            self.after_table = False
        elif kind == "h2":
            p = doc.add_paragraph(style="Heading 2")
            add_text(p, b[1])
            self.after_table = False
        elif kind == "h3":
            p = doc.add_paragraph(style="Heading 3")
            add_text(p, b[1])
            self.after_table = False
        elif kind == "p":
            self.para(b[1])
        elif kind == "pn":
            p = self.para(b[1], no_indent=True)
            p.paragraph_format.space_before = Pt(12)
        elif kind == "ol":
            for i, item in enumerate(b[1], start=1):
                if isinstance(item, tuple):
                    text, subs = item
                else:
                    text, subs = item, []
                self.para(f"{i}.\t{text}", style="Daftar Angka")
                for j, sub in enumerate(subs):
                    self.para(f"{chr(ord('a') + j)}.\t{sub}", style="Daftar Huruf")
        elif kind == "table":
            _, key, title, headers, rows, widths = b
            cap = doc.add_paragraph(style="Keterangan Tabel")
            add_text(cap, f"Tabel {NUMBERS[('T', key)]} {title}")
            add_table(doc, headers, rows, widths)
            self.after_table = True
        elif kind == "fig":
            _, key, path, title, width = b
            add_picture_para(doc, LAPORAN / path, width)
            cap = doc.add_paragraph(style="Keterangan Gambar")
            add_text(cap, f"Gambar {NUMBERS[('G', key)]} {title}")
            self.after_table = False
        elif kind == "figpair":
            _, key, a, bb, ca, cb = b
            add_pair(doc, LAPORAN / a, LAPORAN / bb)
            cap = doc.add_paragraph(style="Keterangan Gambar")
            add_text(cap, f"Gambar {NUMBERS[('G', key)]} (a) {ca}; (b) {cb}")
            self.after_table = False
        elif kind == "lampfig":
            _, path, caption, width = b
            add_picture_para(doc, LAPORAN / path, width, max_h=16.5)
            cap = doc.add_paragraph(style="Keterangan Lampiran")
            add_text(cap, caption, italic_base=True)
        elif kind == "lamppair":
            _, a, bb, ca, cb = b
            add_pair(doc, LAPORAN / a, LAPORAN / bb, captions=[ca, cb])
            spacer = doc.add_paragraph(style="Isi Tabel")
            spacer.paragraph_format.space_after = Pt(6)
        elif kind == "lamptable":
            _, caption, headers, rows, widths = b
            cap = doc.add_paragraph(style="Keterangan Lampiran")
            cap.paragraph_format.keep_with_next = True
            add_text(cap, caption, italic_base=True)
            add_table(doc, headers, rows, widths)
            self.after_table = True
        elif kind == "refs":
            for ref in b[1]:
                p = doc.add_paragraph(style="Daftar Pustaka")
                add_text(p, ref)
        elif kind == "toc":
            isi, tabel, gambar = self.toc
            if b[1] == "isi":
                add_toc_field(doc, 'TOC \\o "1-3" \\h \\z \\u', isi)
            elif b[1] == "tabel":
                add_toc_field(doc, 'TOC \\h \\z \\t "Keterangan Tabel,1"', tabel)
            else:
                add_toc_field(doc, 'TOC \\h \\z \\t "Keterangan Gambar,1"', gambar)
        else:
            raise ValueError(kind)


# ── Cover ────────────────────────────────────────────────────────────────

def cover(doc):
    def line(text, size=12, bold=False, before=0, after=0):
        p = doc.add_paragraph(style="Sampul")
        p.paragraph_format.space_before = Pt(before)
        p.paragraph_format.space_after = Pt(after)
        add_text(p, text, bold=bold, size=size)
        return p

    line("LAPORAN AKHIR PROYEK", 14, True)
    line("MATA KULIAH PENGANTAR ILMU KOMPUTER", 14, True, after=26)
    line(C.TITLE, 12, True, after=26)
    p = doc.add_paragraph(style="Sampul")
    p.paragraph_format.space_after = Pt(26)
    p.add_run().add_picture(str(LAPORAN / "assets" / "logo-usu.png"), width=Cm(4), height=Cm(4))
    line("Disusun oleh:", 12)
    line("Kelompok 6", 12, True, after=8)
    rows = [list(m) for m in C.MEMBERS]
    add_table(doc, ["No", "Nama", "NIM"], rows, [1.2, 7.8, 3.0], header_fill=False, center_cols={0, 2})
    line("Dosen Pengampu:", 12, before=22)
    line("Herriyance, S.T., M.Kom.", 12, True, after=30)
    for t in ("PROGRAM STUDI S1 ILMU KOMPUTER", "FAKULTAS ILMU KOMPUTER DAN TEKNOLOGI INFORMASI",
              "UNIVERSITAS SUMATERA UTARA", "MEDAN", "2026"):
        line(t, 12, True)


# ── Section, footer, properti ────────────────────────────────────────────

def page_setup(section):
    section.page_width = Cm(21)
    section.page_height = Cm(29.7)
    for side in ("left_margin", "right_margin", "top_margin", "bottom_margin"):
        setattr(section, side, Cm(2.54))
    section.header_distance = Cm(1.27)
    section.footer_distance = Cm(1.27)


def pg_num(section, fmt):
    sectpr = section._sectPr
    old = sectpr.find(qn("w:pgNumType"))
    if old is not None:
        sectpr.remove(old)
    node = el("w:pgNumType", **{"w:fmt": fmt, "w:start": "1"})
    # Urutan skema: ... pgMar, paperSrc, pgBorders, lnNumType, pgNumType, cols, ..., titlePg, ..., docGrid
    for tag in ("w:cols", "w:formProt", "w:vAlign", "w:noEndnote", "w:titlePg", "w:textDirection", "w:bidi",
                "w:rtlGutter", "w:docGrid"):
        anchor = sectpr.find(qn(tag))
        if anchor is not None:
            anchor.addprevious(node)
            return
    sectpr.append(node)


def footer_page(section):
    footer = section.footer
    footer.is_linked_to_previous = False
    p = footer.paragraphs[0]
    for r in list(p.runs):
        r._r.getparent().remove(r._r)
    p.style = footer.part.document.styles["Footer"] if False else p.style
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.first_line_indent = Cm(0)
    add_page_field(p)
    for r in p.runs:
        r.font.name = FONT
        r.font.size = Pt(12)
        r.font.color.rgb = BLACK


def build():
    blocks_front = C.FRONT
    blocks_main = C.MAIN
    assign_numbers(blocks_main)
    toc = toc_entries(blocks_front + blocks_main)

    doc = Document()
    setup_styles(doc)
    page_setup(doc.sections[0])

    # Section 1: cover saja, tidak dihitung dan tanpa nomor halaman.
    cover(doc)
    r = Renderer(doc, toc)

    # Section 2: Kata Pengantar dan Daftar Isi, romawi kecil mulai dari i.
    doc.add_section(WD_SECTION.NEW_PAGE)
    for b in blocks_front:
        r.render(b)

    # Section 3: BAB I sampai akhir, angka arab mulai dari 1.
    doc.add_section(WD_SECTION.NEW_PAGE)
    for b in blocks_main:
        r.render(b)

    s_cover, s_front, s_main = doc.sections[0], doc.sections[1], doc.sections[2]
    for s in (s_cover, s_front, s_main):
        page_setup(s)
        s.different_first_page_header_footer = False
    pg_num(s_front, "lowerRoman")
    footer_page(s_front)
    pg_num(s_main, "decimal")
    footer_page(s_main)

    props = doc.core_properties
    props.title = C.TITLE
    props.author = "Kelompok 6"
    props.last_modified_by = "Kelompok 6"
    props.language = "id-ID"
    props.subject = "Laporan Akhir Proyek Pengantar Ilmu Komputer"
    props.comments = ""

    settings = doc.settings.element
    if settings.find(qn("w:updateFields")) is None:
        node = el("w:updateFields", **{"w:val": "true"})
        for tag in ("w:hdrShapeDefaults", "w:footnotePr", "w:endnotePr", "w:compat", "w:docVars", "w:rsids",
                    "m:mathPr", "w:themeFontLang", "w:clrSchemeMapping", "w:decimalSymbol", "w:listSeparator"):
            anchor = settings.find(qn(tag))
            if anchor is not None:
                anchor.addprevious(node)
                break
        else:
            settings.append(node)

    out = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else OUT
    doc.save(out)
    print("ok", out)


if __name__ == "__main__":
    build()
