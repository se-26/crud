# Registro de Participación del Equipo

## Información del Proyecto
- **Nombre del Proyecto:** Gestor de Tareas CRUD
- **Objetivo:** Construir una aplicación web funcional que demuestre el ciclo completo de un CRUD
- **Tecnologías:** Vanilla JavaScript, HTML5, CSS3, Fetch API, JSON
- **API:** JSONPlaceholder (https://jsonplaceholder.typicode.com/todos)

---

## Integrantes del Equipo y Participación

### Miembro 1
**Nombre:** _______________________________  
**Cédula:** _______________________________  
**Correo:** _______________________________  

#### Contribuciones:
- [ ] Estructura HTML (index.html)
- [ ] Estilos CSS (style.css)
- [ ] Lógica READ (getTasks)
- [ ] Lógica CREATE (crear tarea)
- [ ] Lógica UPDATE (actualizar tarea)
- [ ] Lógica DELETE (eliminar tarea)
- [ ] Respuesta de preguntas
- [ ] Documentación

**Descripción de lo que hizo:**
```
Escriba aquí qué tareas específicas realizó
```

---

### Miembro 2
**Nombre:** _______________________________  
**Cédula:** _______________________________  
**Correo:** _______________________________  

#### Contribuciones:
- [ ] Estructura HTML (index.html)
- [ ] Estilos CSS (style.css)
- [ ] Lógica READ (getTasks)
- [ ] Lógica CREATE (crear tarea)
- [ ] Lógica UPDATE (actualizar tarea)
- [ ] Lógica DELETE (eliminar tarea)
- [ ] Respuesta de preguntas
- [ ] Documentación

**Descripción de lo que hizo:**
```
Escriba aquí qué tareas específicas realizó
```

---

### Miembro 3
**Nombre:** _______________________________  
**Cédula:** _______________________________  
**Correo:** _______________________________  

#### Contribuciones:
- [ ] Estructura HTML (index.html)
- [ ] Estilos CSS (style.css)
- [ ] Lógica READ (getTasks)
- [ ] Lógica CREATE (crear tarea)
- [ ] Lógica UPDATE (actualizar tarea)
- [ ] Lógica DELETE (eliminar tarea)
- [ ] Respuesta de preguntas
- [ ] Documentación

**Descripción de lo que hizo:**
```
Escriba aquí qué tareas específicas realizó
```

---

## Evidencias de Aprendizaje

### ✅ Código Fuente con Repositorio
- [ ] El código está disponible en GitHub/GitLab/BitBucket
- [ ] El repositorio tiene un README.md
- [ ] El repositorio contiene todos los archivos
- [ ] El .gitignore está configurado correctamente
- [ ] Los commits tienen mensajes descriptivos

**URL del Repositorio:** _______________________________

**Instrucciones para clonar:**
```bash
git clone [URL]
cd crud
# Abrir index.html en un navegador
```

---

### ✅ Respuesta de Preguntas

#### PARTE 1: Conceptos Fundamentales

**Pregunta 1.1:** ¿Qué método HTTP usarían para crear una tarea?
- [ ] GET
- [x] POST
- [ ] PUT
- [ ] DELETE

**Pregunta 1.2:** ¿Qué método HTTP usarían para listar tareas?
- [x] GET
- [ ] POST
- [ ] PUT
- [ ] DELETE

**Pregunta 1.3:** ¿Qué método HTTP usarían para actualizar una tarea?
- [ ] GET
- [ ] POST
- [x] PUT o PATCH
- [ ] DELETE

**Pregunta 1.4:** ¿Qué método HTTP usarían para eliminar una tarea?
- [ ] GET
- [ ] POST
- [ ] PUT
- [x] DELETE

---

**Pregunta 2:** ¿Qué información necesitarían enviar al servidor para actualizar o eliminar una tarea?

**Respuesta:**

Para **ELIMINAR**: Solo necesita el ID de la tarea (se envía en la URL)
```
DELETE /todos/15
```

Para **ACTUALIZAR**: El ID (en la URL) y los datos nuevos (en el body)
```
PUT /todos/15
{
  "title": "Nueva descripción",
  "completed": false
}
```

---

**Pregunta 3:** ¿En qué momento debe actualizarse el DOM?

**Respuesta:**

El DOM debe actualizarse DESPUÉS de recibir la respuesta exitosa del servidor. El flujo es:

1. Usuario realiza acción
2. Se envía solicitud al servidor
3. Servidor procesa y responde
4. **AQUÍ se actualiza el DOM**
5. Usuario ve los cambios

---

#### PARTE 2: Implementación

**Pregunta 2.1:** ¿En qué momento se transforman los datos JSON en elementos HTML?

**Respuesta:**

Se transforman en el método `getTasks()` cuando iteramos sobre el array con `forEach()` y creamos elementos HTML con `createElement()`.

```javascript
data.slice(0, 5).forEach(task => {
    const li = document.createElement("li");  // ← Crear elemento
    li.innerHTML = `<span>${task.title}</span>`; // ← Transformar JSON
    taskList.appendChild(li);                  // ← Agregar al DOM
});
```

---

**Pregunta 2.2:** ¿Qué ocurre primero: se actualiza el DOM o se envía la solicitud al servidor?

**Respuesta:**

Primero se envía la solicitud al servidor. Esperamos con `await` la respuesta antes de actualizar el DOM.

```javascript
// 1. Se envía al servidor
const response = await fetch(API, {
    method: "POST",
    body: JSON.stringify(newTask)
});

// 2. Se recibe respuesta
const data = await response.json();

// 3. DESPUÉS se actualiza el DOM
await getTasks();
```

---

**Pregunta 2.3:** ¿Por qué es importante el id en la operación DELETE?

**Respuesta:**

Porque el ID es el identificador único de cada tarea. Sin él, el servidor no sabría cuál tarea eliminar. Evita ambigüedad si hay múltiples tareas con el mismo nombre.

---

**Pregunta 2.4:** ¿Qué diferencia existe entre modificar un dato en el DOM y modificarlo en el servidor?

**Respuesta:**

| Aspecto | DOM | Servidor |
|--------|-----|----------|
| Duración | Temporal | Permanente |
| Persistencia | Se pierde al recargar | Se guarda en BD |
| Visibilidad | Solo navegador actual | Todos los navegadores |
| Sincronización | Sin sincronizar | Sincronizado |

Ejemplo:
```javascript
// ❌ Solo DOM: cambio temporal
li.textContent = "Modificado"; // Se ve pero desaparece al recargar

// ✅ Servidor: cambio permanente
await fetch(`/todos/${id}`, { method: "PUT", body: ... });
// Se guarda y persiste
```

---

#### PARTE 3: Ciclo Completo

**Pregunta 3.1:** Elabore un esquema donde represente:

**Diagrama del ciclo CRUD:**

```
┌─ ACCIÓN DEL USUARIO
│  └─ Clic en botón
│
├─ EVENTO CAPTURADO
│  └─ addEventListener() ejecuta función
│
├─ SOLICITUD HTTP
│  └─ fetch() envía GET/POST/PUT/DELETE
│
├─ RESPUESTA DEL SERVIDOR
│  └─ response.json() convierte a datos
│
└─ ACTUALIZACIÓN DEL DOM
   └─ Nuevos elementos HTML aparecen
```

---

## Reflexión Final

### Pregunta: ¿Qué operación les resultó más sencilla?

**Respuesta:**

READ (Listar tareas) por:
- Solo requiere una petición GET
- No necesita entrada del usuario en tiempo de ejecución
- Se ejecuta automáticamente
- No hay confirmaciones necesarias

---

### Pregunta: ¿Cuál fue la más compleja y por qué?

**Respuesta:**

UPDATE (Actualizar) por:
- Requiere obtener el ID
- Necesita validación de entrada
- Combina interacción del usuario + comunicación con servidor
- Necesita recargar la lista completa después

---

### Pregunta: ¿En qué parte del ciclo sintieron mayor dificultad?

**Respuesta:**

En la comunicación con la API porque:
- Entender la estructura de peticiones HTTP
- Usar fetch() correctamente con diferentes métodos
- Saber qué headers incluir
- Convertir datos entre JSON y objetos JavaScript

---

## Conclusiones Importantes

✅ Un CRUD es un ciclo completo, no código aislado
✅ Cada paso depende del anterior
✅ La comunicación API + manipulación DOM son fundamentales
✅ El id es crítico para identificar recursos
✅ Siempre esperar la respuesta del servidor ANTES de actualizar

---

## Autoevaluación

Responda honestamente: ¿Puedo explicar claramente...?

- [ ] El flujo completo de un READ
- [ ] El flujo completo de un CREATE
- [ ] El flujo completo de un UPDATE
- [ ] El flujo completo de un DELETE
- [ ] Por qué se necesita el id
- [ ] La diferencia entre modificar DOM y servidor
- [ ] Cuándo se transforma JSON a HTML
- [ ] Qué es un método HTTP y para qué sirve

Si respondió "No" a alguno, revise ese tema específico.

---

## Notas Adicionales

### Lo que aprendimos:
```
- Vanilla JavaScript sin frameworks
- API RESTful y métodos HTTP
- Asincronía con fetch() y async/await
- Manipulación del DOM
- Manejo de eventos
- Transformación de JSON
- Gestión de errores
```

### Próximos pasos:
```
- Agregar validaciones más robustas
- Usar un framework (React, Vue, Angular)
- Implementar autenticación
- Usar una base de datos real
- Deploy a producción
```

---

**Fecha de Finalización:** _______________________________

**Firma del Instructor:** _______________________________ 

**Firma del Equipo:** _______________________________
