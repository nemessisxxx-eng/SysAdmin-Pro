import os
from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, create_engine
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime

Base = declarative_base()

def get_engine():
    db_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "sysadmin.db"))
    return create_engine(f"sqlite:///{db_path}")

def init_db():
    engine = get_engine()
    Base.metadata.create_all(engine)
    return engine

class Producto(Base):
    __tablename__ = 'productos'
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    nombre = Column(String, nullable=False)
    descripcion = Column(String)
    precio_base = Column(Float)
    
    # Relaciones
    compras = relationship("Compra", back_populates="producto")
    ventas = relationship("Venta", back_populates="producto")
    stock = relationship("Stock", back_populates="producto", uselist=False)

class Compra(Base):
    __tablename__ = 'compras'
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    producto_id = Column(Integer, ForeignKey('productos.id'), nullable=False)
    cantidad = Column(Integer, nullable=False)
    costo_total = Column(Float, nullable=False)
    fecha = Column(DateTime, default=datetime.utcnow)
    
    # Relaciones
    producto = relationship("Producto", back_populates="compras")

    @property
    def ganancia_actual(self):
        # Calcula la ganancia restando el costo total de lo ya vendido de este producto
        if self.producto and self.producto.ventas:
            total_ventas = sum(venta.total for venta in self.producto.ventas)
            return total_ventas - self.costo_total
        return -self.costo_total

class Cliente(Base):
    __tablename__ = 'clientes'
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    nombre = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=True)
    telefono = Column(String, nullable=True)
    puntos_fidelidad = Column(Integer, default=0)
    fecha_registro = Column(DateTime, default=datetime.utcnow)
    
    # Relaciones
    ventas = relationship("Venta", back_populates="cliente")

class Venta(Base):
    __tablename__ = 'ventas'
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    producto_id = Column(Integer, ForeignKey('productos.id'), nullable=False)
    cliente_id = Column(Integer, ForeignKey('clientes.id'), nullable=True) # CRM
    cantidad = Column(Integer, nullable=False)
    total = Column(Float, nullable=False)
    saldo = Column(Float, nullable=False, default=0.0)
    fecha = Column(DateTime, default=datetime.utcnow)
    
    # Herramientas de Movilidad y Control
    origen_venta = Column(String, default="Local") # Ej: 'Local', 'App Movil', 'Web'
    vendedor_id = Column(Integer, nullable=True) # ID del empleado/usuario en dispositivo movil
    latitud = Column(Float, nullable=True) # Coordenada GPS
    longitud = Column(Float, nullable=True) # Coordenada GPS
    
    # Relaciones
    producto = relationship("Producto", back_populates="ventas")
    cliente = relationship("Cliente", back_populates="ventas")
    abonos = relationship("Abono", back_populates="venta")

class Stock(Base):
    __tablename__ = 'stock'
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    producto_id = Column(Integer, ForeignKey('productos.id'), nullable=False, unique=True)
    cantidad_actual = Column(Integer, default=0)
    
    # Relaciones
    producto = relationship("Producto", back_populates="stock")

class Gasto(Base):
    __tablename__ = 'gastos'
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    descripcion = Column(String, nullable=False)
    monto = Column(Float, nullable=False)
    fecha = Column(DateTime, default=datetime.utcnow)

class Abono(Base):
    __tablename__ = 'abonos'
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    venta_id = Column(Integer, ForeignKey('ventas.id'), nullable=False)
    monto = Column(Float, nullable=False)
    fecha = Column(DateTime, default=datetime.utcnow)
    
    # Relaciones
    venta = relationship("Venta", back_populates="abonos")

# Crear el motor de base de datos (SQLite para desarrollo local)
# engine = create_engine('sqlite:///sistema_gestion.db')
# Base.metadata.create_all(engine)
