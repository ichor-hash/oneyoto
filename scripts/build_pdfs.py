#!/usr/bin/env python3
"""Generate colourful, branded course TOC PDFs from src/data/*.json.

Usage:  python3 scripts/build_pdfs.py
Output: public/pdfs/<slug>.pdf  +  public/pdfs/oneyoto-ai-career-catalog.pdf
"""
import json
import re
from pathlib import Path

from reportlab.lib.colors import HexColor, white, Color
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, Frame, KeepTogether, NextPageTemplate, PageBreak,
                                PageTemplate, Paragraph, Spacer, Table, TableStyle)

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src" / "data"
OUT = ROOT / "public" / "pdfs"
IMG = ROOT / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)

FONT_DIR = "/System/Library/Fonts/Supplemental/"
pdfmetrics.registerFont(TTFont("Body", FONT_DIR + "Arial.ttf"))
pdfmetrics.registerFont(TTFont("Bold", FONT_DIR + "Arial Bold.ttf"))
pdfmetrics.registerFont(TTFont("Black", FONT_DIR + "Arial Black.ttf"))
pdfmetrics.registerFont(TTFont("Italic", FONT_DIR + "Arial Italic.ttf"))

courses = json.loads((DATA / "courses.json").read_text())
profile = json.loads((DATA / "profile.json").read_text())
careers = json.loads((DATA / "careers.json").read_text())

W, H = A4
YELLOW = HexColor("#FDB813")
RED = HexColor("#E30613")
INK = HexColor("#1E1B4B")
MUTED = HexColor("#475569")
EMOJI = re.compile("[\U0001F300-\U0001FAFF\u2600-\u27BF\uFE0F]")


def clean(t: str) -> str:
    t = EMOJI.sub("", t).replace("₹", "Rs.").strip()
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def mix(c1, c2, t):
    a, b = HexColor(c1), HexColor(c2)
    return Color(a.red + (b.red - a.red) * t, a.green + (b.green - a.green) * t, a.blue + (b.blue - a.blue) * t)


def gradient(c, x, y, w, h, c1, c2, steps=120, vertical=False):
    for i in range(steps):
        c.setFillColor(mix(c1, c2, i / (steps - 1)))
        if vertical:
            c.rect(x, y + h * i / steps, w, h / steps + 0.6, stroke=0, fill=1)
        else:
            c.rect(x + w * i / steps, y, w / steps + 0.6, h, stroke=0, fill=1)


def round_image(c, path, x, y, size, ring):
    c.saveState()
    c.setFillColor(HexColor(ring))
    c.circle(x + size / 2, y + size / 2, size / 2 + 4, stroke=0, fill=1)
    p = c.beginPath()
    p.circle(x + size / 2, y + size / 2, size / 2)
    c.clipPath(p, stroke=0, fill=0)
    c.drawImage(ImageReader(str(path)), x, y, size, size, preserveAspectRatio=True, anchor="c", mask="auto")
    c.restoreState()


S = {
    "h1": ParagraphStyle("h1", fontName="Black", fontSize=20, leading=24, textColor=INK, spaceAfter=6),
    "h2": ParagraphStyle("h2", fontName="Bold", fontSize=13, leading=16, textColor=INK, spaceBefore=8, spaceAfter=4),
    "body": ParagraphStyle("body", fontName="Body", fontSize=9.6, leading=13.4, textColor=HexColor("#1F2937")),
    "small": ParagraphStyle("small", fontName="Body", fontSize=8.4, leading=11.4, textColor=MUTED),
    "bullet": ParagraphStyle("bullet", fontName="Body", fontSize=9.3, leading=12.6, leftIndent=10, bulletIndent=0,
                             textColor=HexColor("#1F2937")),
    "modh": ParagraphStyle("modh", fontName="Bold", fontSize=11.5, leading=14, textColor=white),
    "tag": ParagraphStyle("tag", fontName="Bold", fontSize=8.2, leading=10.5, textColor=white),
    "cell": ParagraphStyle("cell", fontName="Body", fontSize=8.8, leading=11.8, textColor=HexColor("#111827")),
    "cellb": ParagraphStyle("cellb", fontName="Bold", fontSize=8.6, leading=11.4, textColor=HexColor("#111827")),
}


