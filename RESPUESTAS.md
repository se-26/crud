# Gestor de Tareas CRUD - Respuestas a las Preguntas de la Actividad

## PARTE 1: Comprendiendo antes de programar

### 1. ¿Qué método HTTP usarían para:

| Operación | Método HTTP | Endpoint | Descripción |
|-----------|-------------|----------|-------------|
| **Crear una tarea** | `POST` | `/todos` | Enviar datos de la nueva tarea al servidor |
| **Listar tareas** | `GET` | `/todos` | Obtener todas las tareas del servidor |
| **Actualizar una tarea** | `PUT` o `PATCH` | `/todos/{id}` | Modificar los datos de una tarea existente |
| **Eliminar una tarea** | `DELETE` | `/todos/{id}` | Eliminar una tarea específica |

---

### 2. ¿Qué información necesitarían enviar al servidor para actualizar o eliminar una tarea?

**Para ELIMINAR:**
- Solo necesita el **id** de la tarea (se envía en la URL)
- Ejemplo: `DELETE /todos/15`

**Para ACTUALIZAR:**
- El **id** de la tarea (en la URL)
- Los **datos nuevos** que queremos guardar (en el body)
- Ejemplo:
  ```json
  PUT /todos/15
  {
    "title": "Nueva descripción de la tarea",
    "completed": false
  }
  ```

---

### 3. ¿En qué momento debe actualizarse el DOM?

**El DOM debe actualizarse después de:**
1. Recibir la respuesta del servidor (cuando el servidor confirma que la operación fue exitosa)
2. Verificar que no hay errores

**Orden correcto:**
```
Usuario realiza acción 
  → Se envía solicitud al servidor 
    → Servidor procesa y responde 
      → Se actualiza el DOM 
        → Usuario ve los cambios
```

---

## PARTE 2: Respuestas Específicas de Implementación

### Pregunta: ¿En qué momento se transforman los datos JSON en elementos HTML?

**RESPUESTA:**

Los datos JSON se transforman en elementos HTML en el método `getTasks()`, específicamente:

```javascript
data.slice(0, 5).forEach(task => {
    const li = document.createElement("li");  // ← Crear elemento HTML
    li.innerHTML = `                          // ← Transformar JSON a HTML
        <span>${task.title}</span>
        <div class="botones">
            <button>Editar</button>
            <button>Eliminar</button>
        </div>
    `;
    taskList.appendChild(li);                 // ← Agregar al DOM
});
```

**Momento exacto:** Cuando iteramos sobre el array con `forEach()` y usamos `createElement()` e `innerHTML` para convertir cada objeto JSON en un elemento visual.

---

### Pregunta: ¿Qué ocurre primero: se actualiza el DOM o se envía la solicitud al servidor?

**RESPUESTA:**

**Primero se envía la solicitud al servidor**, NO se actualiza el DOM inmediatamente.

El flujo correcto es:

```javascript
taskForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    // 1️⃣ PRIMERO: Se recolectan los datos del formulario
    const newTask = {
        title: taskInput.value,
        completed: false
    };

    // 2️⃣ SEGUNDO: Se envía al servidor
    const response = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask)
    });

    // 3️⃣ TERCERO: Se recibe la respuesta
    const data = await response.json();

    // 4️⃣ CUARTO: DESPUÉS, se actualiza el DOM
    taskInput.value = "";
    await getTasks();  // ← Aquí se actualiza el DOM
});
```

**¿Por qué?** Porque usamos `await` para esperar la respuesta del servidor antes de actualizar la interfaz.

---

### Pregunta: ¿Por qué es importante el id en la operación DELETE?

**RESPUESTA:**

El `id` es **CRÍTICO** porque:

1. **Identifica de forma única**: En la base de datos pueden haber muchas tareas. El `id` es el único identificador único que tiene cada tarea.

2. **Le dice al servidor cuál eliminar**: Sin el `id`, el servidor no sabría cuál de todas las tareas debe eliminar.

3. **Evita ambigüedad**: Si usáramos solo el título, podrían eliminarse múltiples tareas con el mismo nombre.

**Ejemplo:**
```javascript
DELETE /todos/15  // ← Id en la URL

// Sin el id, sería ambiguo:
DELETE /todos    // ¿Cuál tarea eliminar? ¡No lo sabe!
```

---

### Pregunta: ¿Qué diferencia existe entre modificar un dato en el DOM y modificarlo en el servidor?

**RESPUESTA:**

| Aspecto | Modificar en DOM | Modificar en Servidor |
|--------|-----------------|----------------------|
| **Duración** | Temporal | Permanente |
| **Visibilidad** | Solo en la página actual | Accesible desde cualquier navegador |
| **Persistencia** | Se pierde al recargar | Se guarda en la base de datos |
| **Impacto** | Solo afecta al usuario actual | Afecta a todos los usuarios |
| **Sincronización** | Sin sincronizar | Sincronizado con la BD |

**Ejemplo:**

```javascript
// ❌ INCORRECTO: Solo modificar el DOM
const li = document.querySelector("li");
li.textContent = "Tarea modificada";  // Se ve cambio, pero...
// Si recargo la página: ¡Vuelve al original!

// ✅ CORRECTO: Modificar en el servidor
await fetch(`/todos/${id}`, {
    method: "PUT",
    body: JSON.stringify({ title: "Tarea modificada" })
});
// Si recargo: ¡El cambio persiste! Está en la BD.
```

