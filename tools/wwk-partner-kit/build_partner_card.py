#!/usr/bin/env python3
"""Build the one-page WWK community partner handout from local assets."""

from pathlib import Path

from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[2]
DEST = ROOT / "assets/downloads/buoy-family-safety-plan-partner-card.pdf"
QR = ROOT / "assets/images/buoy-family-safety-plan-qr.png"
BUOY = ROOT / "assets/images/show/wwk-cast-buoy.png"
URL = (
    "https://www.waterwisekids.com/tools/family-water-safety-plan.html"
    "?utm_source=community_partner&utm_medium=print_qr&utm_campaign=buoy_safety_plan"
)


def build() -> None:
    if not QR.is_file() or not BUOY.is_file():
        raise SystemExit("QR or Buoy asset is missing; regenerate the QR before building")
    DEST.parent.mkdir(parents=True, exist_ok=True)
    pdf = canvas.Canvas(str(DEST), pagesize=letter, pageCompression=1)
    pdf.setTitle("Buoy's family water safety plan - community partner handout")
    pdf.setAuthor("WaterWiseKids")
    width, height = letter
    blue, navy, pale = HexColor("#075985"), HexColor("#0f172a"), HexColor("#e0f2fe")

    pdf.setFillColor(blue)
    pdf.rect(0, height - 174, width, 174, fill=1, stroke=0)
    pdf.drawImage(str(BUOY), width - 151, height - 147, 105, 105, mask="auto")
    pdf.setFillColor(white)
    pdf.setFont("Helvetica-Bold", 13)
    pdf.drawString(48, height - 49, "WaterWiseKids  |  FREE FAMILY TOOL")
    pdf.setFont("Helvetica-Bold", 27)
    pdf.drawString(48, height - 91, "Plan before the next")
    pdf.drawString(48, height - 123, "swim day.")
    pdf.setFont("Helvetica", 12)
    pdf.drawString(48, height - 151, "Five minutes now can make the next water day safer.")

    pdf.setFillColor(navy)
    pdf.setFont("Helvetica-Bold", 19)
    pdf.drawString(48, 575, "Build your family water safety plan")
    pdf.setFont("Helvetica", 12)
    pdf.drawString(48, 550, "Answer a few questions, then print a plan for every caregiver.")

    bullets = [
        "Name the adult watching the water, with a clear handoff.",
        "Check barriers, fitted life jackets, and emergency steps.",
        "Adapt the plan to your children and the places you swim.",
    ]
    for index, line in enumerate(bullets):
        y = 511 - index * 31
        pdf.setFillColor(blue)
        pdf.circle(56, y + 3, 4, fill=1, stroke=0)
        pdf.setFillColor(navy)
        pdf.setFont("Helvetica", 11.5)
        pdf.drawString(70, y, line)

    pdf.setFillColor(pale)
    pdf.roundRect(48, 161, width - 96, 225, 16, fill=1, stroke=0)
    pdf.drawImage(str(QR), 64, 180, 184, 184, mask="auto")
    pdf.linkURL(URL, (64, 180, 248, 364), relative=0)
    pdf.setFillColor(navy)
    pdf.setFont("Helvetica-Bold", 20)
    pdf.drawString(271, 322, "Scan with your phone")
    pdf.setFont("Helvetica", 12)
    pdf.drawString(271, 294, "No account or payment needed.")
    pdf.drawString(271, 272, "Create a printable plan at home.")
    pdf.setFillColor(blue)
    pdf.setFont("Helvetica-Bold", 11)
    pdf.drawString(271, 230, "waterwisekids.com")

    pdf.setFillColor(navy)
    pdf.setFont("Helvetica", 10)
    pdf.drawString(48, 126, "Swim lessons help, but no child is drown-proof. Keep supervision and barriers in place.")
    pdf.drawString(48, 108, "Share this handout through pools, camps, libraries, and pediatric practices.")
    pdf.setStrokeColor(HexColor("#cbd5e1"))
    pdf.line(48, 82, width - 48, 82)
    pdf.setFillColor(HexColor("#475569"))
    pdf.setFont("Helvetica", 9)
    pdf.drawString(48, 61, "WaterWiseKids is published by VTL Holding LLC. Educational tool; not a substitute for supervision.")
    pdf.save()
    print(f"WROTE {DEST}")


if __name__ == "__main__":
    build()