def footer(c, doc, colors):
    c.saveState()
    gradient(c, 0, 0, W, 9 * mm, colors[0], colors[1])
    c.setFillColor(white)
    c.setFont("Bold", 8)
    c.drawString(12 * mm, 3.4 * mm, f"One Yoto  ·  WhatsApp {profile['whatsappDisplay']}  ·  {profile['email']}  ·  linkedin.com/in/writersrinivasan")
    c.drawRightString(W - 12 * mm, 3.4 * mm, f"Page {doc.page}")
    gradient(c, 0, H - 4 * mm, W, 4 * mm, colors[0], colors[1])
    c.drawImage(ImageReader(str(IMG / "oneyoto-logo.png")), W - 34 * mm, H - 17 * mm, 22 * mm, 11 * mm,
                preserveAspectRatio=True, mask="auto")
    c.restoreState()


def cover(c, course):
    c1, c2 = course["colors"]
    gradient(c, 0, 0, W, H, c1, c2, steps=200, vertical=True)
    # decorative circles
    c.saveState()
    for (cx, cy, r, a) in [(W - 30, H - 60, 140, 0.12), (40, 120, 110, 0.10), (W - 80, 260, 60, 0.15)]:
        c.setFillColor(Color(1, 1, 1, alpha=a))
        c.circle(cx, cy, r, stroke=0, fill=1)
    c.restoreState()
    # white panel with logo
    c.setFillColor(white)
    c.roundRect(14 * mm, H - 34 * mm, 46 * mm, 20 * mm, 4 * mm, stroke=0, fill=1)
    c.drawImage(ImageReader(str(IMG / "oneyoto-logo.png")), 17 * mm, H - 32 * mm, 40 * mm, 16 * mm,
                preserveAspectRatio=True, mask="auto")
    c.setFillColor(white)
    c.setFont("Bold", 10)
    c.drawRightString(W - 14 * mm, H - 22 * mm, course["code"] + "  ·  COURSE TABLE OF CONTENTS")
    # Title
    y = H - 70 * mm
    c.setFont("Black", 12)
    c.drawString(14 * mm, y + 16 * mm, ("INDIA 2027 EDITION" if course.get("facts") else f"{course['hours']}-HOUR PROGRAM") + f"  ·  {course['level'].upper()}")
    title = course["title"]
    size = 34 if len(title) < 26 else 26
    c.setFont("Black", size)
    words, line, lines = title.split(), "", []
    for wd in words:
        if c.stringWidth(line + " " + wd, "Black", size) > W - 30 * mm:
            lines.append(line)
            line = wd
        else:
            line = (line + " " + wd).strip()
    lines.append(line)
    for ln in lines:
        c.drawString(14 * mm, y, ln)
        y -= size + 4
    # tagline
    p = Paragraph(clean(course["tagline"]), ParagraphStyle("tl", fontName="Bold", fontSize=14, leading=19, textColor=white))
    _, ph = p.wrap(W - 30 * mm, 80 * mm)
    p.drawOn(c, 14 * mm, y - ph - 2)
    y = y - ph - 14
    # hook box
    hook = Paragraph("“" + clean(course["hook"]) + "”",
                     ParagraphStyle("hk", fontName="Italic", fontSize=11, leading=15, textColor=INK))
    _, hh = hook.wrap(W - 44 * mm, 60 * mm)
    c.setFillColor(white)
    c.roundRect(14 * mm, y - hh - 12, W - 28 * mm, hh + 16, 4 * mm, stroke=0, fill=1)
    c.setFillColor(YELLOW)
    c.rect(14 * mm, y - hh - 12, 3 * mm, hh + 16, stroke=0, fill=1)
    hook.drawOn(c, 22 * mm, y - hh - 4)
    # facts chips
    y = y - hh - 34
    facts = course.get("facts") or [f"{course['hours']} Hours", f"{len(course['modules'])} Modules", "70% Hands-on", "Reverse-Engineering Method", "Capstone + Certificate"]
    x = 14 * mm
    c.setFont("Bold", 9)
    for f in facts:
        tw = c.stringWidth(f, "Bold", 9) + 14
        if x + tw > W - 14 * mm:
            x = 14 * mm
            y -= 22
        c.setFillColor(Color(1, 1, 1, alpha=0.22))
        c.roundRect(x, y, tw, 16, 8, stroke=0, fill=1)
        c.setFillColor(white)
        c.drawString(x + 7, y + 4.6, f)
        x += tw + 6
    # what's inside: module list in two columns
    mods = course.get("modules", [])
    if mods:
        y -= 30
        c.setFont("Black", 11)
        c.setFillColor(white)
        c.drawString(14 * mm, y, "WHAT'S INSIDE")
        y -= 16
        half = (len(mods) + 1) // 2
        colw = (W - 28 * mm) / 2
        avail = y - 84 * mm
        step = min(17, avail / max(1, half))
        for i, m in enumerate(mods):
            col, row = divmod(i, half)
            x = 14 * mm + col * colw
            yy = y - row * step
            c.setFillColor(YELLOW)
            c.circle(x + 6, yy + 3, 6, stroke=0, fill=1)
            c.setFillColor(INK)
            c.setFont("Bold", 7)
            c.drawCentredString(x + 6, yy + 0.8, str(m["no"]))
            c.setFillColor(white)
            c.setFont("Bold", 9)
            t = m["title"]
            while c.stringWidth(t, "Bold", 9) > colw - 24 and len(t) > 10:
                t = t[:-2]
            if t != m["title"]:
                t = t.rstrip() + "…"
            c.drawString(x + 16, yy, t)
    # trainer card
    cy = 26 * mm
    c.setFillColor(white)
    c.roundRect(14 * mm, cy, W - 28 * mm, 52 * mm, 5 * mm, stroke=0, fill=1)
    round_image(c, IMG / "srinivasan-headshot.jpg", 20 * mm, cy + 7 * mm, 38 * mm, c1)
    c.setFillColor(INK)
    c.setFont("Black", 15)
    c.drawString(66 * mm, cy + 39 * mm, profile["name"])
    c.setFont("Bold", 9.5)
    c.setFillColor(HexColor(c1))
    c.drawString(66 * mm, cy + 33 * mm, "Founder, One Yoto · Agentic AI Trainer & Consultant")
    c.setFillColor(MUTED)
    c.setFont("Body", 8.8)
    for i, t in enumerate([
        "25+ yrs software engineering · IBM · Thomson Reuters · Infosys · Accenture · TCS",
        "95,000+ professionals & students · 5,000+ at Hexaware · 1,000+ educators trained",
        "Clients: HP · Hexaware · AstraZeneca · John Deere · Amdocs · Timken · SRM · GLA",
    ]):
        c.drawString(66 * mm, cy + (25 - i * 6) * mm, t)
    c.setFillColor(RED)
    c.setFont("Bold", 9.5)
    c.drawString(66 * mm, cy + 6 * mm, f"WhatsApp {profile['whatsappDisplay']}  ·  {profile['email']}")
    c.setFillColor(white)
    c.setFont("Bold", 8.5)
    c.drawCentredString(W / 2, 10 * mm, "oneyoto.vercel.app  ·  Don't learn AI. Reverse-engineer it.")


