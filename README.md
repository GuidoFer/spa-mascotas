# 🐾 Sistema de Gestión - Spa de Mascotas

Sistema web de gestión integral para un Spa de Mascotas, desarrollado con tecnologías frontend puras (HTML5, CSS3, JavaScript ES6) sin frameworks externos.

![Estado](https://img.shields.io/badge/Estado-Completado-success)
![Versión](https://img.shields.io/badge/Versión-1.0.0-blue)
![Licencia](https://img.shields.io/badge/Licencia-MIT-green)

---

## 📋 Descripción del Proyecto

Aplicación web SPA (Single Page Application) que simula un sistema completo de gestión para un spa de mascotas, permitiendo:

- ✅ Sistema de autenticación con registro de usuarios
- ✅ Gestión de dueños y mascotas
- ✅ Agenda de servicios con control de fechas
- ✅ Tienda con carrito de compras funcional
- ✅ Persistencia de datos con localStorage

---

## 🎓 Contexto Académico

**Asignatura:** Desarrollo de Aplicaciones Web  
**Carrera:** Informática - UMSA  
**Semestre:** 1er Semestre  
**Fecha:** Diciembre 2025

### Objetivos de Aprendizaje Cumplidos

- Aplicación de HTML semántico y estructurado
- Diseño responsivo con CSS puro
- Manipulación del DOM con JavaScript
- Gestión de eventos y validaciones
- Uso de localStorage para persistencia de datos
- Implementación de SPA sin frameworks

---

## 🚀 Tecnologías Utilizadas

| Tecnología | Versión | Uso |
|-----------|---------|-----|
| HTML5 | - | Estructura y semántica |
| CSS3 | - | Estilos, layout y responsividad |
| JavaScript | ES6+ | Lógica, validaciones y DOM |
| localStorage | - | Persistencia de datos |

**Restricciones del Proyecto:**
- ❌ Sin frameworks (React, Vue, Angular)
- ❌ Sin librerías externas (jQuery, Bootstrap)
- ❌ Sin backend ni base de datos
- ✅ 100% Frontend puro

---

## 📁 Estructura del Proyecto

```
spa-mascotas/
│
├── index.html              # Página principal (estructura)
├── css/
│   └── style.css          # Estilos completos del sistema
├── js/
│   └── app.js             # Lógica JavaScript (modular)
├── imagenes/
│   ├── bano-completo.jpeg
│   ├── corte-pelo.jpeg
│   ├── shampoo.jpeg
│   ├── juguete.jpeg
│   ├── cama.jpeg
│   ├── comida.jpeg
│   ├── collar.jpeg
│   ├── spa-relajante.jpeg
│   ├── masaje.jpeg
│   └── limpieza-dental.jpeg
└── README.md              # Documentación del proyecto
```

---

## ⚙️ Funcionalidades Principales

### 🔐 Módulo 0: Autenticación

**Sistema de Login con Registro:**
- Validación de credenciales con regex
- Usuario: 4-20 caracteres alfanuméricos
- Contraseña: Mínimo 8 caracteres, mayúscula, número y carácter especial
- Registro de nuevos usuarios
- Usuarios por defecto:
  - `admin` / `Admin123@`
  - `empleado` / `Empleado2024!`

### 👥 Módulo 1: Registro de Dueños y Mascotas

**Formulario de Dueños:**
- Nombre completo (validado)
- Teléfono (7-15 dígitos, validación con regex)
- Correo electrónico (formato válido)

**Formulario de Mascotas:**
- Nombre
- Especie (Perro, Gato, Otro)
- Raza
- Asignación de dueño

### 📅 Módulo 2: Agenda de Servicios

**Gestión de Citas:**
- Selección de mascota registrada
- Tipos de servicio: Baño, Corte, Spa Completo, Consulta
- Selección de fecha y hora
- Validación de fechas (no permite fechas pasadas)
- Tabla dinámica de citas programadas
- Opción de eliminar citas

### 🛒 Módulo 3: Tienda y Carrito

**Catálogo de Productos:**
- 10 productos/servicios con imágenes
- Diseño en cards responsivas
- Precios y descripciones

**Carrito de Compras:**
- Agregar/eliminar productos
- Ajustar cantidades (+/-)
- Cálculo automático de subtotales y total
- Finalización de compra con confirmación
- Persistencia del carrito

---

## 🎨 Características de Diseño

- **Paleta de Colores:** Degradado azul/púrpura profesional
- **Diseño Responsivo:** Mobile-first, adaptable a tablets y desktop
- **UX/UI Moderno:** Cards con sombras, efectos hover, animaciones suaves
- **Accesibilidad:** Contraste adecuado, formularios semánticos

---

## 💾 Persistencia de Datos

El sistema utiliza **localStorage** del navegador para simular una base de datos:

```javascript
Estructuras de datos:
- usuarios: [{id, usuario, password, fechaCreacion}]
- dueños: [{id, nombre, telefono, correo}]
- mascotas: [{id, nombre, especie, raza, dueñoId}]
- citas: [{id, mascotaId, servicio, fecha, hora}]
- carrito: [{id, nombre, precio, cantidad}]
- sesion: {activa, usuarioActual}
```

---

## 🔒 Validaciones Implementadas

### Autenticación
- **Usuario:** `/^[a-zA-Z0-9]{4,20}$/`
- **Contraseña:** `/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/`

### Registro de Dueños
- **Teléfono:** 7-15 dígitos, acepta +, espacios, guiones
- **Correo:** `/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/`

### Agenda
- Fecha no puede ser anterior a hoy
- Todos los campos obligatorios

---

## 🚀 Instalación y Uso

### Requisitos Previos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- No requiere instalación de dependencias

### Pasos para Ejecutar

1. **Clonar el repositorio:**
```bash
git clone https://github.com/TU_USUARIO/spa-mascotas.git
cd spa-mascotas
```

2. **Abrir el proyecto:**
   - Opción 1: Doble clic en `index.html`
   - Opción 2: Usar Live Server en VS Code
   - Opción 3: Servidor local: `python -m http.server 8000`

3. **Acceder al sistema:**
   - Usuario: `admin`
   - Contraseña: `Admin123@`

---

## 📸 Capturas de Pantalla

### Pantalla de Login
Sistema de autenticación con pestañas para login y registro.

### Módulo de Registro
Gestión de dueños y mascotas con validaciones en tiempo real.

### Agenda de Servicios
Tabla interactiva con citas programadas y formulario de agendamiento.

### Tienda y Carrito
Catálogo visual de productos con carrito de compras funcional.

---

## 🧪 Casos de Prueba

### Test de Autenticación
- ✅ Login con credenciales válidas
- ✅ Rechazo de credenciales inválidas
- ✅ Registro de nuevo usuario
- ✅ Validación de formato de contraseña

### Test de Registro
- ✅ Registro de dueño con datos válidos
- ✅ Validación de teléfono y correo
- ✅ Registro de mascota vinculada a dueño
- ✅ Actualización de listas dinámicas

### Test de Agenda
- ✅ Creación de cita con fecha futura
- ✅ Rechazo de fechas pasadas
- ✅ Eliminación de citas
- ✅ Persistencia de datos

### Test de Carrito
- ✅ Agregar productos al carrito
- ✅ Modificar cantidades
- ✅ Eliminar productos
- ✅ Cálculo correcto de totales
- ✅ Finalizar compra

---

## 🐛 Problemas Conocidos y Soluciones

### Autocompletado de Contraseñas
**Problema:** Navegador guarda contraseñas antiguas  
**Solución:** Implementado `autocomplete="off"` y `readonly` con activación en focus

### Validación de Teléfono
**Problema:** Regex muy estricto rechazaba formatos válidos  
**Solución:** Implementada limpieza de caracteres especiales antes de validar

---

## 📚 Aprendizajes y Mejoras Futuras

### Aprendizajes Clave
- Gestión de estado sin frameworks
- Validaciones robustas con regex
- Arquitectura modular en JavaScript puro
- Manejo de localStorage como "base de datos"

### Posibles Mejoras
- [ ] Implementar backend con Node.js + Express
- [ ] Base de datos real (MySQL/MongoDB)
- [ ] Sistema de roles (admin, empleado, cliente)
- [ ] Envío de notificaciones por email
- [ ] Reportes y estadísticas
- [ ] Modo oscuro
- [ ] Internacionalización (i18n)

---

## 👨‍💻 Autor

GUIDO FERNANDO TARQUI MELGAREJO 
Estudiante de Informática - UMSA  
Primer Semestre

📧 Email: guidofdj@gmail.com  
🔗 LinkedIn: [tu-perfil](https://linkedin.com/in/tu-perfil)  
💼 GitHub: [@tu-usuario](https://github.com/tu-usuario)

---

## 📄 Licencia

Este proyecto fue desarrollado con fines académicos para la materia de Desarrollo de Aplicaciones Web.

---

## 🙏 Agradecimientos

- A mi docente de Programacion Web 1 de la carrera de Informática UMSA.
- A la IA.


## 📞 Contacto y Soporte

Si tienes preguntas sobre el proyecto:

1. Revisa la documentación en este README
2. Abre un [Issue](https://github.com/TU_USUARIO/spa-mascotas/issues) en GitHub
3. Contacta al autor por correo electrónico

---

**Desarrollado con ❤️ para UMSA - Informática 2025**