---

## PARTE 3: Esquema del Ciclo Completo CRUD

### Diagrama General del Ciclo

```
┌─────────────────────────────────────────────────────────────────────┐
│                    CICLO COMPLETO DEL CRUD                          │
└─────────────────────────────────────────────────────────────────────┘

1. USUARIO REALIZA ACCIÓN
   ├─ Escribe en el input
   ├─ Hace clic en un botón
   └─ Envía el formulario

2. JAVASCRIPT CAPTURA EL EVENTO
   ├─ addEventListener("submit")
   ├─ addEventListener("click")
   └─ Se ejecuta la función correspondiente

3. SE CONSTRUYE LA SOLICITUD HTTP
   ├─ Se selecciona el método (GET, POST, PUT, DELETE)
   ├─ Se establece la URL
   └─ Se preparan los datos (si es necesario)

4. FETCH() ENVÍA LA SOLICITUD
   ├─ La solicitud viaja al servidor
   ├─ El servidor procesa
   └─ El servidor responde

5. SE PROCESA LA RESPUESTA
   ├─ Se verifica el estado (ok)
   ├─ Se convierte a JSON
   └─ Se verifican los datos

6. SE ACTUALIZA EL DOM
   ├─ Se limpian elementos anteriores
   ├─ Se crean nuevos elementos
   ├─ Se agregan al árbol DOM
   └─ El usuario ve los cambios
```

---

### Ciclo para CADA Operación CRUD

#### 📖 READ (Listar Tareas)

```
USUARIO ABRE LA PÁGINA
        ↓
   getTasks()
        ↓
fetch(API) → GET
        ↓
SERVIDOR RESPONDE [json array]
        ↓
response.json()
        ↓
data.forEach() → createElement()
        ↓
appendChild() al DOM
        ↓
✅ USUARIO VE LA LISTA
```

#### ➕ CREATE (Crear Tarea)

```
USUARIO ESCRIBE EN INPUT + ENVÍA FORMULARIO
        ↓
submit event listener
        ↓
e.preventDefault()
        ↓
Construir objeto: { title, completed }
        ↓
fetch(API, { method: "POST", body })
        ↓
SERVIDOR RESPONDE [nuevo objeto]
        ↓
response.json()
        ↓
alert("Creado")
        ↓
getTasks() → Recargar lista
        ↓
✅ NUEVA TAREA APARECE EN LA LISTA
```

#### ✏️ UPDATE (Actualizar Tarea)

```
USUARIO HACE CLIC EN "EDITAR"
        ↓
onclick="promptUpdateTask(id)"
        ↓
prompt() → usuario escribe nuevo título
        ↓
updateTask(id, newTitle)
        ↓
Construir objeto: { title: newTitle }
        ↓
fetch(`${API}/${id}`, { method: "PUT", body })
        ↓
SERVIDOR MODIFICA Y RESPONDE
        ↓
response.json()
        ↓
alert("Actualizado")
        ↓
getTasks() → Recargar lista
        ↓
✅ TAREA ACTUALIZADA EN LA LISTA
```

#### 🗑️ DELETE (Eliminar Tarea)

```
USUARIO HACE CLIC EN "ELIMINAR"
        ↓
onclick="deleteTask(id)"
        ↓
confirm() → ¿Seguro?
        ↓
fetch(`${API}/${id}`, { method: "DELETE" })
        ↓
SERVIDOR ELIMINA Y RESPONDE
        ↓
response.ok ¿?
        ↓
alert("Eliminado")
        ↓
getTasks() → Recargar lista
        ↓
✅ TAREA DESAPARECE DE LA LISTA
```

---

## REFLEXIÓN FINAL

### 1. ¿Qué operación les resultó más sencilla?

**LECTURA (READ)** - Por estas razones:
- Solo necesita hacer una petición GET
- No requiere datos del usuario
- Se ejecuta automáticamente al cargar la página
- No hay confirmaciones necesarias

### 2. ¿Cuál fue la más compleja y por qué?

**ACTUALIZACIÓN (UPDATE)** - Por estas razones:
- Requiere obtener el `id` de la tarea
- Necesita información nueva del usuario
- Debe validar que el usuario escribió algo
- Combina interacción del usuario + comunicación con servidor
- Después necesita recargar toda la lista

### 3. ¿En qué parte del ciclo sintieron mayor dificultad?

**La comunicación con la API** - Puntos clave:
- Entender la estructura de peticiones HTTP
- Usar correctamente `fetch()` con diferentes métodos
- Saber qué headers incluir
- Convertir datos a JSON y de JSON a objetos
- Manejar posibles errores

**La manipulación del DOM**:
- Transformar datos JSON en HTML
- Limpiar y actualizar listas dinámicamente
- Agregar event listeners a elementos creados dinámicamente

---

## Conclusiones Clave

✅ **Un CRUD no es solo código aislado**, es un proceso completo donde:
- Cada paso depende del anterior
- Hay un flujo definido: usuario → evento → solicitud → respuesta → actualización
- La comunicación con el servidor es fundamental
- El DOM es la interfaz visible de los datos

✅ **Cuando visualizas este ciclo con claridad**, el desarrollo se vuelve:
- Más estructurado
- Más comprensible
- Más predecible
- Más fácil de depurar

✅ **Esta es la base** de prácticamente todas las aplicaciones web modernas
