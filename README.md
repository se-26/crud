# Gestor de Tareas CRUD 📝

Una aplicación web educativa que demuestra el ciclo completo de un CRUD (Create, Read, Update, Delete) utilizando Vanilla JavaScript y la API RESTful de JSONPlaceholder.

## 📋 Estructura del Proyecto

```
crud/
├── index.html                    # Interfaz HTML
├── app.js                        # Lógica JavaScript
├── style.css                     # Estilos
├── README.md                     # Este archivo
├── RESPUESTAS.md                 # Respuestas a todas las preguntas
├── GUIA_CICLO_CRUD.md           # Guía detallada del ciclo
├── PARTICIPACION_EQUIPO.md      # Registro de equipo
└── servidor/
    ├── package.json              # Configuración del proyecto
    └── db.json                   # Base de datos local (si aplica)
```

## 🚀 Cómo Usar

### Opción 1: Abrir directamente en el navegador

1. Navega a la carpeta del proyecto
2. Abre `index.html` con tu navegador favorito
3. ¡Listo! La aplicación cargará automáticamente las tareas

### Opción 2: Con servidor local (opcional)

Si deseas servir la aplicación por HTTP:

```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (si tienes http-server instalado)
npx http-server

# Luego abre: http://localhost:8000
```

## ✨ Características

### 📖 READ (Listar Tareas)
- Al cargar la página, se obtienen automáticamente 5 tareas
- Los datos vienen de la API de JSONPlaceholder
- Se muestran en una lista interactiva

### ➕ CREATE (Crear Tarea)
- Escribe el nombre de una tarea en el input
- Haz clic en "Guardar Tarea"
- La tarea se crea en el servidor
- La lista se actualiza automáticamente

### ✏️ UPDATE (Actualizar Tarea)
- Haz clic en el botón "Editar" de cualquier tarea
- Escribe el nuevo nombre en el prompt
- La tarea se actualiza en el servidor
- Los cambios se reflejan inmediatamente

### 🗑️ DELETE (Eliminar Tarea)
- Haz clic en el botón "Eliminar" de cualquier tarea
- Confirma que deseas eliminar
- La tarea se elimina del servidor
- Desaparece de la lista

## 🔍 Explorando el Código

### Archivo: `index.html`
```html
<!-- Estructura mínima -->
<input id="taskInput" placeholder="...">
<button type="submit">Guardar</button>
<ul id="taskList"></ul>
```

### Archivo: `app.js`
Contiene 4 funciones principales:

1. **getTasks()** - Obtiene tareas del servidor (GET)
2. **Evento submit** - Crea nueva tarea (POST)
3. **deleteTask(id)** - Elimina una tarea (DELETE)
4. **updateTask(id, title)** - Actualiza una tarea (PUT)

### Archivo: `style.css`
- Diseño responsive
- Animaciones suaves
- Gradientes atractivos
- Interfaz moderna

## 🔗 API Utilizada

**JSONPlaceholder** - API de prueba pública

```
Base URL: https://jsonplaceholder.typicode.com/todos

GET /todos                  # Obtener todas las tareas
GET /todos/:id             # Obtener una tarea específica
POST /todos                # Crear nueva tarea
PUT /todos/:id             # Actualizar una tarea
PATCH /todos/:id           # Actualizar parcialmente
DELETE /todos/:id          # Eliminar una tarea
```

## 🛠️ Tecnologías

- **HTML5** - Estructura semántica
- **CSS3** - Estilos con animaciones
- **Vanilla JavaScript ES6+** - Sin dependencias externas
- **Fetch API** - Comunicación HTTP
- **async/await** - Asincronía moderna
- **JSON** - Formato de datos

## 📚 Conceptos Clave Aplicados

### ✅ CRUD Operations
```javascript
// CREATE
fetch(API, { method: "POST", body: JSON.stringify(data) })

// READ
fetch(API, { method: "GET" })

// UPDATE
fetch(`${API}/${id}`, { method: "PUT", body: JSON.stringify(data) })

// DELETE
fetch(`${API}/${id}`, { method: "DELETE" })
```

### ✅ DOM Manipulation
```javascript
// Crear elementos
const li = document.createElement("li");

// Modificar contenido
li.innerHTML = `<span>${title}</span>`;

// Agregar al DOM
taskList.appendChild(li);

// Limpiar
taskList.innerHTML = "";
```