def module_card(m, idx, total, c1, c2):
    color = mix(c1, c2, idx / max(1, total - 1))
    head = Table([[Paragraph(f"MODULE {m['no']:02d}", S["tag"]), Paragraph(clean(m["title"]), S["modh"]),
                   Paragraph(f"{m['hours']} HRS", S["tag"])]], colWidths=[24 * mm, None, 16 * mm])
    head.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), color),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 8), ("RIGHTPADDING", (0, 0), (-1, -1), 8),
        ("TOPPADDING", (0, 0), (-1, -1), 7), ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
        ("ALIGN", (2, 0), (2, 0), "RIGHT"),
    ]))
    topics = [Paragraph(clean(t), S["bullet"], bulletText="•") for t in m["topics"]]
    rows = [
        [Paragraph("<font color='#7C3AED'>REVERSE-ENGINEER FIRST</font>", S["cellb"]), Paragraph(clean(m["startFrom"]), S["cell"])],
        [Paragraph("TOPICS", S["cellb"]), topics],
        [Paragraph("<font color='#059669'>HANDS-ON LAB</font>", S["cellb"]), Paragraph(clean(m["lab"]), S["cell"])],
        [Paragraph("<font color='#DC2626'>BREAK IT &amp; FIX IT</font>", S["cellb"]), Paragraph(clean(m["breakIt"]), S["cell"])],
        [Paragraph("<font color='#D97706'>DELIVERABLE</font>", S["cellb"]), Paragraph(clean(m["deliverable"]), S["cell"])],
    ]
    body = Table(rows, colWidths=[38 * mm, None])
    body.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("BACKGROUND", (0, 0), (-1, 0), HexColor("#F5F3FF")),
        ("BACKGROUND", (0, 2), (-1, 2), HexColor("#ECFDF5")),
        ("BACKGROUND", (0, 3), (-1, 3), HexColor("#FEF2F2")),
        ("BACKGROUND", (0, 4), (-1, 4), HexColor("#FFFBEB")),
        ("LINEBELOW", (0, 0), (-1, -2), 0.4, HexColor("#E5E7EB")),
        ("BOX", (0, 0), (-1, -1), 0.8, color),
        ("LEFTPADDING", (0, 0), (-1, -1), 8), ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ]))
    return KeepTogether([head, body, Spacer(1, 9)])


