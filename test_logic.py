from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from models import Base, Producto, Compra, Stock, Gasto, Cliente
from logic import registrar_venta, registrar_abono_y_actualizar_saldo, calcular_utilidad_neta, obtener_metricas_dashboard

# Configuración de base de datos en memoria para pruebas
engine = create_engine('sqlite:///:memory:')
Base.metadata.create_all(engine)
Session = sessionmaker(bind=engine)
session = Session()

print("1. Inicializando datos de prueba (incluyendo CRM)...")
# Crear producto
prod = Producto(nombre="Laptop Gamer", precio_base=1000.0)
session.add(prod)

# Crear cliente para CRM
cliente = Cliente(nombre="Juan Perez", email="juan@example.com")
session.add(cliente)
session.commit()

# Crear stock inicial (10 unidades)
stock = Stock(producto_id=prod.id, cantidad_actual=10)
session.add(stock)

# Registrar una compra
compra = Compra(producto_id=prod.id, cantidad=10, costo_total=8000.0)
session.add(compra)

# Registrar un gasto
gasto = Gasto(descripcion="Publicidad", monto=500.0)
session.add(gasto)
session.commit()

print(f"Ganancia actual de la compra inicial: ${compra.ganancia_actual} (Aún no hay ventas)")

print("\n2. Probando Registro de Venta con CRM y Movilidad")
# Vender 6 unidades (Stock quedará en 4, lo que debe disparar el aviso)
# Origen "App Movil" para tracking y sumando puntos a Juan Perez
venta1 = registrar_venta(
    session, 
    producto_id=prod.id, 
    cantidad=6, 
    total=6500.0,
    cliente_id=cliente.id,
    origen_venta="App Movil",
    vendedor_id=1,
    latitud=-34.6037,
    longitud=-58.3816
)
print(f"Venta registrada. ID: {venta1.id} | Total: ${venta1.total} | Origen: {venta1.origen_venta}")
print(f"Puntos de fidelidad del cliente {cliente.nombre}: {cliente.puntos_fidelidad} puntos")

print("\n3. Probando Gestión de Cuentas por Cobrar (Abonos)")
abono1 = registrar_abono_y_actualizar_saldo(session, venta_id=venta1.id, monto=3000.0)
print(f"Abono 1 registrado por: ${abono1.monto}. Nuevo saldo: ${venta1.saldo}")

abono2 = registrar_abono_y_actualizar_saldo(session, venta_id=venta1.id, monto=1500.0)
print(f"Abono 2 registrado por: ${abono2.monto}. Nuevo saldo: ${venta1.saldo}")

print("\n4. Panel de Métricas Avanzado (Dashboard)")
metricas = obtener_metricas_dashboard(session)
for k, v in metricas.items():
    print(f" - {k}: {v}")

print("\n¡Todas las pruebas finalizaron con éxito!")
