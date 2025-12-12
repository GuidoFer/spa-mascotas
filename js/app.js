/* ==========================================
   DATOS INICIALES Y CONFIGURACIÓN
   ========================================== */
const productos = [
  {
    id: 1,
    nombre: "Baño Completo",
    descripcion: "Baño completo con shampoo premium y secado",
    precio: 50,
    imagen: "imagenes/bano-completo.jpeg"
  },
  {
    id: 2,
    nombre: "Corte de Pelo",
    descripcion: "Corte profesional adaptado a la raza",
    precio: 35,
    imagen: "imagenes/corte-pelo.jpeg"
  },
  {
    id: 3,
    nombre: "Shampoo Premium",
    descripcion: "Shampoo hipoalergénico de alta calidad",
    precio: 25,
    imagen: "imagenes/shampoo.jpeg"
  },
  {
    id: 4,
    nombre: "Juguete Kong",
    descripcion: "Juguete resistente para mascotas",
    precio: 15,
    imagen: "imagenes/juguete.jpeg"
  },
  {
    id: 5,
    nombre: "Cama para Mascota",
    descripcion: "Cama cómoda y acolchada",
    precio: 80,
    imagen: "imagenes/cama.jpeg"
  },
  {
    id: 6,
    nombre: "Comida Premium 5kg",
    descripcion: "Alimento balanceado de alta gama",
    precio: 60,
    imagen: "imagenes/comida.jpeg"
  },
  {
    id: 7,
    nombre: "Collar Antipulgas",
    descripcion: "Protección contra pulgas y garrapatas",
    precio: 30,
    imagen: "imagenes/collar.jpeg"
  },
  {
    id: 8,
    nombre: "Spa Relajante",
    descripcion: "Tratamiento completo de spa y relajación",
    precio: 70,
    imagen: "imagenes/spa-relajante.jpeg"
  },
  {
    id: 9,
    nombre: "Masaje Terapéutico",
    descripcion: "Masaje especializado para mascotas",
    precio: 45,
    imagen: "imagenes/masaje.jpeg"
  },
  {
    id: 10,
    nombre: "Limpieza Dental",
    descripcion: "Limpieza dental profesional",
    precio: 40,
    imagen: "imagenes/limpieza-dental.jpeg"
  }
];

// Regex para validación de usuario y contraseña
const regexUsuario = /^[a-zA-Z0-9]{4,20}$/;
const regexPassword = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

/* ==========================================
   GESTOR DE LOCALSTORAGE
   ========================================== */
const DB = {
    get: (key) => JSON.parse(localStorage.getItem(key)) || [],
    set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
    init: () => {
        // Inicialización de todas las estructuras de datos
        if (!localStorage.getItem('dueños')) DB.set('dueños', []);
        if (!localStorage.getItem('mascotas')) DB.set('mascotas', []);
        if (!localStorage.getItem('citas')) DB.set('citas', []);
        if (!localStorage.getItem('carrito')) DB.set('carrito', []);
        if (!localStorage.getItem('sesion')) DB.set('sesion', { activa: false, usuarioActual: null });
        
        // Inicializar usuarios por defecto
        inicializarUsuariosPorDefecto();
    }
};

/* ==========================================
   FUNCIÓN: MOSTRAR/OCULTAR CONTRASEÑA
   ========================================== */
function togglePasswordVisibility(inputId, iconElement) {
    const input = document.getElementById(inputId);

    if (input.type === 'password') {
        input.type = 'text';
        iconElement.textContent = '🙈';
    } else {
        input.type = 'password';
        iconElement.textContent = '👁️';
    }
}


/* ==========================================
   FUNCIONES DE AUTENTICACIÓN Y VALIDACIÓN
   ========================================== */

function inicializarUsuariosPorDefecto() {
    const usuarios = DB.get('usuarios');
    if (usuarios.length === 0) {
        const usuariosIniciales = [
            { id: 1, usuario: "admin", password: "Admin123@", fechaCreacion: new Date().toISOString().split('T')[0] },
            { id: 2, usuario: "empleado", password: "Empleado2024!", fechaCreacion: new Date().toISOString().split('T')[0] }
        ];
        DB.set('usuarios', usuariosIniciales);
    }
}

function validarUsuario(usuario) {
    if (!usuario) return { valido: false, mensaje: "El campo usuario es obligatorio." };
    if (!regexUsuario.test(usuario)) {
        return { valido: false, mensaje: "El usuario debe tener entre 4 y 20 caracteres alfanuméricos." };
    }
    return { valido: true, mensaje: "" };
}