def chips(items, c1, c2, width=W - 28 * mm, per_row=4):
    cells, row = [], []
    for i, it in enumerate(items):
        row.append(Paragraph(clean(it), ParagraphStyle("chip", fontName="Bold", fontSize=8.4, leading=10.5,
                                                       textColor=white, alignment=1)))
        if len(row) == per_row:
            cells.append(row)
            row = []
    if row:
        cells.append(row + [""] * (per_row - len(row)))
    t = Table(cells, colWidths=[width / per_row] * per_row)
    style = [("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
             ("VALIGN", (0, 0), (-1, -1), "MIDDLE")]
    n = len(items)
    for i in range(n):
        r, col = divmod(i, per_row)
        style.append(("BACKGROUND", (col, r), (col, r), mix(c1, c2, i / max(1, n - 1))))
        style.append(("BOX", (col, r), (col, r), 2, white))
    t.setStyle(TableStyle(style))
    return t


def method_table(c1, c2):
    cells = [[Paragraph(f"<b>{i + 1}. {clean(s['step'])}</b><br/>{clean(s['text'])}",
                        ParagraphStyle("m", fontName="Body", fontSize=8, leading=10.6, textColor=white))
              for i, s in enumerate(profile["methodology"])]]
    t = Table(cells, colWidths=[(W - 28 * mm) / 5] * 5)
    st = [("VALIGN", (0, 0), (-1, -1), "TOP"), ("TOPPADDING", (0, 0), (-1, -1), 7),
          ("BOTTOMPADDING", (0, 0), (-1, -1), 7), ("LEFTPADDING", (0, 0), (-1, -1), 6)]
    pal = ["#F43F5E", "#F59E0B", "#10B981", "#3B82F6", "#8B5CF6"]
    for i in range(5):
        st.append(("BACKGROUND", (i, 0), (i, 0), HexColor(pal[i])))
        st.append(("BOX", (i, 0), (i, 0), 2, white))
    t.setStyle(TableStyle(st))
    return t


def trainer_and_cta(story, c1, c2):
    story.append(PageBreak())
    story.append(Paragraph("Your Trainer", S["h1"]))
    p = Paragraph(clean(profile["about"]), S["body"])
    t = Table([["", p]], colWidths=[48 * mm, None])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP")]))
    story.append(t)
    story.append(Spacer(1, 6))
    stats = [f"{s['value']}  {s['label']}" for s in profile["stats"]]
    story.append(chips(stats, c1, c2, per_row=3))
    story.append(Spacer(1, 8))
    story.append(Paragraph("Organisations Trained", S["h2"]))
    story.append(chips(profile["clients"], "#1E1B4B", c1, per_row=5))
    story.append(Paragraph(clean(profile["clientNote"]), S["small"]))
    story.append(Spacer(1, 8))
    story.append(Paragraph("Career Journey", S["h2"]))
    for j in profile["journey"]:
        story.append(Paragraph(f"<b>{clean(j['years'])}</b> — {clean(j['role'])}, <b>{clean(j['org'])}</b>. "
                               f"<font color='#64748B'>{clean(j['note'])}</font>", S["bullet"], bulletText="▸"))
    story.append(Spacer(1, 10))
    cta = Table([[Paragraph(
        "<font size=15><b>Ready to reverse-engineer your AI career?</b></font><br/><br/>"
        "Book a free 30-minute AI Career Clarity Call, or bring this program to your team or campus.<br/><br/>"
        f"<b>WhatsApp:</b> {profile['whatsappDisplay']}  (wa.me/{profile['whatsapp']})<br/><b>Email:</b> {profile['email']}<br/><b>LinkedIn:</b> linkedin.com/in/writersrinivasan<br/>"
        "<b>Web:</b> oneyoto.vercel.app<br/><br/><i>Corporate batches · Campus FDPs · Open cohorts · 1:1 mentoring</i>",
        ParagraphStyle("cta", fontName="Body", fontSize=10, leading=14, textColor=white))]], colWidths=[W - 28 * mm])
    cta.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), HexColor(c1)), ("LEFTPADDING", (0, 0), (-1, -1), 14),
                             ("TOPPADDING", (0, 0), (-1, -1), 14), ("BOTTOMPADDING", (0, 0), (-1, -1), 14),
                             ("LINEBEFORE", (0, 0), (0, 0), 8, YELLOW)]))
    story.append(KeepTogether([cta]))


