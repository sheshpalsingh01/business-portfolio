"""Regenerate the downloadable PDF with ReportLab. The website serves the checked-in file."""
import json
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[1]
BUSINESS = json.loads((ROOT / "data/business.json").read_text())
OUTPUT = ROOT / "assets/discovery-worksheet.pdf"
WIDTH, HEIGHT = A4
LEFT, RIGHT = 44, WIDTH - 44
CONTENT = RIGHT - LEFT
INK = HexColor("#13243D")
MUTED = HexColor("#48586B")
BLUE = HexColor("#285EB7")
LINE = HexColor("#B6C5D8")
PAPER = HexColor("#F8FAFD")


def build():
    pdf = canvas.Canvas(str(OUTPUT), pagesize=A4, pageCompression=1, lang="en")
    pdf.setTitle("Business workflow discovery worksheet")
    pdf.setAuthor(BUSINESS["name"])
    pdf.setCreator(BUSINESS["name"])
    pdf.setSubject("A fillable worksheet for mapping a business workflow and agreeing on a pilot.")

    def text(left, top, value, size, font="Helvetica", color=INK, right=False):
        pdf.setFillColor(color)
        pdf.setFont(font, size)
        draw = pdf.drawRightString if right else pdf.drawString
        draw(left, HEIGHT - top, value)

    def rule(top):
        pdf.setStrokeColor(LINE)
        pdf.setLineWidth(0.6)
        pdf.line(LEFT, HEIGHT - top, RIGHT, HEIGHT - top)

    def header(stage, title, purpose):
        for offset, color in [(10, "#3262DA"), (5, "#5284EF"), (0, "#87B2FF")]:
            top = 33 + offset
            diamond = pdf.beginPath()
            diamond.moveTo(LEFT, HEIGHT - top - 6)
            for x, y in [(12, 0), (24, 6), (12, 12)]:
                diamond.lineTo(LEFT + x, HEIGHT - top - y)
            diamond.close()
            pdf.setFillColor(HexColor(color))
            pdf.drawPath(diamond, fill=1, stroke=0)
        text(LEFT+32, 50, BUSINESS["name"], 17, "Helvetica-Bold")
        text(RIGHT, 48, "BUSINESS WORKFLOW DISCOVERY", 9, "Courier-Bold", BLUE, right=True)
        rule(70)
        text(LEFT, 102, stage, 10, "Courier-Bold", BLUE)
        text(LEFT, 141, title, 30, "Helvetica-Bold")
        text(LEFT, 165, purpose, 11, color=MUTED)

    def field(key, label, x, top, width, height, multiline=False):
        pdf.acroForm.textfield(
            name=key, tooltip=label, x=x, y=HEIGHT-top-height,
            width=width, height=height, fontName="Helvetica", fontSize=11,
            textColor=INK, fillColor=PAPER, borderColor=LINE, borderWidth=0.7,
            fieldFlags="multiline doNotScroll" if multiline else "doNotScroll",
            maxlen=0, annotationFlags="print", forceBorder=True,
        )

    def short_field(key, label, x, top, width):
        text(x, top, label, 10.5, "Helvetica-Bold")
        field(key, label, x, top+9, width, 30)

    def question(key, label, hint, top, height):
        text(LEFT, top, label, 14, "Helvetica-Bold")
        text(LEFT, top+18, hint, 10.5, color=MUTED)
        field(key, label, LEFT, top+30, CONTENT, height, multiline=True)

    def footer(page, note):
        rule(789)
        text(LEFT, 808, note, 9, color=MUTED)
        text(RIGHT, 808, f"{page} / 2", 9, "Courier-Bold", BLUE, right=True)
        pdf.showPage()

    header("CURRENT WORKFLOW", "Map the work as it happens today",
           "Choose one recurring task. Type into the fields or print a copy to complete by hand.")
    half = (CONTENT-18)/2
    short_field("workflow", "Workflow name", LEFT, 209, half)
    short_field("team", "Organization or team", LEFT+half+18, 209, half)
    short_field("owner", "Contact name", LEFT, 278, half)
    short_field("reply", "Preferred reply channel", LEFT+half+18, 278, half)
    question("start_finish", "What starts the task, and what counts as done?",
             "For example, a quote request arrives and a sales owner accepts responsibility for it.", 362, 72)
    question("handoffs", "Who handles each step, and which tools do they use?",
             "List the steps in order. Include the person, system, or document at each handoff.", 501, 72)
    question("friction", "Where does work slow down or need correcting?",
             "Describe a recent delay, repeated entry, missed handoff, or error and its effect.", 640, 72)
    footer(1, "Use synthetic or redacted examples. Leave out customer identifiers and credentials.")

    header("PILOT SCOPE", "Define a useful first pilot",
           "Use the workflow on page one to agree on a small change your team can evaluate.")
    question("pilot_step", "Which step would you try automating first?",
             "Name the input, the output you want, and anything the pilot should leave to a person.", 218, 73)
    question("review", "When should the workflow pause for human review?",
             "Give an exception, who should receive it, and what they need to decide.", 356, 73)
    question("example", "What example could you use to test the idea?",
             "Describe a synthetic or redacted input and the result you would expect.", 494, 73)
    question("success", "What result would make the pilot worth continuing?",
             "Identify what you would compare with today’s process and who can judge the result.", 632, 80)
    footer(2, "Save your completed copy and share it when you arrange the discovery conversation.")
    pdf.save()


if __name__ == "__main__":
    build()