function validarPassword(password) {
    if (!password) return { valido: false, mensaje: "El campo contraseña es obligatorio." };
    if (!regexPassword.test(password)) {
        return { 
            valido: false, 
            mensaje: "La contraseña debe tener mínimo 8 caracteres, una mayúscula, un número y un carácter especial (@$!%*?&#)." 
        };
    }
    return { valido: true, mensaje: "" };
}

/* ==========================================
   VALIDACIONES PARA REGISTRO DE DUEÑOS
   ========================================== */

function validarTelefono(telefono) {
    if (!telefono) return { valido: false, mensaje: "El campo teléfono es obligatorio." };
    
    // Remover espacios, guiones, paréntesis y el signo +
    const telefonoLimpio = telefono.replace(/[\s\-\(\)\+]/g, '');
    
    // Verificar que solo contenga números
    const regexSoloNumeros = /^\d+$/;
    
    if (!regexSoloNumeros.test(telefonoLimpio)) {
        return { 
            valido: false, 
            mensaje: "El teléfono solo puede contener números, espacios, guiones o el símbolo +." 
        };
    }
    
    // Verificar que tenga entre 7 y 15 dígitos
    if (telefonoLimpio.length < 7 || telefonoLimpio.length > 15) {
        return { 
            valido: false, 
            mensaje: "El teléfono debe tener entre 7 y 15 dígitos." 
        };
    }
    
    return { valido: true, mensaje: "" };
}

function validarCorreo(correo) {
    if (!correo) return { valido: false, mensaje: "El campo correo es obligatorio." };
    
    // Regex estándar para validar email
    const regexCorreo = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    
    if (!regexCorreo.test(correo)) {
        return { 
            valido: false, 
            mensaje: "Ingrese un correo electrónico válido (ejemplo: usuario@dominio.com)." 
        };
    }
    
    return { valido: true, mensaje: "" };
}

function registrarNuevoUsuario(usuario, password, confirmPassword) {
    const resultadoUsuario = validarUsuario(usuario);
    if (!resultadoUsuario.valido) return { exito: false, mensaje: resultadoUsuario.mensaje };

    const resultadoPassword = validarPassword(password);
    if (!resultadoPassword.valido) return { exito: false, mensaje: resultadoPassword.mensaje };

    if (password !== confirmPassword) {
        return { exito: false, mensaje: "Las contraseñas no coinciden." };
    }

    const usuarios = DB.get('usuarios');
    if (usuarios.some(u => u.usuario === usuario)) {
        return { exito: false, mensaje: "Este usuario ya existe." };
    }

    const nuevoUsuario = {
        id: Date.now(),
        usuario: usuario,
        password: password, 
        fechaCreacion: new Date().toISOString().split('T')[0]
    };

    usuarios.push(nuevoUsuario);
    DB.set('usuarios', usuarios);

    return { exito: true, mensaje: "Usuario registrado con éxito. Ahora puedes iniciar sesión." };
}

function iniciarSesion(usuario, password) {
    const usuarios = DB.get('usuarios');
    const usuarioEncontrado = usuarios.find(u => u.usuario === usuario && u.password === password);

    if (usuarioEncontrado) {
        DB.set('sesion', { activa: true, usuarioActual: usuarioEncontrado.usuario });
        return { exito: true, mensaje: "" };
    } else {
        return { exito: false, mensaje: "Usuario o contraseña incorrectos." };
    }
}

