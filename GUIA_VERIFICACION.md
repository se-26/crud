# 🚀 Guía Rápida de Verificación

## Paso 1: Verificar que todo funcione

### Abre el proyecto
1. Navega a `d:\adso\3315656\crud\`
2. Haz doble clic en **index.html**
3. Debería abrirse en tu navegador

### Verifica que cargue correctamente
```
✅ Se debe ver:
   - Título "📝 Gestor de Tareas"
   - Un campo de texto para escribir tareas
   - Un botón "Guardar Tarea"
   - Una lista con 5 tareas cargadas
   - Cada tarea con botones "Editar" y "Eliminar"
```

---

## Paso 2: Prueba cada operación

### 1️⃣ READ - Verificar que se cargan las tareas

**Acciones:**
- Abre el navegador
- Ve a la consola (F12)

**Resultado esperado:**
```
✅ Tareas obtenidas: [Array(250)]
   - Se ven 5 tareas en la lista
   - Cada tarea tiene título, botón Editar y botón Eliminar
```

---

### 2️⃣ CREATE - Crear una nueva tarea

**Acciones:**
1. En el input escribe: "Mi primera tarea de prueba"
2. Haz clic en "Guardar Tarea"
3. Mira la consola

**Resultado esperado:**
```
✅ Tarea creada: {id: 101, title: "Mi primera tarea de prueba", ...}
✅ Pop-up: "Tarea creada correctamente"
✅ La lista se recarga
✅ En la consola ves: ✅ Tarea creada: {...}
```

---

### 3️⃣ UPDATE - Actualizar una tarea

**Acciones:**
1. Haz clic en el botón "✏️ Editar" de cualquier tarea
2. Escribe el nuevo nombre: "Tarea actualizada"
3. Mira la consola

**Resultado esperado:**
```
✅ Tarea 1 actualizada: {id: 1, title: "Tarea actualizada", ...}
✅ Pop-up: "Tarea actualizada correctamente"
✅ La lista se recarga con los cambios
✅ En la consola ves: ✅ Tarea 1 actualizada: {...}
```

---

### 4️⃣ DELETE - Eliminar una tarea

**Acciones:**
1. Haz clic en el botón "🗑️ Eliminar" de cualquier tarea
2. Confirma el diálogo que aparece
3. Mira la consola

**Resultado esperado:**
```
✅ Tarea 5 eliminada
✅ Pop-up: "Tarea eliminada correctamente"
✅ La lista se recarga sin esa tarea
✅ En la consola ves: ✅ Tarea 5 eliminada
```

---

## Paso 3: Verificar en la consola (F12)

### Abre Developer Tools
- **Windows/Linux**: Presiona `F12`
- **Mac**: Presiona `Cmd + Option + I`

### Ve a la pestaña "Console"

Deberías ver logs como estos:
```javascript
✅ Tareas obtenidas: Array(250)
✅ Tarea creada: {id: 101, title: "...", completed: false}
✅ Tarea 1 actualizada: {id: 1, title: "...", completed: false}
✅ Tarea 5 eliminada
```

### Si ves ❌ errores
1. Abre el mensaje de error
2. Consulta la sección "Solución de Problemas" abajo

---

## Paso 4: Verificar la pestaña Network

1. Abre Developer Tools (F12)
2. Ve a la pestaña **Network**
3. Realiza una acción (crear, editar, eliminar)

**Resultado esperado:**
```
Verás solicitudes como:
✅ GET /todos - Status 200
✅ POST /todos - Status 201 o 200
✅ PUT /todos/5 - Status 200
✅ DELETE /todos/5 - Status 200
```

---

## Paso 5: Verifica la estructura HTML (Elements)

1. Abre Developer Tools (F12)
2. Ve a la pestaña **Elements**
3. Inspecciona el elemento `#taskList`

**Resultado esperado:**
```html
<ul id="taskList" class="task-list">
    <li>
        <span>Dolor Minima Maxime</span>
        <div class="botones">
            <button class="editar">✏️ Editar</button>
            <button class="eliminar">🗑️ Eliminar</button>
        </div>
    </li>
    <!-- Más tareas... -->
</ul>
```

---

## Paso 6: Verifica que respondiste todas las preguntas

Abre estos archivos y verifica que tengan respuestas:

- [ ] **RESPUESTAS.md** - Todas las preguntas respondidas
- [ ] **PARTICIPACION_EQUIPO.md** - Información del equipo completada
- [ ] **app.js** - Tiene comentarios explicativos en cada operación

---

## ✅ Checklist de Verificación