### ✅ Gestión de Eventos
```javascript
// Escuchar submit del formulario
taskForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    // hacer algo
});

// Escuchar clicks dinámicos
<button onclick="deleteTask(id)"></button>
```

### ✅ Asincronía
```javascript
async function getTasks() {
    try {
        const response = await fetch(API);
        const data = await response.json();
        // usar datos
    } catch (error) {
        console.error(error);
    }
}
```

## 🐛 Debugging

### Abre la Consola
Presiona `F12` en tu navegador para abrir Developer Tools

### Mira las Solicitudes
1. Ve a la pestaña "Network"
2. Haz una acción (crear, actualizar, etc.)
3. Verás la solicitud HTTP y la respuesta

### Revisa los Logs
Busca logs con ✅ (éxito) y ❌ (error) en la consola

```javascript
// Ejemplo de logs en la app
console.log("✅ Tareas obtenidas:", data);
console.error("❌ Error al obtener tareas:", error);
```

## 📝 Mejoras Sugeridas

### Básicas
- [ ] Agregar validación más robusta
- [ ] Mostrar mensaje de carga
- [ ] Agregar búsqueda/filtro
- [ ] Marcar como completada

### Intermedias
- [ ] Local storage para persistencia
- [ ] Paginación de tareas
- [ ] Categorías de tareas
- [ ] Prioridades

### Avanzadas
- [ ] Usar un framework (React, Vue)
- [ ] Backend propio con Node.js
- [ ] Base de datos real (MongoDB, PostgreSQL)
- [ ] Autenticación de usuarios
- [ ] Deploy a la nube

## 🎯 Objetivos de Aprendizaje

Al completar este proyecto, habrás aprendido:

1. ✅ Cómo interactúan navegador y servidor
2. ✅ Métodos HTTP (GET, POST, PUT, DELETE)
3. ✅ Transformación de JSON a HTML
4. ✅ Manipulación del DOM
5. ✅ Gestión de eventos
6. ✅ Asincronía con fetch()
7. ✅ Manejo de errores
8. ✅ Flujo de datos en aplicaciones web

## 📖 Documentación Adicional

- **RESPUESTAS.md** - Respuestas detalladas a todas las preguntas
- **GUIA_CICLO_CRUD.md** - Explicación profunda del ciclo CRUD
- **PARTICIPACION_EQUIPO.md** - Registro de participación del equipo

## 🤝 Contribución

Este proyecto es educativo. Para mejorarlo:

1. Fork el repositorio
2. Crea una rama para tus cambios
3. Haz commit de tus cambios
4. Sube un Pull Request

## 📄 Licencia

MIT License - Libre para usar con propósitos educativos

## 👨‍🎓 Autoría

Desarrollado como parte de la actividad educativa GFPI-F-135 V04 de CRUD con Vanilla JavaScript

---

## 🚨 Posibles Problemas y Soluciones

### Problema: Las tareas no cargan
**Solución:** 
- Verifica que tengas conexión a internet
- Abre la consola (F12) y busca errores
- JSONPlaceholder podría estar temporalmente fuera de servicio

### Problema: Los botones no funcionan
**Solución:**
- Asegúrate de que app.js está cargando correctamente
- Revisa la consola para ver errores de JavaScript
- Actualiza la página (Ctrl+F5 para limpiar caché)

### Problema: Los cambios no persisten
**Solución:**
- JSONPlaceholder es una API de prueba, los cambios son temporales
- Para persistencia real, implementa un backend propio
- Puedes usar Local Storage como alternativa temporal

### Problema: Estilos no se aplican
**Solución:**
- Verifica que style.css esté en la misma carpeta que index.html
- Actualiza la página (Ctrl+F5)
- Abre Developer Tools para ver si hay errores

---

## 📞 Soporte

Si tienes dudas sobre el código:

1. Revisa los comentarios en app.js
2. Consulta GUIA_CICLO_CRUD.md
3. Abre la consola (F12) para ver errores específicos
4. Pregunta a tu instructor

---

**¡Felicidades por completar este proyecto CRUD!** 🎉

Ahora entiendes cómo funcionan las aplicaciones web modernas. Este conocimiento es fundamental para tu carrera en desarrollo web.

