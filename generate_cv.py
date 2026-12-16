from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
import os
import shutil
import subprocess
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))

doc = Document()

# ── Page margins ──────────────────────────────────────────────────────────────
for section in doc.sections:
    section.top_margin    = Cm(1.6)
    section.bottom_margin = Cm(1.6)
    section.left_margin   = Cm(2.0)
    section.right_margin  = Cm(2.0)

# ── Colour palette ────────────────────────────────────────────────────────────
ACCENT   = RGBColor(0x6C, 0x63, 0xFF)   # purple-blue
DARK     = RGBColor(0x11, 0x11, 0x22)
MID      = RGBColor(0x44, 0x44, 0x66)
LIGHT    = RGBColor(0x88, 0x88, 0xAA)

# ── Helper: set paragraph spacing ─────────────────────────────────────────────
def set_spacing(para, before=0, after=0, line=None):
    pPr = para._p.get_or_add_pPr()
    spg = OxmlElement('w:spacing')
    spg.set(qn('w:before'), str(before))
    spg.set(qn('w:after'),  str(after))
    if line:
        spg.set(qn('w:line'),     str(line))
        spg.set(qn('w:lineRule'), 'auto')
    pPr.append(spg)

# ── Helper: right-aligned tab stop (for dates) ───────────────────────────────
def add_right_tab(para, pos=9638):
    pPr  = para._p.get_or_add_pPr()
    tabs = OxmlElement('w:tabs')
    tab_el = OxmlElement('w:tab')
    tab_el.set(qn('w:val'), 'right')
    tab_el.set(qn('w:pos'), str(pos))
    tabs.append(tab_el)
    pPr.append(tabs)

# ── Helper: styled run ────────────────────────────────────────────────────────
def run(para, text, size=9, color=MID, bold=False, italic=False):
    r = para.add_run(text)
    r.font.size      = Pt(size)
    r.font.color.rgb = color
    r.bold   = bold
    r.italic = italic
    return r

# ── Helper: horizontal rule ───────────────────────────────────────────────────
def add_hrule(doc, color="9999CC"):
    p   = doc.add_paragraph()
    pPr = p._p.get_or_add_pPr()
    pb  = OxmlElement('w:pBdr')
    bot = OxmlElement('w:bottom')
    bot.set(qn('w:val'),   'single')
    bot.set(qn('w:sz'),    '4')
    bot.set(qn('w:space'), '1')
    bot.set(qn('w:color'), color)
    pb.append(bot)
    pPr.append(pb)
    set_spacing(p, before=0, after=60)
    return p

# ── Helper: section heading ───────────────────────────────────────────────────
def add_section_heading(doc, text):
    p = doc.add_paragraph()
    run(p, text.upper(), size=9, color=ACCENT, bold=True)
    set_spacing(p, before=160, after=30)
    add_hrule(doc)

# ── Helper: title line with right-aligned date ───────────────────────────────
def add_title_line(doc, title, sub, period, before=60):
    p = doc.add_paragraph()
    run(p, title, size=10, color=DARK, bold=True)
    if sub:
        run(p, f"  ·  {sub}", size=9, color=MID)
    if period:
        run(p, f"\t{period}", size=9, color=LIGHT)
    add_right_tab(p)
    set_spacing(p, before=before, after=20)
    return p

# ── Helper: bullet ────────────────────────────────────────────────────────────
def add_bullet(doc, text):
    bul = doc.add_paragraph(style='List Bullet')
    run(bul, text, size=9, color=MID)
    set_spacing(bul, before=0, after=10)
    return bul

# ── Helper: remove all table borders ─────────────────────────────────────────
def remove_table_borders(table):
    tbl  = table._tbl
    tblPr = tbl.tblPr if tbl.tblPr is not None else OxmlElement('w:tblPr')
    tblBorders = OxmlElement('w:tblBorders')
    for side in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        el = OxmlElement(f'w:{side}')
        el.set(qn('w:val'), 'none')
        tblBorders.append(el)
    tblPr.append(tblBorders)
    if tbl.tblPr is None:
        tbl.append(tblPr)

