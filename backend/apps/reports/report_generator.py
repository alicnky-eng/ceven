import io
from datetime import datetime

from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas


class ISO14064ReportGenerator:
    def __init__(self, facility_name: str, year: int):
        self.facility_name = facility_name
        self.year = year

    def generate_pdf(self) -> io.BytesIO:
        buffer = io.BytesIO()
        pdf = canvas.Canvas(buffer, pagesize=A4)
        pdf.setFont('Helvetica-Bold', 16)
        pdf.drawString(72, 790, 'SERA GAZI ENVANTER RAPORU')
        pdf.setFont('Helvetica', 12)
        pdf.drawString(72, 760, f'Tesis: {self.facility_name}')
        pdf.drawString(72, 740, f'Donem: {self.year}')
        pdf.drawString(72, 720, f'Tarih: {datetime.now().strftime("%d.%m.%Y")}')
        pdf.showPage()
        pdf.save()
        buffer.seek(0)
        return buffer