// ALTERNAR PESTAÑAS (Ajustada para limpiar formularios agresivamente)
function cambiarPestana(pestana) {
    const formLogin = document.getElementById('form-login');
    const formRegistroUsuario = document.getElementById('form-registro-usuario');

    // Funciòn auxiliar para limpiar inputs de contraseña y usuario (solución agresiva)
    function limpiarCamposAuth(form) {
        if (form) {
            form.reset();
            // Limpieza manual y agresiva de los campos específicos
            const inputs = form.querySelectorAll('input[type="text"], input[type="password"]');
            inputs.forEach(input => {
                input.value = ''; // Sobrescribir el valor
            });
            // Asegurar que las contraseñas vuelvan a ser tipo password (oculto)
            const loginPass = document.getElementById('login-pass');
            if(loginPass) loginPass.type = 'password';
            
            const registroPass = document.getElementById('registro-pass');
            if(registroPass) registroPass.type = 'password';
            
            const registroConfirmPass = document.getElementById('registro-confirm-pass');
            if(registroConfirmPass) registroConfirmPass.type = 'password';
            
            // Revertir los iconos a "ojo visible"
            form.querySelectorAll('.toggle-icon').forEach(icon => {
                icon.textContent = '👁️';
            });
        }
    }

    // Resetear formularios antes de cambiar
    if (formLogin && pestana !== 'login') {
        limpiarCamposAuth(formLogin);
    }
    if (formRegistroUsuario && pestana !== 'registroUsuario') {
        limpiarCamposAuth(formRegistroUsuario);
    }

    // Ocultar todos y activar la nueva pestaña
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('oculto'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));

    const tabContent = document.getElementById(`${pestana}-tab-content`);
    const tabButton = document.getElementById(`tab-${pestana === 'registroUsuario' ? 'registro' : 'login'}`);

    if (tabContent) {
    tabContent.classList.remove('oculto');
    tabContent.classList.add('active');  // <-- AGREGAR ESTA LÍNEA
    }
    if (tabButton) tabButton.classList.add('active');
    
    // Limpiar mensajes de error
    const loginError = document.getElementById('login-error');
    const regErrorGeneral = document.getElementById('error-registro-general');
    const regErrorUsuario = document.getElementById('error-registro-usuario');

    if (loginError) loginError.classList.add('oculto');
    if (regErrorGeneral) regErrorGeneral.classList.add('oculto');
    if (regErrorUsuario) regErrorUsuario.classList.add('oculto');
}

/* ==========================================
   LÓGICA DE SESIÓN Y EVENTOS
   ========================================== */

function iniciarApp() {
    DB.init();
    verificarSesion();
    
    // Configurar fecha mínima en agenda para hoy
    const hoy = new Date().toISOString().split('T')[0];
    const agendaFecha = document.getElementById('agenda-fecha');
    if(agendaFecha) agendaFecha.setAttribute('min', hoy);

    // Adjuntar listeners a los formularios
    const formLogin = document.getElementById('form-login');
    const formRegistroUsuario = document.getElementById('form-registro-usuario');

    if (formLogin) formLogin.addEventListener('submit', manejarLogin);
    if (formRegistroUsuario) formRegistroUsuario.addEventListener('submit', manejarRegistroUsuario);
}

function verificarSesion() {
    const sesion = DB.get('sesion');
    if (sesion.activa) {
        mostrarInterfazSistema();
    } else {
        mostrarLogin();
    }
}

function manejarLogin(e) {
    e.preventDefault();
    const user = document.getElementById('login-usuario').value;
    const pass = document.getElementById('login-pass').value;
    const errorEl = document.getElementById('login-error');

    const resultado = iniciarSesion(user, pass);

    if (resultado.exito) {
        mostrarInterfazSistema();
    } else {
        if (errorEl) {
            errorEl.textContent = resultado.mensaje;
            errorEl.classList.remove('oculto');
        }
    }
}

function manejarRegistroUsuario(e) {
    e.preventDefault();
    const user = document.getElementById('registro-usuario').value;
    const pass = document.getElementById('registro-pass').value;
    const confirmPass = document.getElementById('registro-confirm-pass').value;
    
    const errorGeneralEl = document.getElementById('error-registro-general');
    const errorUsuarioEl = document.getElementById('error-registro-usuario');

    if (errorGeneralEl) errorGeneralEl.classList.add('oculto');
    if (errorUsuarioEl) errorUsuarioEl.classList.add('oculto');

    // Validación de usuario individual
    const resUsuario = validarUsuario(user);
    if (!resUsuario.valido) {
        if (errorUsuarioEl) {
            errorUsuarioEl.textContent = resUsuario.mensaje;
            errorUsuarioEl.classList.remove('oculto');
        }
        return;
    }

    const resultado = registrarNuevoUsuario(user, pass, confirmPass);

    if (resultado.exito) {
        alert(resultado.mensaje);
        e.target.reset();
        cambiarPestana('login'); // Cambiar a login
    } else {
        // Mostrar mensaje de error general
        if (errorGeneralEl) {
            errorGeneralEl.textContent = resultado.mensaje;
            errorGeneralEl.classList.remove('oculto');
        }
    }
}

function cerrarSesion() {
    DB.set('sesion', { activa: false, usuarioActual: null });
    location.reload(); 
}

function mostrarInterfazSistema() {
    const loginSection = document.getElementById('login-section');
    const navbar = document.getElementById('navbar');
    if (loginSection) loginSection.classList.add('oculto');
    if (navbar) navbar.classList.remove('oculto');
    navegar('registro'); 
}

function mostrarLogin() {
    const navbar = document.getElementById('navbar');
    const loginSection = document.getElementById('login-section');
    if (navbar) navbar.classList.add('oculto');
    if (loginSection) loginSection.classList.remove('oculto');
    cambiarPestana('login'); // Asegurar que inicie en la pestaña de Login
    ocultarModulos();
}