# ═══════════════════════════════════════════════════════════════════════════════
#  HEADER, two-column table (text left, photo right)
# ═══════════════════════════════════════════════════════════════════════════════
PHOTO_PATH = os.path.join(HERE, "public", "portrait.jpg")

header_tbl = doc.add_table(rows=1, cols=2)
remove_table_borders(header_tbl)
header_tbl.columns[0].width = Cm(13.3)
header_tbl.columns[1].width = Cm(3.7)

left_cell  = header_tbl.cell(0, 0)
right_cell = header_tbl.cell(0, 1)
left_cell.width  = Cm(13.3)
right_cell.width = Cm(3.7)

left_cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER

name_p = left_cell.paragraphs[0]
run(name_p, "Sebastian Larsson", size=26, color=DARK, bold=True)
set_spacing(name_p, before=0, after=20)

title_p = left_cell.add_paragraph()
run(title_p, "Full-Stack Developer  ·  C# / .NET  ·  TypeScript / React  ·  AI Integration",
    size=11, color=ACCENT)
set_spacing(title_p, before=0, after=60)

for items in (
    ["Halmstad, Sweden", "sebbelarsson9601@gmail.com"],
    ["sebbe-portfolio.onrender.com", "github.com/ManaInfectedRP"],
    ["linkedin.com/in/sebastian-larsson-b45803246"],
):
    cp = left_cell.add_paragraph()
    for i, item in enumerate(items):
        run(cp, item, size=9, color=MID)
        if i < len(items) - 1:
            run(cp, "   |   ", size=9, color=LIGHT)
    set_spacing(cp, before=0, after=10)

right_cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
photo_p = right_cell.paragraphs[0]
photo_p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
if os.path.exists(PHOTO_PATH):
    photo_p.add_run().add_picture(PHOTO_PATH, width=Cm(3.4))

add_hrule(doc, "6C63FF")

# ═══════════════════════════════════════════════════════════════════════════════
#  PROFILE
# ═══════════════════════════════════════════════════════════════════════════════
add_section_heading(doc, "Profile")

profile_p = doc.add_paragraph()
run(profile_p,
    "Full-stack developer with a Higher Vocational Education in Software Development with AI "
    "specialisation (highest grade, VG, in every course) and two internship periods at "
    "Podmanager.AI. I build complete, tested products in TypeScript/React and C#/.NET, from data "
    "model and API to UI, deployment and LLM features. As lead developer of Vanirix Orbital "
    "Command I designed and built a 25+ tool SEO and BI platform with role-based access control, "
    "Anthropic API features and 60+ test files. Before software I worked as a mechanic, which is "
    "where my way of working comes from: find the root cause, fix it, and verify that it works.",
    size=9.5, color=MID)
set_spacing(profile_p, before=0, after=20, line=264)

# ═══════════════════════════════════════════════════════════════════════════════
#  EXPERIENCE
# ═══════════════════════════════════════════════════════════════════════════════
add_section_heading(doc, "Experience")

experience = [
    ("Full-Stack Developer & CTO", "Vanirix, early-stage startup", "Jun 2026 – present", [
        "Designed and built Vanirix Orbital Command, a customer-facing platform with 25+ tools for "
        "SEO, site analytics, BI and lead intelligence (Next.js 15, React 19, TypeScript, "
        "PostgreSQL, Drizzle ORM)",
        "Designed a role-based permission matrix stored in the database and enforced on every "
        "page, API route and WebSocket connection, with team workspaces, plans and usage tracking",
        "Built BI Studio (dataset import, column profiling, configurable dashboard grid) and "
        "integrated LLM features through the Anthropic API",
        "Wrote 60+ Vitest test files covering auth, billing, BI and tools; deploys to Railway "
        "with schema migrations and start-up health checks. Also built the public site vanirix.com",
    ]),
    ("Full-Stack Developer, LIA internship", "Podmanager.AI",
     "Aug – Dec 2025, Feb – May 2026", [
        "Developed features across frontend and backend in a small full-stack team, working "
        "closely with colleagues on shared code and solutions",
        "Returned for a second internship period after the first one ended",
    ]),
    ("Warehouse Worker & Picker", "Enyroom AB, Halmstad", "2023", []),
    ("Mechanic", "Göstorps Nissan Bil AB, Laholm", "2019 – 2020", [
        "Fault diagnosis and repair: systematic troubleshooting, root-cause fixes and verification",
    ]),
]

