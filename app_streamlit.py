import streamlit as st
import pandas as pd
from datetime import datetime
import os

from models import init_db, Venta, Producto, Cliente, Compra, Gasto, Abono, Stock
from logic import registrar_venta, calcular_utilidad_neta, obtener_metricas_dashboard, registrar_abono_y_actualizar_saldo
from logic_pdf import generar_factura_pdf

# Configuración Inicial de Página (Theme Oscuro Implícito en Streamlit al usar st.set_page_config)
st.set_page_config(page_title="SysAdmin Pro Backend", page_icon="📦", layout="wide")

# CSS Personalizado para semejar UI anterior
st.markdown("""
<style>
    .metric-card {
        background: #1e293b;
        border-radius: 10px;
        padding: 20px;
        color: white;
        text-align: center;
        border: 1px solid #334155;
    }
    .metric-value { font-size: 28px; font-weight: bold; color: #6366f1; }
    .metric-title { font-size: 14px; color: #94a3b8; text-transform: uppercase; }
</style>
""", unsafe_allow_html=True)

# Inicializar Base de Datos
@st.cache_resource
def get_db_engine():
    return init_db()

engine = get_db_engine()
from sqlalchemy.orm import sessionmaker
SessionMaker = sessionmaker(bind=engine)
session = SessionMaker()

# Funciones Auxiliares UI
def cargar_datos(modelo):
    return session.query(modelo).all()

# --- SIDEBAR MENU ---
st.sidebar.title("📦 SysAdmin Pro")
menu_opciones = ["Panel de Control", "Inventario", "Ventas", "Compras", "Abonos", "Gastos"]
seleccion = st.sidebar.radio("Navegación", menu_opciones)

# --- PANEL DE CONTROL ---
if seleccion == "Panel de Control":
    st.title("📊 Panel de Control Avanzado")
    metricas = obtener_metricas_dashboard(session)
    
    col1, col2, col3, col4 = st.columns(4)
    with col1:
        st.markdown(f"<div class='metric-card'><div class='metric-title'>Ventas de Hoy</div><div class='metric-value'>${metricas['ventas_hoy']:.2f}</div></div>", unsafe_allow_html=True)
    with col2:
        st.markdown(f"<div class='metric-card'><div class='metric-title'>Utilidad Neta</div><div class='metric-value' style='color:#10b981;'>${metricas['utilidad_neta_global']:.2f}</div></div>", unsafe_allow_html=True)
    with col3:
        st.markdown(f"<div class='metric-card'><div class='metric-title'>Transacciones</div><div class='metric-value'>{metricas['total_transacciones']}</div></div>", unsafe_allow_html=True)
    with col4:
        st.markdown(f"<div class='metric-card'><div class='metric-title'>Ventas Históricas</div><div class='metric-value'>${metricas['total_ventas']:.2f}</div></div>", unsafe_allow_html=True)

    st.subheader("Orígenes de Venta")
    if metricas['transacciones_por_origen']:
        df_origen = pd.DataFrame(list(metricas['transacciones_por_origen'].items()), columns=['Origen', 'Cantidad'])
        st.bar_chart(df_origen.set_index('Origen'))
    else:
        st.info("No hay datos de orígenes de venta aún.")

