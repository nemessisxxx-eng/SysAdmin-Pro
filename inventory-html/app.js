class SysAdminApp {
    constructor() {
        this.currentView = 'login';
        this.currentUserRole = null; // 'admin' or 'comprador'
        this.ventaItems = []; // Almacena los productos temporales de la venta en curso (Admin)
        this.cart = []; // Almacena los productos del comprador
        this.initDatabase();
        this.initUI();
    }

    // --- 1. BASE DE DATOS LOCAL (SIMULACIÓN DE BACKEND) ---
    initDatabase() {
        if (!localStorage.getItem('Inventario')) {
            console.log("Inicializando base de datos con registros de prueba...");

            // Datos de Inventario ampliados
            const inventario = [
                { Producto: 'PROD-001', Nombre: 'iPhone 15 Pro 256GB', Lote: 'L-24-A', Stock_Actual: 8, Categoria: 'Smartphones', Precio_Costo: 900 },
                { Producto: 'PROD-002', Nombre: 'Samsung Galaxy S24 Ultra', Lote: 'L-24-A', Stock_Actual: 12, Categoria: 'Smartphones', Precio_Costo: 850 },
                { Producto: 'PROD-003', Nombre: 'MacBook Air M2', Lote: 'L-24-B', Stock_Actual: 5, Categoria: 'Laptops', Precio_Costo: 1000 },
                { Producto: 'PROD-004', Nombre: 'Monitor LG UltraGear 27"', Lote: 'L-24-B', Stock_Actual: 15, Categoria: 'Periféricos', Precio_Costo: 250 },
                { Producto: 'PROD-005', Nombre: 'Teclado Mecánico Logitech G', Lote: 'L-24-C', Stock_Actual: 20, Categoria: 'Periféricos', Precio_Costo: 80 },
                { Producto: 'PROD-006', Nombre: 'Mouse Razer DeathAdder V3', Lote: 'L-24-C', Stock_Actual: 25, Categoria: 'Periféricos', Precio_Costo: 50 },
                { Producto: 'PROD-007', Nombre: 'Auriculares Sony WH-1000XM5', Lote: 'L-24-D', Stock_Actual: 10, Categoria: 'Audio', Precio_Costo: 280 },
                { Producto: 'PROD-008', Nombre: 'Silla Gamer Secretlab Titan', Lote: 'L-24-D', Stock_Actual: 4, Categoria: 'Mobiliario', Precio_Costo: 350 },
                { Producto: 'PROD-009', Nombre: 'Escritorio Elevable FlexiSpot', Lote: 'L-24-E', Stock_Actual: 3, Categoria: 'Mobiliario', Precio_Costo: 400 },
                { Producto: 'PROD-010', Nombre: 'iPad Air 5ta Gen', Lote: 'L-24-E', Stock_Actual: 7, Categoria: 'Tablets', Precio_Costo: 500 }
            ];

            // Compras históricas (justifican el stock anterior visualmente)
            const compras = [
                { ID_Compra: 'COMP-1001', Fecha: '2024-01-10', Lote: 'L-24-A', Proveedor: 'Apple Distributor', Total_Compra: 17500, Estatus: 'Recibido' },
                { ID_Compra: 'COMP-1002', Fecha: '2024-01-15', Lote: 'L-24-B', Proveedor: 'TechWholesale', Total_Compra: 8750, Estatus: 'Recibido' },
                { ID_Compra: 'COMP-1003', Fecha: '2024-02-05', Lote: 'L-24-C', Proveedor: 'Gaming Gears Inc', Total_Compra: 2850, Estatus: 'Recibido' },
                { ID_Compra: 'COMP-1004', Fecha: '2024-02-12', Lote: 'L-24-D', Proveedor: 'AudioMundo', Total_Compra: 4200, Estatus: 'Recibido' },
                { ID_Compra: 'COMP-1005', Fecha: '2024-02-20', Lote: 'L-24-E', Proveedor: 'Office Supplies', Total_Compra: 4700, Estatus: 'En Tránsito' }
            ];

            // Ventas generadas
            const ventas = [
                { ID_Venta: 'VEN-2001', Factura: 'F-001', Fecha: '2024-01-20', Cliente: 'Empresa Alpha', Total_Venta: 2500, Utilidad: 600, Estatus: 'Completada', Detalles: [{ Producto: 'PROD-003', Cantidad: 1, Precio: 1300 }, { Producto: 'PROD-001', Cantidad: 1, Precio: 1200 }] },
                { ID_Venta: 'VEN-2002', Factura: 'F-002', Fecha: '2024-01-25', Cliente: 'Juan Pérez', Total_Venta: 1200, Utilidad: 350, Estatus: 'Completada', Detalles: [{ Producto: 'PROD-002', Cantidad: 1, Precio: 1200 }] },
                { ID_Venta: 'VEN-2003', Factura: 'F-003', Fecha: '2024-02-02', Cliente: 'Estudio de Diseño Creative', Total_Venta: 1050, Utilidad: 300, Estatus: 'Pendiente', Detalles: [{ Producto: 'PROD-004', Cantidad: 2, Precio: 350 }, { Producto: 'PROD-008', Cantidad: 1, Precio: 350 }] },
                { ID_Venta: 'VEN-2004', Factura: 'F-004', Fecha: '2024-02-10', Cliente: 'María Gómez', Total_Venta: 400, Utilidad: 120, Estatus: 'Pendiente', Detalles: [{ Producto: 'PROD-007', Cantidad: 1, Precio: 400 }] },
                { ID_Venta: 'VEN-2005', Factura: 'F-005', Fecha: '2024-02-15', Cliente: 'Carlos López', Total_Venta: 200, Utilidad: 70, Estatus: 'Completada', Detalles: [{ Producto: 'PROD-005', Cantidad: 1, Precio: 120 }, { Producto: 'PROD-006', Cantidad: 1, Precio: 80 }] },
                { ID_Venta: 'VEN-2006', Factura: 'F-006', Fecha: '2024-02-25', Cliente: 'Empresa Beta', Total_Venta: 2100, Utilidad: 600, Estatus: 'Pendiente', Detalles: [{ Producto: 'PROD-010', Cantidad: 3, Precio: 700 }] }
            ];

            // Abonos históricos
            const abonos = [
                { ID_Abono: 'ABN-3001', ID_Venta: 'VEN-2001', Monto: 2500, Fecha: '2024-01-20', Referencia: 'Transferencia Bancaria' },
                { ID_Abono: 'ABN-3002', ID_Venta: 'VEN-2002', Monto: 1200, Fecha: '2024-01-25', Referencia: 'Tarjeta de Crédito' },
                { ID_Abono: 'ABN-3003', ID_Venta: 'VEN-2003', Monto: 500, Fecha: '2024-02-02', Referencia: 'Efectivo (Adelanto)' },
                { ID_Abono: 'ABN-3004', ID_Venta: 'VEN-2005', Monto: 200, Fecha: '2024-02-15', Referencia: 'Pago Móvil' },
                { ID_Abono: 'ABN-3005', ID_Venta: 'VEN-2004', Monto: 200, Fecha: '2024-02-20', Referencia: 'Transferencia Parcial' },
                { ID_Abono: 'ABN-3006', ID_Venta: 'VEN-2006', Monto: 1000, Fecha: '2024-02-26', Referencia: 'Cheque Empresarial' }
            ];

            // Gastos Operativos
            const gastos = [
                { ID_Gasto: 'GST-4001', Descripcion: 'Alquiler Local Comercial (Enero)', Monto: 1200, Fecha: '2024-01-05' },
                { ID_Gasto: 'GST-4002', Descripcion: 'Servicio de Internet y Telefonía', Monto: 150, Fecha: '2024-01-10' },
                { ID_Gasto: 'GST-4003', Descripcion: 'Publicidad en Redes Sociales', Monto: 300, Fecha: '2024-01-15' },
                { ID_Gasto: 'GST-4004', Descripcion: 'Alquiler Local Comercial (Febrero)', Monto: 1200, Fecha: '2024-02-05' },
                { ID_Gasto: 'GST-4005', Descripcion: 'Mantenimiento de Equipos', Monto: 250, Fecha: '2024-02-18' }
            ];

            // Clientes (CRM)
            const clientes = [
                { ID_Cliente: 'CLI-5001', Nombre: 'Empresa Alpha', Email: 'contacto@alpha.com', Telefono: '555-0101', Puntos: 250 },
                { ID_Cliente: 'CLI-5002', Nombre: 'Juan Pérez', Email: 'juan@example.com', Telefono: '555-0202', Puntos: 120 },
                { ID_Cliente: 'CLI-5003', Nombre: 'Estudio de Diseño Creative', Email: 'hola@creative.com', Telefono: '555-0303', Puntos: 105 }
            ];

            localStorage.setItem('Inventario', JSON.stringify(inventario));
            localStorage.setItem('Compras', JSON.stringify(compras));
            localStorage.setItem('Ventas', JSON.stringify(ventas));
            localStorage.setItem('Abonos', JSON.stringify(abonos));
            localStorage.setItem('Gastos', JSON.stringify(gastos));
            localStorage.setItem('Clientes', JSON.stringify(clientes));
        }
    }

    getTable(tableName) {
        return JSON.parse(localStorage.getItem(tableName) || '[]');
    }

    setTable(tableName, data) {
        localStorage.setItem(tableName, JSON.stringify(data));
    }

    generateID(prefix) {
        return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
    }

    // --- 2. INTERFAZ DE USUARIO (NAVEGACIÓN Y AUTENTICACIÓN) ---
    initUI() {
        this.initTheme();

        // Transición suave: esperar un momento antes de comprobar la sesión
        setTimeout(() => {
            this.checkSession();

            // Ocultar el loader con la animación CSS
            const loader = document.getElementById('loader');
            if (loader) {
                loader.classList.add('fade-out');
                setTimeout(() => {
                    loader.classList.add('hidden');
                }, 500); // 500ms es la duración de la misma transición en CSS
            }
        }, 1200); // 1.2s de pantalla de carga inicial
    }

    initTheme() {
        const savedTheme = localStorage.getItem('appTheme') || 'dark';
        if (savedTheme === 'light') {
            document.body.classList.add('light-mode');
            this.updateThemeIcon('light');
        } else {
            document.body.classList.remove('light-mode');
            this.updateThemeIcon('dark');
        }
    }

    toggleTheme() {
        const isLight = document.body.classList.contains('light-mode');
        if (isLight) {
            document.body.classList.remove('light-mode');
            localStorage.setItem('appTheme', 'dark');
            this.updateThemeIcon('dark');
        } else {
            document.body.classList.add('light-mode');
            localStorage.setItem('appTheme', 'light');
            this.updateThemeIcon('light');
        }
    }

    updateThemeIcon(theme) {
        const ids = ['theme-toggle-login', 'theme-toggle-sidebar', 'theme-toggle-storefront', 'theme-toggle-dashboard'];

        ids.forEach(id => {
            const btn = document.getElementById(id);
            if (!btn) return;

            if (theme === 'light') {
                btn.innerHTML = '<i class="bi bi-moon-stars-fill" style="color: var(--primary-color);"></i>';
                // If it's the sidebar one, we might want to update the text too if it exists
                const textSpan = btn.querySelector('span');
                if (textSpan) textSpan.innerText = 'Modo Noche';
            } else {
                btn.innerHTML = '<i class="bi bi-brightness-high-fill" style="color: var(--warning-color);"></i>';
                const textSpan = btn.querySelector('span');
                if (textSpan) textSpan.innerText = 'Modo Día';
            }
        });
    }

    checkSession() {
        const sessionRole = localStorage.getItem('userRole');
        if (sessionRole) {
            this.currentUserRole = sessionRole;
            this.applyRoleUI(sessionRole);
        } else {
            this.showView('login');
        }
    }

    selectRole(role) {
        if (role === 'comprador') {
            const loginWrapper = document.querySelector('.login-wrapper');
            loginWrapper.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            loginWrapper.style.opacity = '0';
            loginWrapper.style.transform = 'translateY(-20px)';

            setTimeout(() => {
                this.currentUserRole = 'comprador';
                localStorage.setItem('userRole', 'comprador');
                this.applyRoleUI('comprador');
            }, 400);
        }
    }

    loginAdmin(e) {
        e.preventDefault();
        const pwd = document.getElementById('admin-password').value;
        if (pwd === 'admin') {
            const loginWrapper = document.querySelector('.login-wrapper');
            loginWrapper.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            loginWrapper.style.opacity = '0';
            loginWrapper.style.transform = 'translateY(-20px)';

            setTimeout(() => {
                this.currentUserRole = 'admin';
                localStorage.setItem('userRole', 'admin');
                this.applyRoleUI('admin');
            }, 400);
        } else {
            alert("Contraseña incorrecta");
        }
    }

    logout() {
        this.currentUserRole = null;
        localStorage.removeItem('userRole');
        this.cart = [];
        this.updateCartCount();

        // Reset Admin UI
        document.getElementById('admin-sidebar').style.display = 'none';
        document.getElementById('admin-login-form').classList.add('hidden');
        document.getElementById('admin-password').value = '';

        // Restaurar estado visual del login de cara a un nuevo inicio
        const loginWrapper = document.querySelector('.login-wrapper');
        if (loginWrapper) {
            loginWrapper.style.opacity = '1';
            loginWrapper.style.transform = 'translateY(0)';
        }

        this.showView('login');
    }

    applyRoleUI(role) {
        const sidebar = document.getElementById('admin-sidebar');

        if (role === 'admin') {
            sidebar.style.display = 'flex';
            this.showAdminView('dashboard');
        } else if (role === 'comprador') {
            sidebar.style.display = 'none';
            this.showView('storefront');
            this.renderStore();
        }
    }

    showView(viewId) {
        try {
            document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
            const targetView = document.getElementById(viewId);
            if (targetView) {
                targetView.classList.remove('hidden');
                targetView.style.animation = 'none';
                targetView.offsetHeight; // trigger reflow
                targetView.style.animation = 'fadeIn 0.4s ease-out';
            }
            this.currentView = viewId;
        } catch (e) {
            console.error("Error showing view", viewId, e);
        }
    }

    showAdminView(viewId) {
        if (this.currentUserRole !== 'admin') {
            alert("Acceso denegado. Se requiere perfil de Administrador.");
            return;
        }

        // Update menu active state
        document.querySelectorAll('.sidebar li').forEach(li => {
            li.classList.remove('active');
            if (li.getAttribute('onclick') && li.getAttribute('onclick').includes(viewId)) {
                li.classList.add('active');
            }
        });

        this.showView(viewId);
        this.refreshData();
    }

    refreshData() {
        if (this.currentView === 'dashboard') this.renderDashboard();
        if (this.currentView === 'inventario') this.renderInventario();
        if (this.currentView === 'ventas') { this.renderVentas(); this.fillSelect('venta-cliente', 'Clientes', 'Nombre', 'Nombre'); this.fillSelect('venta-producto', 'Inventario', 'Producto', 'Nombre'); }
        if (this.currentView === 'clientes') this.renderClientes();
        if (this.currentView === 'compras') { this.renderCompras(); this.fillSelect('compra-producto', 'Inventario', 'Producto', 'Nombre'); }
        if (this.currentView === 'abonos') { this.renderAbonos(); this.fillSelect('abono-venta', 'Ventas', 'ID_Venta', 'Cliente'); }
        if (this.currentView === 'gastos') this.renderGastos();
    }

    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.remove('hidden');
        if (modalId === 'modal-venta') {
            this.ventaItems = [];
            this.renderVentaItems();
        }
        if (modalId === 'modal-cart') {
            this.renderCartItems();
        }
    }
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.add('hidden');
        const form = document.querySelector(`#${modalId} form`);
        if (form) form.reset();
    }

    fillSelect(selectId, tableName, valueCol, labelCol) {
        const select = document.getElementById(selectId);
        if (!select) return;
        const data = this.getTable(tableName);
        select.innerHTML = `<option value="">Seleccione...</option>`;
        data.forEach(item => {
            let label = labelCol ? `${item[valueCol]} - ${item[labelCol]}` : item[valueCol];
            select.innerHTML += `<option value="${item[valueCol]}">${label}</option>`;
        });
    }

    // --- 3. DIBUJADO DE DATOS (RENDERERS) ---

    // -- STOREFRONT (Comprador) --
    renderStore() {
        let data = this.getTable('Inventario');

        const searchInput = document.getElementById('search-store');
        if (searchInput && searchInput.value) {
            const term = searchInput.value.toLowerCase();
            data = data.filter(p => p.Producto.toLowerCase().includes(term) || p.Nombre.toLowerCase().includes(term) || p.Categoria.toLowerCase().includes(term));
        }

        const grid = document.getElementById('store-grid');
        if (!grid) return;

        grid.innerHTML = '';

        if (data.length === 0) {
            grid.innerHTML = '<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center; padding: 2rem;">No se encontraron productos.</p>';
            return;
        }

        data.forEach(p => {
            // Calculate a public sale price (e.g., Cost + 30% markup)
            // You can adjust this to a real field later.
            const precioVenta = p.Precio_Costo * 1.30;

            const isOutOfStock = p.Stock_Actual <= 0;

            let btnHtml = '';
            if (isOutOfStock) {
                btnHtml = `<p class="out-of-stock">Agotado Temporalmente</p>
                           <button class="btn secondary" disabled>Sin Stock</button>`;
            } else {
                btnHtml = `<p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;">Disponibles: ${p.Stock_Actual}</p>
                           <button class="btn primary" onclick="app.addToCart('${p.Producto}')"><i class="bi bi-cart-plus"></i> Añadir al Carrito</button>`;
            }

            grid.innerHTML += `
                <div class="product-card">
                    <span class="cat-badge">${p.Categoria}</span>
                    <h3>${p.Nombre}</h3>
                    <div class="price">$${precioVenta.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    ${btnHtml}
                </div>
            `;
        });
    }

    // -- ADMIN RENDERERS --

    renderDashboard() {
        const abonos = this.getTable('Abonos');
        const gastos = this.getTable('Gastos');
        const inventario = this.getTable('Inventario');

        const totalGanancia = abonos.reduce((sum, a) => sum + parseFloat(a.Monto), 0);
        const totalGastos = gastos.reduce((sum, g) => sum + parseFloat(g.Monto), 0);
        const totalInventario = inventario.reduce((sum, i) => sum + (parseFloat(i.Precio_Costo) * parseInt(i.Stock_Actual)), 0);

        // Ganancia Esperada (Saldos pendientes)
        const ventas = this.getTable('Ventas');
        let totalPendiente = 0;
        ventas.forEach(v => {
            const abonosVenta = abonos.filter(a => a.ID_Venta === v.ID_Venta);
            const sumAbonos = abonosVenta.reduce((sum, a) => sum + parseFloat(a.Monto), 0);
            const saldo = v.Total_Venta - sumAbonos;
            if (saldo > 0) totalPendiente += saldo;
        });

        const kpiGanancia = document.getElementById('kpi-ganancia');
        const kpiGananciaEsp = document.getElementById('kpi-ganancia-esp');
        const kpiGastos = document.getElementById('kpi-gastos');
        const kpiInventario = document.getElementById('kpi-inventario');
        const kpiOrigenTop = document.getElementById('kpi-origen-top');

        if (kpiGanancia) kpiGanancia.innerText = `$${totalGanancia.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
        if (kpiGananciaEsp) kpiGananciaEsp.innerText = `$${totalPendiente.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
        if (kpiGastos) kpiGastos.innerText = `$${totalGastos.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
        if (kpiInventario) kpiInventario.innerText = `$${totalInventario.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

        if (kpiOrigenTop) {
            let origenes = {};
            ventas.forEach(v => {
                let or = v.Origen || 'Local';
                origenes[or] = (origenes[or] || 0) + 1;
            });
            let topOrigen = Object.keys(origenes).sort((a, b) => origenes[b] - origenes[a])[0];
            kpiOrigenTop.innerText = topOrigen || '-';
        }

        // Render CSS Chart
        const maxVal = Math.max(totalGanancia, totalGastos, 1);
        const incomePct = maxVal > 0 ? (totalGanancia / maxVal) * 100 : 0;
        const expensePct = maxVal > 0 ? (totalGastos / maxVal) * 100 : 0;

        const chartContainer = document.getElementById('dashboard-chart');
        if (chartContainer) {
            chartContainer.innerHTML = `
                <div class="chart-bar-container">
                    <div class="chart-bar income" style="height: ${incomePct}%;">
                        <span class="chart-val">$${totalGanancia.toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
                    </div>
                </div>
                <div class="chart-bar-container">
                    <div class="chart-bar expense" style="height: ${expensePct}%;">
                        <span class="chart-val">$${totalGastos.toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
                    </div>
                </div>
            `;
        }
    }

    renderInventario() {
        let data = this.getTable('Inventario');

        // Buscador
        const searchInput = document.getElementById('search-inventario');
        if (searchInput && searchInput.value) {
            const term = searchInput.value.toLowerCase();
            data = data.filter(p => p.Producto.toLowerCase().includes(term) || p.Nombre.toLowerCase().includes(term) || p.Categoria.toLowerCase().includes(term));
        }

        // --- Cálculo de Mini-KPIs ---
        const totalProductos = data.length;
        const lowStock = data.filter(p => p.Stock_Actual < 5).length;
        const valorStock = data.reduce((sum, p) => sum + (p.Stock_Actual * p.Precio_Costo), 0);

        const elKpiInvTotal = document.getElementById('kpi-inv-total');
        const elKpiInvLow = document.getElementById('kpi-inv-low');
        const elKpiInvValor = document.getElementById('kpi-inv-valor');

        if (elKpiInvTotal) elKpiInvTotal.innerText = totalProductos;
        if (elKpiInvLow) elKpiInvLow.innerText = lowStock;
        if (elKpiInvValor) elKpiInvValor.innerText = `$${valorStock.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

        const tbody = document.getElementById('table-inventario');
        if (tbody) {
            tbody.innerHTML = '';
            data.forEach(p => {
                const dangerClass = p.Stock_Actual < 5 ? 'danger' : 'success';
                tbody.innerHTML += `
                    <tr>
                        <td><strong>${p.Producto}</strong><br><small>${p.Nombre}</small></td>
                        <td>${p.Categoria}</td>
                        <td>${p.Lote}</td>
                        <td><span class="badge ${dangerClass}">${p.Stock_Actual}</span></td>
                        <td>$${p.Precio_Costo.toFixed(2)}</td>
                    </tr>
                `;
            });
        }
    }

    renderVentas() {
        const ventas = this.getTable('Ventas');
        const abonos = this.getTable('Abonos');

        // --- Cálculo de Mini-KPIs ---
        let totalAcumulado = 0;
        let totalPendiente = 0;
        ventas.forEach(v => {
            totalAcumulado += parseFloat(v.Total_Venta);
            const abonosVenta = abonos.filter(a => a.ID_Venta === v.ID_Venta);
            const sumAbonos = abonosVenta.reduce((sum, a) => sum + parseFloat(a.Monto), 0);
            const saldo = v.Total_Venta - sumAbonos;
            if (saldo > 0) totalPendiente += saldo;
        });

        const elKpiVenCount = document.getElementById('kpi-ven-count');
        const elKpiVenPendientes = document.getElementById('kpi-ven-pendientes');
        const elKpiVenTotal = document.getElementById('kpi-ven-total');

        if (elKpiVenCount) elKpiVenCount.innerText = ventas.length;
        if (elKpiVenPendientes) elKpiVenPendientes.innerText = `$${totalPendiente.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
        if (elKpiVenTotal) elKpiVenTotal.innerText = `$${totalAcumulado.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

        const tbody = document.getElementById('table-ventas');
        if (tbody) {
            tbody.innerHTML = '';

            ventas.sort((a, b) => new Date(b.Fecha) - new Date(a.Fecha)).forEach(v => {
                // CÁLCULO DE SALDOS
                const abonosVenta = abonos.filter(a => a.ID_Venta === v.ID_Venta);
                const sumAbonos = abonosVenta.reduce((sum, a) => sum + parseFloat(a.Monto), 0);
                const saldo = v.Total_Venta - sumAbonos;

                const badgeClass = saldo <= 0 ? 'success' : 'warning';
                let estatusLabel = saldo <= 0 ? 'Pagada' : 'Pendiente';
                let origenVenta = v.Origen || 'Local';

                // Determinar el subtotal y desglose de items para tenerlos listos en el PDF (si se requiere)
                const itemsStr = encodeURIComponent(JSON.stringify(v.Detalles || []));

                tbody.innerHTML += `
                    <tr>
                        <td><strong>${v.ID_Venta}</strong></td>
                        <td>${v.Factura}</td>
                        <td>${v.Fecha}</td>
                        <td>${v.Cliente}</td>
                        <td><span class="badge" style="background:var(--bg-lighter); color:var(--text-primary); border: 1px solid var(--glass-border);">${origenVenta}</span></td>
                        <td>$${parseFloat(v.Total_Venta).toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                        <td class="text-success">+$${parseFloat(v.Utilidad).toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                        <td><strong>$${saldo.toLocaleString('en-US', { minimumFractionDigits: 2 })}</strong></td>
                        <td><span class="badge ${badgeClass}">${estatusLabel}</span></td>
                        <td>
                            <button class="btn text" style="color:var(--primary-color); padding: 0.25rem 0.5rem; font-size: 1rem;" 
                                    onclick="app.generateInvoicePDF('${v.ID_Venta}', '${v.Factura}', '${v.Fecha}', '${v.Cliente}', ${v.Total_Venta}, decodeURIComponent('${itemsStr}'))" 
                                    title="Descargar Factura PDF">
                                <i class="bi bi-file-earmark-pdf"></i>
                            </button>
                        </td>
                    </tr>
                `;
            });
        }
    }

    renderClientes() {
        let clientes = this.getTable('Clientes');

        const searchInput = document.getElementById('search-clientes');
        if (searchInput && searchInput.value) {
            const term = searchInput.value.toLowerCase();
            clientes = clientes.filter(c => c.Nombre.toLowerCase().includes(term) || c.Email.toLowerCase().includes(term) || c.Telefono.includes(term));
        }

        const totalClientes = clientes.length;
        const totalPuntos = clientes.reduce((sum, c) => sum + parseInt(c.Puntos || 0), 0);

        const kpiTotal = document.getElementById('kpi-crm-total');
        const kpiPuntos = document.getElementById('kpi-crm-puntos');

        if (kpiTotal) kpiTotal.innerText = totalClientes;
        if (kpiPuntos) kpiPuntos.innerText = totalPuntos;

        const tbody = document.getElementById('table-clientes');
        if (tbody) {
            tbody.innerHTML = '';
            clientes.forEach(c => {
                tbody.innerHTML += `
                    <tr>
                        <td><strong>${c.ID_Cliente}</strong></td>
                        <td>${c.Nombre}</td>
                        <td>${c.Email || '-'}</td>
                        <td>${c.Telefono || '-'}</td>
                        <td><span class="badge success" style="font-size: 0.9rem;"><i class="bi bi-star-fill" style="margin-right:4px;"></i>${c.Puntos || 0} pts</span></td>
                    </tr>
                `;
            });
        }
    }

    renderCompras() {
        const data = this.getTable('Compras');

        // --- Cálculo de Mini-KPIs ---
        const inversionTotal = data.reduce((sum, c) => sum + parseFloat(c.Total_Compra), 0);
        const elKpiCompCount = document.getElementById('kpi-comp-count');
        const elKpiCompTotal = document.getElementById('kpi-comp-total');

        if (elKpiCompCount) elKpiCompCount.innerText = data.length;
        if (elKpiCompTotal) elKpiCompTotal.innerText = `$${inversionTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

        const tbody = document.getElementById('table-compras');
        if (tbody) {
            tbody.innerHTML = '';
            data.sort((a, b) => new Date(b.Fecha) - new Date(a.Fecha)).forEach(c => {
                tbody.innerHTML += `
                    <tr>
                        <td><strong>${c.ID_Compra}</strong></td>
                        <td>${c.Fecha}</td>
                        <td>${c.Lote}</td>
                        <td>${c.Proveedor}</td>
                        <td>$${parseFloat(c.Total_Compra).toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                        <td><span class="badge success">${c.Estatus}</span></td>
                    </tr>
                `;
            });
        }
    }

    renderAbonos() {
        let data = this.getTable('Abonos');

        // Buscador / Filtro
        const searchInput = document.getElementById('search-abonos');
        if (searchInput && searchInput.value) {
            const term = searchInput.value.toLowerCase();
            data = data.filter(a => a.ID_Venta.toLowerCase().includes(term) || a.ID_Abono.toLowerCase().includes(term));
        }

        // --- Cálculo de Mini-KPIs ---
        const totalRecaudado = data.reduce((sum, a) => sum + parseFloat(a.Monto), 0);
        const elKpiAboTotal = document.getElementById('kpi-abo-total');
        if (elKpiAboTotal) elKpiAboTotal.innerText = `$${totalRecaudado.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

        const tbody = document.getElementById('table-abonos');
        if (tbody) {
            tbody.innerHTML = '';
            data.sort((a, b) => new Date(b.Fecha) - new Date(a.Fecha)).forEach(ab => {
                tbody.innerHTML += `
                    <tr>
                        <td><strong>${ab.ID_Abono}</strong></td>
                        <td>${ab.ID_Venta}</td>
                        <td class="text-success">+$${parseFloat(ab.Monto).toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                        <td>${ab.Fecha}</td>
                        <td>${ab.Referencia}</td>
                    </tr>
                `;
            });
        }
    }

    renderGastos() {
        const data = this.getTable('Gastos');

        // --- Cálculo de Mini-KPIs ---
        const totalGastos = data.reduce((sum, g) => sum + parseFloat(g.Monto), 0);
        const elKpiGasTotal = document.getElementById('kpi-gas-total');
        if (elKpiGasTotal) elKpiGasTotal.innerText = `$${totalGastos.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

        const tbody = document.getElementById('table-gastos');
        if (tbody) {
            tbody.innerHTML = '';
            data.sort((a, b) => new Date(b.Fecha) - new Date(a.Fecha)).forEach(g => {
                tbody.innerHTML += `
                    <tr>
                        <td><strong>${g.ID_Gasto}</strong></td>
                        <td>${g.Descripcion}</td>
                        <td class="text-danger">-$${parseFloat(g.Monto).toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                        <td>${g.Fecha}</td>
                    </tr>
                `;
            });
        }
    }

    // --- 4. LÓGICA DE NEGOCIO Y FORMULARIOS ---

    // -- Flujo de Ventas (Inteligente con Sub-formulario) --
    addVentaItem() {
        const selProd = document.getElementById('venta-producto');
        const cant = parseInt(document.getElementById('venta-cantidad').value);
        const precio = parseFloat(document.getElementById('venta-precio').value);

        if (!selProd.value || !cant || !precio) {
            alert("Complete el producto, cantidad y precio de venta");
            return;
        }

        const inventario = this.getTable('Inventario');
        const prodData = inventario.find(p => p.Producto === selProd.value);

        if (!prodData) {
            alert("Producto no encontrado.");
            return;
        }

        if (prodData.Stock_Actual < cant) {
            alert(`Stock insuficiente. Stock actual: ${prodData.Stock_Actual}`);
            return;
        }

        const subtotal = cant * precio;
        // CÁLCULO DE UTILIDAD INDIVIDUAL: (Precio Venta - Precio Costo) * Cantidad
        const utilidadItem = (precio - prodData.Precio_Costo) * cant;

        this.ventaItems.push({
            Producto: selProd.value,
            Nombre: prodData.Nombre,
            Cantidad: cant,
            Precio_Costo_Ref: prodData.Precio_Costo,
            Precio: precio,
            Subtotal: subtotal,
            Utilidad: utilidadItem
        });

        // Limpiar inputs del sub-formulario
        document.getElementById('venta-cantidad').value = '';
        document.getElementById('venta-precio').value = '';

        this.renderVentaItems();
    }

    removeVentaItem(index) {
        this.ventaItems.splice(index, 1);
        this.renderVentaItems();
    }

    renderVentaItems() {
        const tbody = document.getElementById('venta-items-body');
        if (!tbody) return;
        tbody.innerHTML = '';
        let total = 0;
        let utilidadTotal = 0;

        this.ventaItems.forEach((item, index) => {
            total += item.Subtotal;
            utilidadTotal += item.Utilidad;
            tbody.innerHTML += `
                <tr>
                    <td>${item.Producto} <small>(${item.Nombre})</small></td>
                    <td>${item.Cantidad}</td>
                    <td>$${item.Precio_Costo_Ref.toFixed(2)}</td>
                    <td>$${item.Precio.toFixed(2)}</td>
                    <td>$${item.Subtotal.toFixed(2)}</td>
                    <td class="text-success">+$${item.Utilidad.toFixed(2)}</td>
                    <td><button type="button" class="btn text danger" onclick="app.removeVentaItem(${index})"><i class="bi bi-trash"></i></button></td>
                </tr>
            `;
        });

        const vTotal = document.getElementById('venta-total-display');
        const vUtilidad = document.getElementById('venta-utilidad-display');
        if (vTotal) vTotal.innerText = `$${total.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
        if (vUtilidad) vUtilidad.innerText = `$${utilidadTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
    }

    submitVenta(e) {
        e.preventDefault();
        if (this.ventaItems.length === 0) {
            alert("Debe agregar al menos un producto a la venta.");
            return;
        }

        const ventas = this.getTable('Ventas');
        const inventario = this.getTable('Inventario');

        const ID_Venta = this.generateID('VEN');
        let totalVenta = 0;
        let totalUtilidad = 0;

        // 1. SINCRONIZACIÓN DE STOCK: Disminuir stock por cada item vendido
        this.ventaItems.forEach(item => {
            totalVenta += item.Subtotal;
            totalUtilidad += item.Utilidad;

            const prodIndex = inventario.findIndex(p => p.Producto === item.Producto);
            if (prodIndex !== -1) {
                inventario[prodIndex].Stock_Actual -= item.Cantidad;
            }
        });

        const nuevaVenta = {
            ID_Venta: ID_Venta,
            Factura: document.getElementById('venta-factura').value,
            Fecha: document.getElementById('venta-fecha').value,
            Cliente: document.getElementById('venta-cliente').value,
            Origen: document.getElementById('venta-origen').value,
            Total_Venta: totalVenta,
            Utilidad: totalUtilidad, // COLUMNA VIRTUAL ALMACENADA
            Estatus: document.getElementById('venta-estatus').value,
            Detalles: this.ventaItems
        };

        ventas.push(nuevaVenta);
        this.setTable('Ventas', ventas);
        this.setTable('Inventario', inventario); // Guardar stock sincronizado

        // 2. CRM Y FIDELIZACIÓN: Otorgar puntos si el cliente existe y no es mostrador
        const clienteNombre = document.getElementById('venta-cliente').value;
        if (clienteNombre && clienteNombre !== "Mostrador") {
            const clientes = this.getTable('Clientes');
            const clienteIndex = clientes.findIndex(c => c.Nombre === clienteNombre);
            if (clienteIndex !== -1) {
                // 1 Punto por cada $10
                const puntosGanados = Math.floor(totalVenta / 10);
                clientes[clienteIndex].Puntos = (clientes[clienteIndex].Puntos || 0) + puntosGanados;
                this.setTable('Clientes', clientes);
            }
        }

        this.closeModal('modal-venta');
        this.refreshData();
    }

    // -- Flujo de Clientes (CRM) --
    submitCliente(e) {
        e.preventDefault();
        const clientes = this.getTable('Clientes');

        const nuevoCliente = {
            ID_Cliente: this.generateID('CLI'),
            Nombre: document.getElementById('cliente-nombre').value,
            Email: document.getElementById('cliente-email').value,
            Telefono: document.getElementById('cliente-telefono').value,
            Puntos: 0
        };

        clientes.push(nuevoCliente);
        this.setTable('Clientes', clientes);
        this.closeModal('modal-cliente');
        this.refreshData();
    }

    // -- Generador de Facturas (PDF) --
    generateInvoicePDF(idVenta, factura, fecha, cliente, total, itemsJsonStr) {
        try {
            const items = JSON.parse(itemsJsonStr || "[]");
            let itemsHTML = '';

            items.forEach(item => {
                let subtotal = item.Cantidad * item.PrecioUnitario;
                itemsHTML += `
                    <tr style="border-bottom: 1px solid #e2e8f0;">
                        <td style="padding: 10px;">${item.Producto}</td>
                        <td style="padding: 10px; text-align: center;">${item.Cantidad}</td>
                        <td style="padding: 10px; text-align: right;">$${item.PrecioUnitario.toFixed(2)}</td>
                        <td style="padding: 10px; text-align: right;">$${subtotal.toFixed(2)}</td>
                    </tr>
                `;
            });

            const template = `
            <div id="invoice-template" style="padding: 40px; font-family: 'Helvetica', 'Arial', sans-serif; color: #1e293b; background: white; max-width: 800px; margin: 0 auto;">
                <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #6366f1; padding-bottom: 20px; margin-bottom: 30px;">
                    <div>
                        <h1 style="color: #6366f1; margin: 0; font-size: 28px;">SysAdmin Pro</h1>
                        <p style="margin: 5px 0; color: #64748b;">Tu Empresa S.A.</p>
                        <p style="margin: 0; color: #64748b;">contacto@tuempresa.com</p>
                    </div>
                    <div style="text-align: right;">
                        <h2 style="margin: 0; color: #334155; font-size: 24px;">FACTURA</h2>
                        <b style="color: #0f172a;">#${factura}</b>
                        <p style="margin: 5px 0; color: #64748b;">Fecha: ${fecha}</p>
                        <p style="margin: 0; color: #64748b;">ID Interno: ${idVenta}</p>
                    </div>
                </div>

                <div style="margin-bottom: 40px;">
                    <h3 style="color: #475569; margin-bottom: 10px; font-size: 16px; text-transform: uppercase;">Facturado a:</h3>
                    <p style="margin: 0; font-weight: bold; font-size: 18px;">${cliente}</p>
                </div>

                <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                    <thead>
                        <tr style="background-color: #f1f5f9;">
                            <th style="padding: 12px 10px; text-align: left; color: #475569;">Descripción</th>
                            <th style="padding: 12px 10px; text-align: center; color: #475569;">Cant.</th>
                            <th style="padding: 12px 10px; text-align: right; color: #475569;">Precio Unit.</th>
                            <th style="padding: 12px 10px; text-align: right; color: #475569;">Importe</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${itemsHTML || `<tr><td colspan="4" style="padding: 10px; text-align:center;">Detalle no disponible</td></tr>`}
                    </tbody>
                </table>

                <div style="display: flex; justify-content: flex-end;">
                    <div style="width: 300px;">
                        <div style="display: flex; justify-content: space-between; padding: 10px 0; font-size: 18px; font-weight: bold; border-top: 2px solid #e2e8f0;">
                            <span>TOTAL:</span>
                            <span style="color: #10b981;">$${parseFloat(total).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </div>
                    </div>
                </div>
                
                <div style="margin-top: 50px; text-align: center; color: #94a3b8; font-size: 12px;">
                    <p>Gracias por su preferencia.</p>
                    <p>Documento generado automáticamente por SysAdmin Pro.</p>
                </div>
            </div>
            `;

            // Crear un contenedor temporal en el DOM para renderizar el PDF
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = template;
            document.body.appendChild(tempDiv);

            // Ocultar al usuario usando z-index y opacidad (no display:none porque html2pdf lo ignora si no está en DOM visible)
            tempDiv.style.position = 'absolute';
            tempDiv.style.left = '-9999px';
            tempDiv.style.top = '0';

            const opt = {
                margin: 10,
                filename: `Factura_${factura}_${cliente.replace(/ /g, '_')}.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            // Notificar que se está generando
            const btnLoader = document.getElementById('loader');
            if (btnLoader) {
                btnLoader.querySelector('p').innerText = "Generando PDF...";
                btnLoader.classList.remove('fade-out', 'hidden');
                btnLoader.style.opacity = '1';
                btnLoader.style.visibility = 'visible';
            }

            // En algunas importaciones de CDN usando html2pdf.bundle.js, la inicializacion fallara si no agarramos la promesa bien
            // También jsPdf es nativamente importado en el bundle de html2pdf
            window.html2pdf().set(opt).from(tempDiv).save().then(() => {
                // Eliminar nodo temporal y restaurar loader
                document.body.removeChild(tempDiv);
                if (btnLoader) {
                    btnLoader.classList.add('fade-out');
                    setTimeout(() => {
                        btnLoader.classList.add('hidden');
                        btnLoader.querySelector('p').innerText = "Cargando Sistema...";
                    }, 500);
                }
            }).catch(err => {
                console.error("PDF generation failed:", err);
                alert("Ocurrió un error al intentar generar la factura en PDF. Revisa la consola para más detalles.");
                document.body.removeChild(tempDiv);
            });

        } catch (e) {
            console.error("Error generando PDF", e);
            alert("Ocurrió un error al intentar generar la factura en PDF.");
        }
    }

    // -- Flujo de Compras --
    submitCompra(e) {
        e.preventDefault();
        const compras = this.getTable('Compras');
        const inventario = this.getTable('Inventario');

        const productoID = document.getElementById('compra-producto').value;
        const cantidad = parseInt(document.getElementById('compra-cantidad').value);

        const nuevaCompra = {
            ID_Compra: this.generateID('COMP'),
            Fecha: document.getElementById('compra-fecha').value,
            Lote: document.getElementById('compra-lote').value,
            Proveedor: document.getElementById('compra-proveedor').value,
            Total_Compra: document.getElementById('compra-total').value,
            Estatus: document.getElementById('compra-estatus').value
        };

        // SINCRONIZACIÓN DE STOCK: Aumentar stock del producto comprado
        const prodIndex = inventario.findIndex(p => p.Producto === productoID);
        if (prodIndex !== -1) {
            inventario[prodIndex].Stock_Actual += cantidad;
            inventario[prodIndex].Lote = nuevaCompra.Lote;
        }

        compras.push(nuevaCompra);
        this.setTable('Compras', compras);
        this.setTable('Inventario', inventario);

        this.closeModal('modal-compra');
        this.refreshData();
    }

    // -- Flujo de Abonos --
    submitAbono(e) {
        e.preventDefault();
        const abonos = this.getTable('Abonos');
        const nuevoAbono = {
            ID_Abono: this.generateID('ABN'),
            ID_Venta: document.getElementById('abono-venta').value,
            Monto: document.getElementById('abono-monto').value,
            Fecha: document.getElementById('abono-fecha').value,
            Referencia: document.getElementById('abono-referencia').value
        };
        abonos.push(nuevoAbono);
        this.setTable('Abonos', abonos);
        this.closeModal('modal-abono');
        this.refreshData();
    }

    // -- Flujo de Gastos --
    submitGasto(e) {
        e.preventDefault();
        const gastos = this.getTable('Gastos');
        const nuevoGasto = {
            ID_Gasto: this.generateID('GST'),
            Descripcion: document.getElementById('gasto-descripcion').value,
            Monto: document.getElementById('gasto-monto').value,
            Fecha: document.getElementById('gasto-fecha').value
        };
        gastos.push(nuevoGasto);
        this.setTable('Gastos', gastos);
        this.closeModal('modal-gasto');
        this.refreshData();
    }

    // --- 5. LÓGICA DE COMPRADOR (CARRITO Y CHECKOUT) ---
    updateCartCount() {
        const countSpan = document.getElementById('cart-count');
        if (countSpan) {
            const totalItems = this.cart.reduce((sum, item) => sum + item.Cantidad, 0);
            countSpan.innerText = totalItems;
        }
    }

    addToCart(productoKey) {
        const inventario = this.getTable('Inventario');
        const prodData = inventario.find(p => p.Producto === productoKey);

        if (!prodData) return;

        // Check if already in cart
        const existingItem = this.cart.find(c => c.Producto === productoKey);
        const currentQtyInCart = existingItem ? existingItem.Cantidad : 0;

        if (currentQtyInCart + 1 > prodData.Stock_Actual) {
            alert(`No hay suficiente stock. Solo quedan ${prodData.Stock_Actual} unidades.`);
            return;
        }

        const precioVenta = prodData.Precio_Costo * 1.30;

        if (existingItem) {
            existingItem.Cantidad++;
            existingItem.Subtotal = existingItem.Cantidad * precioVenta;
            existingItem.UtilidadItem = (precioVenta - prodData.Precio_Costo) * existingItem.Cantidad;
        } else {
            this.cart.push({
                Producto: productoKey,
                Nombre: prodData.Nombre,
                Cantidad: 1,
                Precio_Costo_Ref: prodData.Precio_Costo,
                Precio: precioVenta,
                Subtotal: precioVenta,
                UtilidadItem: (precioVenta - prodData.Precio_Costo)
            });
        }

        this.updateCartCount();
        this.renderCartItems(); // In case modal is open
        alert(`${prodData.Nombre} añadido al carrito.`);
    }

    removeFromCart(index) {
        this.cart.splice(index, 1);
        this.updateCartCount();
        this.renderCartItems();
    }

    renderCartItems() {
        const container = document.getElementById('cart-items-container');
        const totalDisplay = document.getElementById('cart-total-display');

        if (!container || !totalDisplay) return;

        container.innerHTML = '';
        let total = 0;

        if (this.cart.length === 0) {
            container.innerHTML = '<p class="text-center text-muted">Tu carrito está vacío.</p>';
            totalDisplay.innerText = '$0.00';
            return;
        }

        this.cart.forEach((item, index) => {
            total += item.Subtotal;
            container.innerHTML += `
                <div class="cart-item-row">
                    <div class="info">
                        <h4>${item.Nombre}</h4>
                        <p>${item.Cantidad} x $${item.Precio.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} = $${item.Subtotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                    </div>
                    <button class="btn text danger" onclick="app.removeFromCart(${index})">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            `;
        });

        totalDisplay.innerText = `$${total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    submitCheckout(e) {
        e.preventDefault();
        if (this.cart.length === 0) {
            alert("El carrito está vacío.");
            return;
        }

        const nombreCliente = document.getElementById('checkout-nombre').value;
        const ventas = this.getTable('Ventas');
        const inventario = this.getTable('Inventario');
        const abonos = this.getTable('Abonos');

        const ID_Venta = this.generateID('VEN');
        const today = new Date().toISOString().split('T')[0];

        let totalVenta = 0;
        let totalUtilidad = 0;

        // Deduct stock for each cart item
        this.cart.forEach(item => {
            totalVenta += item.Subtotal;
            totalUtilidad += item.UtilidadItem;

            const prodIndex = inventario.findIndex(p => p.Producto === item.Producto);
            if (prodIndex !== -1) {
                // Ensure it doesn't go below 0 purely by timing errors (though prevented earlier)
                inventario[prodIndex].Stock_Actual = Math.max(0, inventario[prodIndex].Stock_Actual - item.Cantidad);
            }
        });

        // Generate Venta Record
        const nuevaVenta = {
            ID_Venta: ID_Venta,
            Factura: `WEB-${Math.floor(100 + Math.random() * 900)}`,
            Fecha: today,
            Cliente: nombreCliente + " (Web)",
            Total_Venta: totalVenta,
            Utilidad: totalUtilidad,
            Estatus: 'Completada', // Assuming paid instantly online
            Detalles: this.cart
        };

        // Generate auto-Abono mapping the full payment Since it's 'Completada'
        const nuevoAbono = {
            ID_Abono: this.generateID('ABN'),
            ID_Venta: ID_Venta,
            Monto: totalVenta,
            Fecha: today,
            Referencia: 'Pago Online Checkout'
        };

        ventas.push(nuevaVenta);
        abonos.push(nuevoAbono);

        this.setTable('Ventas', ventas);
        this.setTable('Abonos', abonos);
        this.setTable('Inventario', inventario); // Sincronizar el restado del stock

        alert(`¡Gracias por tu compra, ${nombreCliente}!\nTu pedido se ha procesado exitosamente (ID: ${ID_Venta}).`);

        // Clean up cart
        this.cart = [];
        this.updateCartCount();
        this.renderStore(); // Refresh specific UI so out-of-stock updates
        this.closeModal('modal-cart');
    }
}

// Ensure the UI is fully loaded before initializing
document.addEventListener('DOMContentLoaded', () => {
    window.app = new SysAdminApp();
});
