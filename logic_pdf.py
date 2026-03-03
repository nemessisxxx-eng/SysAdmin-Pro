import os
from fpdf import FPDF
from datetime import datetime

class PDF(FPDF):
    def header(self):
        # Arial bold 15
        self.set_font('Arial', 'B', 20)
        # Título
        self.set_text_color(99, 102, 241) # Color primario SysAdmin Pro
        self.cell(0, 10, 'SysAdmin Pro', 0, 1, 'L')
        self.set_font('Arial', '', 12)
        self.set_text_color(100, 116, 139)
        self.cell(0, 6, 'Tu Empresa S.A.', 0, 1, 'L')
        self.cell(0, 6, 'contacto@tuempresa.com', 0, 1, 'L')
        
        # Etiqueta de Factura a la derecha
        self.set_y(10)
        self.set_font('Arial', 'B', 24)
        self.set_text_color(51, 65, 85)
        self.cell(0, 10, 'FACTURA', 0, 1, 'R')
        
        # Línea de separación
        self.set_y(35)
        self.set_draw_color(99, 102, 241)
        self.set_line_width(0.5)
        self.line(10, 35, 200, 35)
        self.ln(10)

    def footer(self):
        # Posición a 1.5 cm del fondo
        self.set_y(-15)
        # Arial italic 8
        self.set_font('Arial', 'I', 8)
        self.set_text_color(148, 163, 184)
        # Número de página
        self.cell(0, 10, 'Documento generado automáticamente por SysAdmin Pro - Página %s' % self.page_no(), 0, 0, 'C')

def generar_factura_pdf(id_venta: int, factura_num: str, fecha: datetime, cliente_nombre: str, detalles: list, total: float):
    """
    Genera un PDF de factura usando fpdf2 y lo guarda en el directorio /facturas.
    Los 'detalles' deben ser una lista de diccionarios con: {'producto', 'cantidad', 'precio_unitario', 'subtotal'}
    """
    # Crear carpeta si no existe
    directorio_facturas = os.path.join(os.path.dirname(__file__), "facturas")
    os.makedirs(directorio_facturas, exist_ok=True)
    
    pdf = PDF()
    pdf.add_page()
    
    # Información de la Factura y Cliente
    pdf.set_font('Arial', 'B', 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(100, 8, f'Facturado a: {cliente_nombre}', 0, 0, 'L')
    
    pdf.set_font('Arial', '', 10)
    pdf.set_text_color(100, 116, 139)
    pdf.cell(0, 8, f'Num. Factura: {factura_num}', 0, 1, 'R')
    pdf.cell(100, 6, '', 0, 0)
    pdf.cell(0, 6, f'Fecha: {fecha.strftime("%Y-%m-%d %H:%M")}', 0, 1, 'R')
    pdf.cell(100, 6, '', 0, 0)
    pdf.cell(0, 6, f'ID Venta: {id_venta}', 0, 1, 'R')
    pdf.ln(10)
    
    # Cabecera de la tabla
    pdf.set_fill_color(241, 245, 249)
    pdf.set_font('Arial', 'B', 10)
    pdf.set_text_color(71, 85, 105)
    pdf.cell(85, 10, 'Descripción', 1, 0, 'L', 1)
    pdf.cell(20, 10, 'Cant.', 1, 0, 'C', 1)
    pdf.cell(40, 10, 'Precio Unit.', 1, 0, 'R', 1)
    pdf.cell(45, 10, 'Importe', 1, 1, 'R', 1)
    
    # Contenido de la tabla
    pdf.set_font('Arial', '', 10)
    pdf.set_text_color(15, 23, 42)
    
    for item in detalles:
        pdf.cell(85, 10, str(item.get('producto', '')), 1, 0, 'L')
        pdf.cell(20, 10, str(item.get('cantidad', 0)), 1, 0, 'C')
        pdf.cell(40, 10, f"${float(item.get('precio_unitario', 0)):.2f}", 1, 0, 'R')
        pdf.cell(45, 10, f"${float(item.get('subtotal', 0)):.2f}", 1, 1, 'R')
        
    pdf.ln(5)
    
    # Total
    pdf.set_font('Arial', 'B', 12)
    pdf.cell(145, 10, 'TOTAL:', 0, 0, 'R')
    pdf.set_text_color(16, 185, 129) # Verde Success
    pdf.cell(45, 10, f"${total:.2f}", 0, 1, 'R')
    
    # Guardar
    safe_cliente = cliente_nombre.replace(" ", "_").replace("/", "-")
    filename = f"Factura_{factura_num}_{safe_cliente}.pdf"
    file_path = os.path.join(directorio_facturas, filename)
    
    pdf.output(file_path)
    return file_path