# --- VENTAS ---
elif seleccion == "Ventas":
    st.title("🛒 Gestión de Ventas")
    
    # Formulario Nueva Venta
    with st.expander("➕ Registrar Nueva Venta", expanded=False):
        with st.form("form_venta"):
            col1, col2 = st.columns(2)
            
            productos_db = cargar_datos(Producto)
            clientes_db = cargar_datos(Cliente)
            
            if not productos_db:
                st.warning("Debes agregar productos en el Inventario primero.")
                st.form_submit_button("Guardar (Bloqueado)", disabled=True)
            else:
                opciones_prod = {p.id: f"{p.nombre} (P. Base: ${p.precio_base})" for p in productos_db}
                prod_seleccionado_id = st.selectbox("Producto", options=list(opciones_prod.keys()), format_func=lambda x: opciones_prod[x])
                
                opciones_cli = {c.id: c.nombre for c in clientes_db}
                cli_seleccionado_id = st.selectbox("Cliente (Opcional)", options=[None] + list(opciones_cli.keys()), format_func=lambda x: opciones_cli[x] if x else "Consumidor Final")
                
                cantidad = st.number_input("Cantidad", min_value=1, value=1)
                
                # Para autocalcular Total en Base
                prod_real = session.query(Producto).get(prod_seleccionado_id)
                precio_sugerido = prod_real.precio_base * cantidad if prod_real and prod_real.precio_base else 0.0
                
                total = st.number_input("Total de la Venta ($)", min_value=0.0, value=float(precio_sugerido), step=1.0)
                origen = st.selectbox("Origen de Venta", ["Local", "App Movil", "Web"])
                
                submit = st.form_submit_button("Registrar Venta")
                
                if submit:
                    try:
                        venta = registrar_venta(session, prod_seleccionado_id, int(cantidad), float(total), cli_seleccionado_id, origen)
                        st.success(f"Venta #{venta.id} registrada con éxito. Saldo actual: ${venta.saldo}")
                    except ValueError as e:
                        st.error(str(e))
                    except Exception as e:
                        st.error(f"Error inesperado: {e}")

    st.subheader("Registros de Ventas")
    ventas_db = cargar_datos(Venta)
    if ventas_db:
        # Usar expanders o columnas para mostrar Ventas y opción PDF
        for v in ventas_db:
            col_info, col_pdf = st.columns([4, 1])
            cliente_str = v.cliente.nombre if v.cliente else "Consumidor Final"
            prod_str = v.producto.nombre if v.producto else "Producto Desconocido"
            
            with col_info:
                st.markdown(f"**Venta #{v.id}** | {v.fecha.strftime('%Y-%m-%d %H:%M')} | Cliente: **{cliente_str}**")
                st.write(f"🏷️ {cantidad}x {prod_str} - Total: **${v.total:.2f}** | Saldo Pendiente: **${v.saldo:.2f}**")
            
            with col_pdf:
                cliente_str_safe = cliente_str.replace(" ", "_").replace("/", "-")
                filename = f"Factura_FAC-00{v.id}_{cliente_str_safe}.pdf"
                filepath = os.path.join(os.path.dirname(__file__), "facturas", filename)

                if os.path.exists(filepath):
                    with open(filepath, "rb") as file:
                        st.download_button(
                            label="⬇️ Descargar Factura",
                            data=file,
                            file_name=filename,
                            mime="application/pdf",
                            key=f"dl_{v.id}"
                        )
                else:
                    if st.button("📄 Generar PDF", key=f"pdf_{v.id}"):
                        detalles_mock = [{"producto": prod_str, "cantidad": v.cantidad, "precio_unitario": v.total / v.cantidad if v.cantidad>0 else 0, "subtotal": v.total}]
                        try:
                            ruta_pdf = generar_factura_pdf(
                                id_venta=v.id,
                                factura_num=f"FAC-00{v.id}",
                                fecha=v.fecha,
                                cliente_nombre=cliente_str,
                                detalles=detalles_mock,
                                total=v.total
                            )
                            st.rerun()
                        except Exception as e:
                            st.error(f"Error generando PDF: {e}")
            st.divider()
    else:
        st.info("No hay ventas registradas.")

# --- INVENTARIO ---
elif seleccion == "Inventario":
    st.title("📦 Inventario y Productos")
    
    with st.expander("➕ Añadir Producto", expanded=False):
        with st.form("nuevo_producto"):
            nombre = st.text_input("Nombre de Producto")
            desc = st.text_input("Descripción")
            precio = st.number_input("Precio Base", min_value=0.0)
            stock_ini = st.number_input("Stock Inicial", min_value=0)
            
            if st.form_submit_button("Guardar"):
                nuevo_prod = Producto(nombre=nombre, descripcion=desc, precio_base=precio)
                session.add(nuevo_prod)
                session.flush() # Para obtener ID
                nuevo_stock = Stock(producto_id=nuevo_prod.id, cantidad_actual=int(stock_ini))
                session.add(nuevo_stock)
                session.commit()
                st.success("Producto añadido!")
                st.rerun()

    productos_db = session.query(Producto).all()
    if productos_db:
        data = []
        for p in productos_db:
            stk = p.stock.cantidad_actual if p.stock else 0
            data.append({"ID": p.id, "Nombre": p.nombre, "Precio": p.precio_base, "Stock": stk})
        st.dataframe(pd.DataFrame(data), use_container_width=True)

# --- OTRAS VISTAS BÁSICAS (Compras, Abonos, Gastos) ---
elif seleccion in ["Compras", "Abonos", "Gastos"]:
    st.title(f"Vista de {seleccion}")
    st.info(f"El módulo backend de {seleccion} está conectado. Puedes agregar formularios CRUD siguiendo el patrón de Ventas e Inventario.")