for role, place, period, bullets in experience:
    add_title_line(doc, role, place, period)
    for b in bullets:
        add_bullet(doc, b)

# ═══════════════════════════════════════════════════════════════════════════════
#  TECHNICAL SKILLS
# ═══════════════════════════════════════════════════════════════════════════════
add_section_heading(doc, "Technical Skills")

skill_groups = [
    ("Programming",       "C# · TypeScript · JavaScript · Python · SQL · HTML / CSS"),
    (".NET",              "ASP.NET Core · Blazor Server · SignalR · Entity Framework Core · WPF / MVVM · REST APIs"),
    ("Web & mobile",      "React · Next.js · React Native / Expo · Node.js · Express · FastAPI · WebSockets · WebRTC · Tailwind CSS"),
    ("Data",              "PostgreSQL · Drizzle ORM · MongoDB · SQLite"),
    ("AI / LLM",          "Anthropic API · OpenAI API (Structured Outputs) · LLM integration · PyTorch · Whisper · XTTS · MusicGen"),
    ("Testing & DevOps",  "Vitest · pytest · end-to-end testing · Docker / Compose · Git / GitHub · CI/CD · Railway · Render · Cloudflare Workers"),
    ("Architecture",      "Clean Architecture · MVVM · role-based access control · server-authoritative real-time state"),
]

for label, items in skill_groups:
    p = doc.add_paragraph()
    run(p, f"{label}:  ", size=9, color=DARK, bold=True)
    run(p, items, size=9, color=MID)
    set_spacing(p, before=0, after=25)

# ═══════════════════════════════════════════════════════════════════════════════
#  SELECTED PROJECTS
# ═══════════════════════════════════════════════════════════════════════════════
add_section_heading(doc, "Selected Projects")

projects = [
    (
        "Escape Room Platform", "github.com/ManaInfectedRP/EscapeRoomDotnet", "2026",
        ".NET 10, ASP.NET Core, Blazor Server, SignalR, EF Core, SQLite, Three.js, Docker",
        ["Real-time multiplayer with server-authoritative clock, score and puzzle state over "
         "SignalR; solutions never reach the client",
         "Clean Architecture (Domain / Application / Infrastructure / Api / Web); unique DB "
         "indexes block duplicate solves at the data layer",
         "95 automated tests, including every shipped room played from start to finish"],
    ),
    (
        "Kulör & Ruta", "github.com/ManaInfectedRP/Kulor-Ruta", "2026",
        "C#, .NET 10, TypeScript, React, Electron, WebGL2 / GLSL, FFmpeg, NVENC, WASAPI",
        ["Video editor with node-based colour grading in a 16-bit float WebGL2 pipeline shared "
         "by preview and export",
         "Screen recorder with constant-frame-rate capture that keeps audio and video in sync "
         "and survives crashes mid-recording",
         "48 unit tests and 62 end-to-end checks in real Electron, with frame-exact export comparison"],
    ),
    (
        "WorkSearcher", "github.com/ManaInfectedRP/WorkSearcher", "2026",
        "Python, FastAPI, PostgreSQL, React, OpenAI API, MinHash LSH, Docker",
        ["Swedish job aggregator pulling JobTech, Adzuna, Greenhouse and Lever through a "
         "pluggable connector interface",
         "OpenAI Structured Outputs for per-listing summary, relevance score and EN→SV "
         "translation; MinHash LSH dedup across sources",
         "pytest-covered backend with async connector tests; live demo deployed on Render"],
    ),
    (
        "PodPlayer AI", "private repository", "2026",
        "React, TypeScript, React Native / Expo, FastAPI, MongoDB, Tailwind CSS",
        ["Podcast and audiobook platform: PWA and mobile app sharing one FastAPI backend, with "
         "background playback, lock-screen controls and offline downloads",
         "AI-generated playlists and Calendar Picks built from the user's upcoming events; "
         "virtualised lists for 500+ episodes"],
    ),
    (
        "System Monitor", "github.com/ManaInfectedRP/System-Monitor", "2026",
        "C#, .NET 9, WPF, MVVM, Windows Performance Counters, ETW",
        ["Task Manager-style app: live CPU, RAM, GPU, disk and network usage, process "
         "management and disk scanner, no admin rights needed"],
    ),
    (
        "Song Studio & VoiceClone Studio", "AI audio desktop apps", "2026",
        "Python, PyTorch, CUDA, OpenAI API, MusicGen, Bark, Coqui XTTS-v2, Faster Whisper",
        ["Prompt-to-song pipeline (lyrics, vocals, instruments): ~30 s per song on GPU versus "
         "5–15 min on CPU",
         "Zero-shot voice cloning in 17+ languages, shipped as a single-file Windows executable"],
    ),
]