class Doc(BaseDocTemplate):
    def __init__(self, path, colors, photo_page_marker=None, **kw):
        super().__init__(str(path), pagesize=A4, leftMargin=14 * mm, rightMargin=14 * mm,
                         topMargin=22 * mm, bottomMargin=16 * mm, **kw)
        self.colors = colors
        frame = Frame(self.leftMargin, self.bottomMargin, self.width, self.height, id="f")
        self.addPageTemplates([
            PageTemplate("cover", frames=[frame], onPage=lambda c, d: None),
            PageTemplate("body", frames=[frame], onPage=lambda c, d: footer(c, d, self.colors)),
        ])
        self.cover_fn = None

    def handle_pageBegin(self):
        super().handle_pageBegin()
        if self.page == 1 and self.cover_fn:
            self.cover_fn(self.canv)


class TrainerPhoto(Spacer):
    """Draws the trainer photo in the left column of the trainer table."""

    def __init__(self, path, size):
        super().__init__(size, 0)
        self.path, self.size = path, size

    def draw(self):
        c = self.canv
        c.drawImage(ImageReader(str(self.path)), 0, -self.size, self.size, self.size,
                    preserveAspectRatio=True, mask="auto")


def build_course(course):
    c1, c2 = course["colors"]
    path = OUT / f"{course['slug']}.pdf"
    doc = Doc(path, course["colors"], title=f"{course['title']} — {course['hours']}hr TOC | One Yoto",
              author=profile["name"], subject="Course Table of Contents",
              keywords=", ".join(profile["keywords"]))
    doc.cover_fn = lambda c: cover(c, course)
    story = [NextPageTemplate("body"), PageBreak()]
    story.append(Paragraph(f"{clean(course['title'])} <font color='{c1}'>· {course['hours']} Hours</font>", S["h1"]))
    info = [["Who it's for", clean(course["audience"])], ["Format", clean(course["format"])],
            ["Prerequisites", clean(course["prerequisites"])], ["Career roles", clean(", ".join(course["roles"]))]]
    t = Table([[Paragraph(f"<b>{a}</b>", S["cell"]), Paragraph(b, S["cell"])] for a, b in info], colWidths=[34 * mm, None])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (0, -1), HexColor("#F1F5F9")), ("GRID", (0, 0), (-1, -1), 0.4, HexColor("#E2E8F0")),
                           ("VALIGN", (0, 0), (-1, -1), "TOP"), ("TOPPADDING", (0, 0), (-1, -1), 5)]))
    story += [t, Spacer(1, 8), Paragraph("What You'll Be Able To Do", S["h2"])]
    for o in course["outcomes"]:
        story.append(Paragraph(clean(o), S["bullet"], bulletText="✓"))
    story += [Spacer(1, 6), Paragraph("The One Yoto Reverse-Engineering Method", S["h2"]),
              Paragraph("Every module opens with a <b>working system</b>. You use it, interrogate it and break it "
                        "<i>before</i> a single concept is named. Then you rebuild it from a blank file.", S["body"]),
              Spacer(1, 4), method_table(c1, c2), Spacer(1, 8),
              Paragraph("Tools &amp; Stack", S["h2"]), chips(course["tools"], c1, c2, per_row=5),
              Spacer(1, 4)]
    # hour map
    story.append(Paragraph("Hour Map", S["h2"]))
    hm = Table([[Paragraph(f"<b>M{m['no']}</b><br/>{m['hours']}h", ParagraphStyle("hm", fontName="Body", fontSize=7.6,
                                                                                    leading=9.4, textColor=white, alignment=1))
                 for m in course["modules"]]],
               colWidths=[(W - 28 * mm) * m["hours"] / course["hours"] for m in course["modules"]])
    st = [("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5)]
    n = len(course["modules"])
    for i in range(n):
        st += [("BACKGROUND", (i, 0), (i, 0), mix(c1, c2, i / max(1, n - 1))), ("BOX", (i, 0), (i, 0), 1.5, white)]
    hm.setStyle(TableStyle(st))
    story += [hm, PageBreak(), Paragraph("Detailed Table of Contents", S["h1"])]
    for i, m in enumerate(course["modules"]):
        story.append(module_card(m, i, n, c1, c2))
    story.append(Paragraph("Capstone Project Options", S["h2"]))
    for cp in course["capstones"]:
        story.append(Paragraph(clean(cp), S["bullet"], bulletText="★"))
    story += [Spacer(1, 6), Paragraph("Certification", S["h2"]), Paragraph(clean(course["certification"]), S["body"])]
    trainer_and_cta(story, c1, c2)
    # replace placeholder in trainer table with the photo
    for el in story:
        if isinstance(el, Table) and el._cellvalues and el._cellvalues[0][0] == "" and len(el._cellvalues[0]) == 2:
            el._cellvalues[0][0] = TrainerPhoto(IMG / "srinivasan-headshot.jpg", 44 * mm)
            break
    doc.build(story)
    return path


def build_catalog():
    path = OUT / "oneyoto-ai-career-catalog.pdf"
    colors = ["#7C3AED", "#F43F5E"]
    doc = Doc(path, colors, title="One Yoto — AI Career Catalog | Srinivasan Ramanujam", author=profile["name"])
    fake = {"code": "YOTO-CATALOG", "title": "AI Career Catalog 2027", "hours": sum(c["hours"] for c in courses),
            "level": "All AI roles", "hoursLabel": True, "colors": colors, "modules": [],
            "tagline": "Every top AI job in India, and the exact course TOC to reach it.",
            "hook": profile["subhook"],
            "facts": [f"{len(courses)} Programs", "9 AI Roles Ranked", f"{sum(c['hours'] for c in courses)} Hours of TOCs", "Reverse-Engineering Method", "India 2027 Edition"]}
    doc.cover_fn = lambda c: cover(c, fake)
    story = [NextPageTemplate("body"), PageBreak(), Paragraph("Top AI Roles in India — Ranked", S["h1"])]
    for sgn in careers["signals"]:
        story.append(Paragraph(f"<b>{clean(sgn['value'])}</b> — {clean(sgn['label'])}", S["bullet"], bulletText="●"))
    story.append(Spacer(1, 6))
    bycourse = {c["slug"]: c for c in courses}
    for r in careers["roles"]:
        names = ", ".join(bycourse[s]["title"] + f" ({bycourse[s]['hours']}h)" for s in r["courses"])
        row = Table([[Paragraph(f"<font size=16><b>#{r['rank']}</b></font>", ParagraphStyle("rk", fontName="Bold", fontSize=16, leading=18, textColor=white, alignment=1)),
                      Paragraph(f"<b>{clean(r['title'])}</b>  <font color='#64748B'>{clean(r['badge'])} · {clean(r['pay'])}</font><br/>"
                                f"{clean(r['why'])}<br/><font color='{r['color']}'><b>Course path:</b> {clean(names)}</font>", S["cell"])]],
                    colWidths=[16 * mm, None])
        row.setStyle(TableStyle([("BACKGROUND", (0, 0), (0, 0), HexColor(r["color"])), ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                                 ("BOX", (0, 0), (-1, -1), 0.8, HexColor(r["color"])), ("TOPPADDING", (0, 0), (-1, -1), 6),
                                 ("BOTTOMPADDING", (0, 0), (-1, -1), 6)]))
        story += [KeepTogether([row]), Spacer(1, 5)]
    story.append(Paragraph("Salary figures are indicative ranges compiled from 2026 Indian job-market reports "
                           "(Naukri, upGrad, IIT Kharagpur Online, Gradright, Business Today); they vary by city, company and skill depth.", S["small"]))
    story += [PageBreak(), Paragraph("All Programs at a Glance", S["h1"])]
    for c in courses:
        cc1, cc2 = c["colors"]
        head = Table([[Paragraph(f"{clean(c['title'])}  ·  {c['hours']} HOURS", S["modh"])]], colWidths=[W - 28 * mm])
        head.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), HexColor(cc1)), ("LEFTPADDING", (0, 0), (-1, -1), 8),
                                  ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 6)]))
        mods = " · ".join(f"M{m['no']} {clean(m['title'])}" for m in c["modules"])
        story.append(KeepTogether([head, Paragraph(f"<i>{clean(c['tagline'])}</i>", S["body"]),
                                   Paragraph(mods, S["small"]),
                                   Paragraph(f"<b>Download the full TOC:</b> oneyoto.vercel.app → Courses → {clean(c['title'])}", S["small"]),
                                   Spacer(1, 8)]))
    trainer_and_cta(story, *colors)
    for el in story:
        if isinstance(el, Table) and el._cellvalues and el._cellvalues[0][0] == "" and len(el._cellvalues[0]) == 2:
            el._cellvalues[0][0] = TrainerPhoto(IMG / "srinivasan-headshot.jpg", 44 * mm)
            break
    doc.build(story)
    return path


if __name__ == "__main__":
    for c in courses:
        print("built", build_course(c).name)
    print("built", build_catalog().name)