/* ==========================================
   NAVEGACIÓN SPA
   ========================================== */
function navegar(modulo) {
    ocultarModulos();
    const section = document.getElementById(`${modulo}-section`);
    if (section) section.classList.remove('oculto');
    
    if (modulo === 'registro') actualizarListasRegistro();
    if (modulo === 'agenda') cargarSelectsAgenda();
    if (modulo === 'carrito') inicializarTienda();
}

function ocultarModulos() {
    const secciones = ['registro-section', 'agenda-section', 'carrito-section'];
    secciones.forEach(id => {
        const el = document.getElementById(id);
        if(el) el.classList.add('oculto');
    });
}

/* ==========================================
   MÓDULO 1: REGISTRO
   ========================================== */
const formDueno = document.getElementById('form-dueno');
if(formDueno) {
    formDueno.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nombre = document.getElementById('dueno-nombre').value.trim();
        const telefono = document.getElementById('dueno-telefono').value.trim();
        const correo = document.getElementById('dueno-correo').value.trim();
        
        // VALIDAR TELÉFONO
        const validacionTelefono = validarTelefono(telefono);
        if (!validacionTelefono.valido) {
            alert(validacionTelefono.mensaje);
            return;
        }
        
        // VALIDAR CORREO
        const validacionCorreo = validarCorreo(correo);
        if (!validacionCorreo.valido) {
            alert(validacionCorreo.mensaje);
            return;
        }
        
        // SI TODO ES VÁLIDO, GUARDAR
        const duenos = DB.get('dueños');
        const nuevoDueno = {
            id: Date.now(),
            nombre: nombre,
            telefono: telefono,
            correo: correo
        };
        duenos.push(nuevoDueno);
        DB.set('dueños', duenos);
        alert('Dueño registrado con éxito');
        e.target.reset();
        actualizarListasRegistro();
    });
}

const formMascota = document.getElementById('form-mascota');
if(formMascota) {
    formMascota.addEventListener('submit', (e) => {
        e.preventDefault();
        const mascotas = DB.get('mascotas');
        const nuevoMascota = {
            id: Date.now(),
            nombre: document.getElementById('mascota-nombre').value,
            especie: document.getElementById('mascota-especie').value,
            raza: document.getElementById('mascota-raza').value,
            duenoId: document.getElementById('mascota-dueno').value
        };
        mascotas.push(nuevoMascota);
        DB.set('mascotas', mascotas);
        alert('Mascota registrada con éxito');
        e.target.reset();
        actualizarListasRegistro();
    });
}

function actualizarListasRegistro() {
    const duenos = DB.get('dueños');
    const selectDueno = document.getElementById('mascota-dueno');
    if (selectDueno) {
        selectDueno.innerHTML = '<option value="">Seleccione Dueño</option>';
        duenos.forEach(d => {
            selectDueno.innerHTML += `<option value="${d.id}">${d.nombre}</option>`;
        });
    }

    const listaDuenos = document.getElementById('lista-duenos');
    if (listaDuenos) {
        listaDuenos.innerHTML = '<h4>Dueños (' + duenos.length + ')</h4>' + 
            duenos.map(d => `<p>• ${d.nombre}</p>`).join('');
    }

    const mascotas = DB.get('mascotas');
    const listaMascotas = document.getElementById('lista-mascotas');
    if (listaMascotas) {
        listaMascotas.innerHTML = '<h4>Mascotas (' + mascotas.length + ')</h4>' + 
            mascotas.map(m => {
                const dueno = duenos.find(d => d.id == m.duenoId);
                return `<p>• ${m.nombre} (${m.raza}) - Dueño: ${dueno ? dueno.nombre : 'N/A'}</p>`;
            }).join('');
    }
}


/* ==========================================
   MÓDULO 2: AGENDA
   ========================================== */
function cargarSelectsAgenda() {
    const mascotas = DB.get('mascotas');
    const select = document.getElementById('agenda-mascota');
    if (select) {
        select.innerHTML = '<option value="">Seleccionar Mascota</option>';
        mascotas.forEach(m => {
            select.innerHTML += `<option value="${m.id}">${m.nombre} - ${m.especie}</option>`;
        });
        renderizarTablaCitas();
    }
}