for title, link, year, tech, highlights in projects:
    add_title_line(doc, title, link, year, before=70)
    tech_p = doc.add_paragraph()
    run(tech_p, "Tech: ", size=8.5, color=ACCENT, bold=True)
    run(tech_p, tech, size=8.5, color=MID)
    set_spacing(tech_p, before=0, after=15)
    for h in highlights:
        add_bullet(doc, h)

# ═══════════════════════════════════════════════════════════════════════════════
#  EDUCATION
# ═══════════════════════════════════════════════════════════════════════════════
add_section_heading(doc, "Education")

add_title_line(doc, "Software Development with AI Specialisation",
               "YH, NBI/Handelsakademin, Halmstad",
               "2024 – 2026", before=0)
add_bullet(doc, "Higher Vocational Education (2 years). Highest grade (VG) in every course. "
               "Two LIA internship periods at Podmanager.AI")
lang_p = doc.add_paragraph()
run(lang_p, "Languages:  ", size=9, color=DARK, bold=True)
run(lang_p, "Swedish and English, both fluent", size=9, color=MID)
set_spacing(lang_p, before=60, after=0)

# ═══════════════════════════════════════════════════════════════════════════════
#  REFERENCES
# ═══════════════════════════════════════════════════════════════════════════════
add_section_heading(doc, "References")

references = [
    ("Marcus Granberg", "Manager, Podmanager.AI · my LIA supervisor",
     "marcus.granberg@podmanager.ai  ·  076-100 04 71"),
    ("Antonio Prgomet", "Teacher and mentor, NBI/Handelsakademin",
     "antonio.prgomet@nbi-handelsakademin.se"),
    ("Robert Ploski", "Thesis partner and classmate, NBI/Handelsakademin",
     "robert.ploski90@gmail.com"),
]

for name, relation, contact in references:
    p = doc.add_paragraph()
    run(p, name, size=9.5, color=DARK, bold=True)
    run(p, f"  ·  {relation}", size=9, color=MID)
    set_spacing(p, before=40, after=0)
    c_p = doc.add_paragraph()
    run(c_p, contact, size=8.5, color=LIGHT)
    set_spacing(c_p, before=0, after=20)

# ═══════════════════════════════════════════════════════════════════════════════
#  Save
# ═══════════════════════════════════════════════════════════════════════════════
# Build the .docx in a temp folder, then convert it to PDF with LibreOffice
SOFFICE = shutil.which("soffice") or r"C:\Program Files\LibreOffice\program\soffice.exe"
output = os.path.join(HERE, "Sebastian_Larsson_CV.pdf")
with tempfile.TemporaryDirectory() as tmp:
    docx_path = os.path.join(tmp, "Sebastian_Larsson_CV.docx")
    doc.save(docx_path)
    subprocess.run([SOFFICE, "--headless", "--convert-to", "pdf", "--outdir", tmp, docx_path],
                   check=True, capture_output=True)
    shutil.copy(os.path.join(tmp, "Sebastian_Larsson_CV.pdf"), output)
# The portfolio serves the CV from public/ (Download CV buttons)
shutil.copy(output, os.path.join(HERE, "public", "Sebastian_Larsson_CV.pdf"))
print(f"Saved: {output} (and public/)")