### Funcionalidad
- [ ] Al cargar la página aparecen 5 tareas
- [ ] Puedo crear una tarea nueva
- [ ] Puedo editar una tarea existente
- [ ] Puedo eliminar una tarea
- [ ] Los cambios se reflejan inmediatamente en la UI
- [ ] Aparecen mensajes de éxito/error

### Técnico
- [ ] Los datos vienen de https://jsonplaceholder.typicode.com/todos
- [ ] La consola muestra logs con ✅ y ❌
- [ ] En Network veo las solicitudes HTTP correctas
- [ ] No hay errores en la consola
- [ ] Los estilos se ven correctamente

### Documentación
- [ ] index.html tiene estructura HTML completa
- [ ] app.js tiene comentarios en cada función
- [ ] style.css tiene estilos responsivos
- [ ] README.md tiene instrucciones claras
- [ ] RESPUESTAS.md responde todas las preguntas
- [ ] GUIA_CICLO_CRUD.md explica el ciclo
- [ ] PARTICIPACION_EQUIPO.md registra al equipo

---

## 🐛 Solución de Problemas

### Las tareas no cargan
```
❌ Problema: Página en blanco o lista vacía

✅ Soluciones:
1. Abre la consola (F12) y busca errores
2. Verifica que tengas conexión a internet
3. Actualiza la página (Ctrl+F5)
4. JSONPlaceholder podría estar caído (rara vez)
5. Si ves CORS error: es normal con APIs públicas
```

### Los botones no funcionan
```
❌ Problema: No pasa nada al hacer clic

✅ Soluciones:
1. Verifica que app.js esté en la misma carpeta que index.html
2. Abre la consola (F12) y busca errores
3. En la pestaña Sources, verifica que app.js esté cargado
4. Actualiza el navegador (Ctrl+F5)
```

### Los estilos se ven mal
```
❌ Problema: Interfaz sin colores o desordenada

✅ Soluciones:
1. Verifica que style.css esté en la misma carpeta
2. Actualiza con Ctrl+F5 para limpiar caché
3. En Developer Tools, verifica que style.css esté cargado
4. Si el logo no se ve bien, es problema de fuente
```

### Error CORS en la consola
```
❌ Problema: "Cross-Origin Request Blocked"

✅ Explicación:
- Es normal con JSONPlaceholder
- La API permite CORS para uso educativo
- Funciona correctamente a pesar del error
- Los datos se cargan normalmente
```

### Los datos desaparecen al recargar
```
❌ Problema: Cambios no persisten

✅ Explicación:
- JSONPlaceholder es una API de prueba
- Los cambios son temporales por diseño
- Para persistencia real necesitas:
  - Un backend propio
  - Una base de datos
  - O usar Local Storage
```

---

## 📝 Notas Importantes

### Sobre la API
- **JSONPlaceholder** simula una API real
- Es completamente gratuita
- No requiere autenticación
- Perfecta para aprendizaje
- Los cambios son temporales

### Sobre el código
- Está completamente comentado
- Sigue estándares modernos (ES6+)
- Sin dependencias externas
- Funciona en todos los navegadores modernos

### Sobre la documentación
- Todo está en Markdown
- Abre cualquier archivo .md en el editor
- Puedes generar PDF si lo necesitas

---

## 🎓 Verificación de Aprendizaje

Deberías poder responder:

1. ✅ ¿Qué método HTTP se usa para listar? **GET**
2. ✅ ¿Qué método HTTP se usa para crear? **POST**
3. ✅ ¿Qué método HTTP se usa para actualizar? **PUT**
4. ✅ ¿Qué método HTTP se usa para eliminar? **DELETE**
5. ✅ ¿Por qué es importante el ID? **Identifica único recurso**
6. ✅ ¿Cuándo se actualiza el DOM? **Después de respuesta servidor**
7. ✅ ¿Diferencia DOM vs servidor? **DOM es temporal, servidor permanente**

Si respondiste correctamente las 7, ¡has dominado los conceptos del CRUD! 🎉

---

## 📞 Próximos Pasos

Si todo funciona correctamente:

1. **Agrega mejoras:**
   - Validación de entrada más robusta
   - Búsqueda/filtro de tareas
   - Marcar como completada
   - Local Storage para persistencia

2. **Aprende más:**
   - Usa un framework (React, Vue, Angular)
   - Crea tu propio backend (Node.js, Python, Java)
   - Usa una base de datos real (MongoDB, PostgreSQL)
   - Deploy a producción

3. **Documenta:**
   - Crea un repositorio en GitHub
   - Escribe un README profesional
   - Haz commits con mensajes descriptivos
   - Crea un .gitignore

---

**¡Felicidades por completar el proyecto CRUD!** 🎉

Has aprendido los fundamentos de cómo funcionan las aplicaciones web modernas.