const formAgenda = document.getElementById('form-agenda');
if(formAgenda) {
    formAgenda.addEventListener('submit', (e) => {
        e.preventDefault();
        const citas = DB.get('citas');
        const mascotaId = document.getElementById('agenda-mascota').value;
        const servicio = document.getElementById('agenda-servicio').value;
        const fecha = document.getElementById('agenda-fecha').value;
        const hora = document.getElementById('agenda-hora').value;

        if (new Date(fecha + 'T' + hora) < new Date()) {
            alert('La fecha/hora no puede ser en el pasado');
            return;
        }

        citas.push({ id: Date.now(), mascotaId, servicio, fecha, hora });
        DB.set('citas', citas);
        alert('Cita agendada');
        e.target.reset();
        renderizarTablaCitas();
    });
}

function renderizarTablaCitas() {
    const citas = DB.get('citas');
    const mascotas = DB.get('mascotas');
    const tbody = document.querySelector('#tabla-citas tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    citas.forEach(cita => {
        const mascota = mascotas.find(m => m.id == cita.mascotaId);
        const nombreMascota = mascota ? mascota.nombre : 'Desconocido';
        
        tbody.innerHTML += `
            <tr>
                <td>${cita.fecha}</td>
                <td>${cita.hora}</td>
                <td>${nombreMascota}</td>
                <td>${cita.servicio}</td>
                <td><button onclick="eliminarCita(${cita.id})" class="logout-btn" style="padding:5px;">X</button></td>
            </tr>
        `;
    });
}

function eliminarCita(id) {
    if(!confirm('¿Eliminar esta cita?')) return;
    let citas = DB.get('citas');
    citas = citas.filter(c => c.id !== id);
    DB.set('citas', citas);
    renderizarTablaCitas();
}

/* ==========================================
   MÓDULO 3: TIENDA Y CARRITO
   ========================================== */
function inicializarTienda() {
    const grid = document.getElementById('catalogo-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    productos.forEach(prod => {
        grid.innerHTML += `
            <div class="producto-card">
                <img src="${prod.imagen}" alt="${prod.nombre}">
                <h4>${prod.nombre}</h4>
                <span class="price">$${prod.precio}</span>
                <button onclick="agregarAlCarrito(${prod.id})" class="btn-primary">Agregar</button>
            </div>
        `;
    });
    renderizarCarrito();
}

function agregarAlCarrito(prodId) {
    let carrito = DB.get('carrito');
    const producto = productos.find(p => p.id === prodId);
    const existente = carrito.find(item => item.id === prodId);

    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }
    DB.set('carrito', carrito);
    renderizarCarrito();
}

function renderizarCarrito() {
    const carrito = DB.get('carrito');
    const contenedor = document.getElementById('items-carrito');
    const totalEl = document.getElementById('carrito-total');
    
    if (!contenedor || !totalEl) return;

    contenedor.innerHTML = '';
    let total = 0;

    if (carrito.length === 0) {
        contenedor.innerHTML = '<p class="empty-msg">El carrito está vacío</p>';
    } else {
        carrito.forEach(item => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;
            contenedor.innerHTML += `
                <div class="carrito-item">
                    <div>
                        <strong>${item.nombre}</strong><br>
                        <small>$${item.precio} x ${item.cantidad}</small>
                    </div>
                    <div class="carrito-controls">
                        <button onclick="cambiarCantidad(${item.id}, -1)">-</button>
                        <span>${item.cantidad}</span>
                        <button onclick="cambiarCantidad(${item.id}, 1)">+</button>
                        <button onclick="eliminarItemCarrito(${item.id})" style="background:#e74c3c; color:white;">x</button>
                    </div>
                </div>
            `;
        });
    }
    totalEl.innerText = total.toFixed(2);
}

function cambiarCantidad(id, delta) {
    let carrito = DB.get('carrito');
    const item = carrito.find(i => i.id === id);
    if (item) {
        item.cantidad += delta;
        if (item.cantidad <= 0) {
            carrito = carrito.filter(i => i.id !== id);
        }
        DB.set('carrito', carrito);
        renderizarCarrito();
    }
}

function eliminarItemCarrito(id) {
    let carrito = DB.get('carrito');
    carrito = carrito.filter(i => i.id !== id);
    DB.set('carrito', carrito);
    renderizarCarrito();
}

function finalizarCompra() {
    const carrito = DB.get('carrito');
    if (carrito.length === 0) return alert('El carrito está vacío');
    
    if (confirm(`Total a pagar: $${document.getElementById('carrito-total').innerText}. ¿Confirmar compra?`)) {
        DB.set('carrito', []);
        renderizarCarrito();
        alert('¡Compra realizada con éxito!');
    }
}

// Inicializar al cargar
window.addEventListener('load', iniciarApp);