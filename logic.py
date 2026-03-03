from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import datetime
from models import Compra, Venta, Gasto, Abono, Stock, Producto, Cliente

def calcular_utilidad_neta(session: Session) -> float:
    """
    Resta los Gastos y el Costo de Compra del Total de Ventas.
    """
    total_ventas = sum(v.total for v in session.query(Venta).all())
    total_gastos = sum(g.monto for g in session.query(Gasto).all())
    total_compras = sum(c.costo_total for c in session.query(Compra).all())
    
    return total_ventas - total_gastos - total_compras

def obtener_metricas_dashboard(session: Session) -> dict:
    """
    Panel de Métricas (Dashboard) Avanzado:
    Retorna indicadores clave como ventas de hoy, rentabilidad y transacciones por origen.
    """
    hoy = datetime.utcnow().date()
    ventas = session.query(Venta).all()
    
    ventas_hoy = sum(v.total for v in ventas if v.fecha.date() == hoy)
    total_ventas = sum(v.total for v in ventas)
    
    # Herramientas de Movilidad y Control: Análisis de orígenes
    origenes = {}
    for v in ventas:
        origenes[v.origen_venta] = origenes.get(v.origen_venta, 0) + 1
        
    return {
        "ventas_hoy": ventas_hoy,
        "total_ventas": total_ventas,
        "utilidad_neta_global": calcular_utilidad_neta(session),
        "total_transacciones": len(ventas),
        "transacciones_por_origen": origenes
    }

def registrar_venta(session: Session, producto_id: int, cantidad: int, total: float,
                    cliente_id: int | None = None, origen_venta: str = "Local", 
                    vendedor_id: int | None = None, latitud: float | None = None, longitud: float | None = None) -> Venta:
    """
    Registra una Venta, verifica si queda suficiente cantidad en Stock,
    gestiona políticas de CRM (puntos de fidelidad) y tracking de movilidad.
    """
    stock = session.query(Stock).filter_by(producto_id=producto_id).first()
    
    if not stock or stock.cantidad_actual < cantidad:
        raise ValueError("No hay suficiente stock para realizar la venta.")
        
    # Reducir stock
    stock.cantidad_actual -= cantidad
    
    # Crear la venta (el saldo inicial es igual al total de la venta)
    nueva_venta = Venta(
        producto_id=producto_id, 
        cliente_id=cliente_id,
        cantidad=cantidad, 
        total=total, 
        saldo=total,
        origen_venta=origen_venta,
        vendedor_id=vendedor_id,
        latitud=latitud,
        longitud=longitud
    )
    session.add(nueva_venta)
    
    # CRM y Fidelización: Otorgar 1 punto por cada $10 de compra
    if cliente_id:
        cliente = session.query(Cliente).filter_by(id=cliente_id).first()
        if cliente:
            puntos_ganados = int(total // 10)
            cliente.puntos_fidelidad += puntos_ganados
            
    session.commit()
    
    # Aviso si baja de 5 (podría ser un print, logger o sistema de notificaciones)
    if stock.cantidad_actual < 5:
        print(f"AVISO: El stock del producto ID {producto_id} ha bajado de 5 unidades. Nivel actual: {stock.cantidad_actual}")
        
    return nueva_venta

def registrar_abono_y_actualizar_saldo(session: Session, venta_id: int, monto: float) -> Abono:
    """
    Crea un Abono vinculado a una Venta y actualiza el campo Saldo de forma automática.
    """
    # Buscar venta
    venta = session.query(Venta).filter_by(id=venta_id).first()
    if not venta:
        raise ValueError("La venta no existe.")
        
    if monto > venta.saldo:
        raise ValueError("El abono no puede ser mayor al saldo pendiente.")
        
    # Crear abono
    nuevo_abono = Abono(venta_id=venta_id, monto=monto)
    session.add(nuevo_abono)
    
    # Actualizar saldo automáticamente
    venta.saldo -= monto
    
    session.commit()
    return nuevo_abono
