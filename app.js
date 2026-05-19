// =========================
// GESTOR DE TAREAS - CRUD
// =========================

// Elementos del DOM
const formularioTarea = document.getElementById("taskForm");
const inputTarea = document.getElementById("taskInput");
const listaElemento = document.getElementById("taskList");

// Almacenamiento de tareas en el navegador
const CLAVE_ALMACENAMIENTO = "tareas_crud";

// =========================
// READ - OBTENER TAREAS
// =========================
/*
¿En qué momento se transforman los datos JSON en elementos HTML?
RESPUESTA: Cuando iteramos sobre el array con forEach() y creamos elementos <li> 
con createElement(), y luego los agregamos al DOM con appendChild().
*/

function obtenerTareas() {
    try {
        // Obtener tareas del localStorage
        const tareaGuardada = localStorage.getItem(CLAVE_ALMACENAMIENTO);
        let tareas = [];

        if (tareaGuardada) {
            tareas = JSON.parse(tareaGuardada);
            console.log("✓ Tareas obtenidas del almacenamiento:", tareas);
        } else {
            // Tareas de ejemplo iniciales en español
            tareas = [
                { id: 1, titulo: "Estudiar JavaScript" },
                { id: 2, titulo: "Hacer los ejercicios CRUD" },
                { id: 3, titulo: "Revisar la consola del navegador" },
                { id: 4, titulo: "Entender el ciclo de vida de datos" },
                { id: 5, titulo: "Completar la actividad" }
            ];
            guardarTareas(tareas);
            console.log("✓ Tareas iniciales cargadas:", tareas);
        }

        // Limpiar lista anterior
        listaElemento.innerHTML = "";

        // Mostrar cada tarea en el HTML
        tareas.forEach(tarea => {
            crearElementoTarea(tarea.id, tarea.titulo);
        });

    } catch (error) {
        console.error("✗ Error al obtener tareas:", error);
        listaElemento.innerHTML = '<li class="empty">Error al cargar las tareas</li>';
    }
}

// Crear elemento de tarea en el DOM
function crearElementoTarea(id, titulo) {
    const li = document.createElement("li");
    
    li.innerHTML = `
        <span>${titulo}</span>
        <div class="actions">
            <button class="btn-edit" onclick="abrirPromptEditar(${id})">Editar</button>
            <button class="btn-delete" onclick="eliminarTarea(${id})">Eliminar</button>
        </div>
    `;
    
    listaElemento.appendChild(li);
}

// Guardar tareas en localStorage
function guardarTareas(tareas) {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(tareas));
}

// Cargar tareas al abrir la página
obtenerTareas();


// =========================
// CREATE - CREAR TAREA
// =========================
/*
¿Qué ocurre primero: actualizar el DOM o enviar la solicitud al servidor?
RESPUESTA: Primero agregamos la tarea al almacenamiento local (simulando servidor),
luego actualizamos el DOM llamando a obtenerTareas() para mostrar todos los cambios.
*/

formularioTarea.addEventListener("submit", async (e) => {
    e.preventDefault();

    const titulo = inputTarea.value.trim();

    if (!titulo) {
        alert("Por favor escribe una tarea");
        return;
    }

    try {
        // Obtener tareas actuales
        const tareaGuardada = localStorage.getItem(CLAVE_ALMACENAMIENTO);
        let tareas = tareaGuardada ? JSON.parse(tareaGuardada) : [];

        // Crear nueva tarea con ID único
        const nuevoId = Math.max(...tareas.map(t => t.id), 0) + 1;
        const nuevaTarea = {
            id: nuevoId,
            titulo: titulo
        };

        // Agregar a la lista
        tareas.push(nuevaTarea);

        // Guardar en almacenamiento (simulando envío a servidor)
        guardarTareas(tareas);
        console.log("✓ Tarea creada:", nuevaTarea);

        // Limpiar input
        inputTarea.value = "";

        // Actualizar la interfaz
        obtenerTareas();

        alert("¡Tarea creada exitosamente!");

    } catch (error) {
        console.error("✗ Error al crear tarea:", error);
        alert("Error al crear la tarea");
    }
});


// =========================
// UPDATE - EDITAR TAREA
// =========================
/*
¿Cuál es la diferencia entre cambiar datos en el DOM vs en el servidor?
RESPUESTA: 
- DOM: Los cambios son temporales, se pierden al recargar la página
- Almacenamiento (servidor): Los cambios son permanentes, persisten en localStorage
*/

function abrirPromptEditar(tareaId) {
    const nuevoTitulo = prompt("Escribe el nuevo nombre de la tarea:");

    if (nuevoTitulo === null || nuevoTitulo.trim() === "") {
        return;
    }

    editarTarea(tareaId, nuevoTitulo);
}

function editarTarea(tareaId, nuevoTitulo) {
    try {
        // Obtener tareas actuales
        const tareaGuardada = localStorage.getItem(CLAVE_ALMACENAMIENTO);
        let tareas = tareaGuardada ? JSON.parse(tareaGuardada) : [];

        // Encontrar la tarea a editar
        const tarea = tareas.find(t => t.id === tareaId);
        
        if (tarea) {
            // Guardar el título antiguo para comparación
            const tituloAntiguo = tarea.titulo;
            
            // Actualizar el título
            tarea.titulo = nuevoTitulo;
            
            // Guardar cambios
            guardarTareas(tareas);
            console.log(`✓ Tarea ${tareaId} actualizada de "${tituloAntiguo}" a "${nuevoTitulo}"`);

            // Actualizar la interfaz
            obtenerTareas();

            alert("¡Tarea actualizada exitosamente!");
        }

    } catch (error) {
        console.error("✗ Error al actualizar tarea:", error);
        alert("Error al actualizar la tarea");
    }
}


// =========================
// DELETE - ELIMINAR TAREA
// =========================
/*
¿Por qué es importante el ID en operaciones DELETE?
RESPUESTA: El ID identifica de forma única cuál tarea eliminar. Sin él, 
el servidor/almacenamiento no sabría cuál tarea remover.
*/

function eliminarTarea(tareaId) {
    const confirmar = confirm("¿Estás seguro de que quieres eliminar esta tarea?");

    if (!confirmar) {
        return;
    }

    try {
        // Obtener tareas actuales
        const tareaGuardada = localStorage.getItem(CLAVE_ALMACENAMIENTO);
        let tareas = tareaGuardada ? JSON.parse(tareaGuardada) : [];

        // Encontrar la tarea a eliminar
        const tareaAEliminar = tareas.find(t => t.id === tareaId);

        if (tareaAEliminar) {
            console.log("✓ Tarea eliminada:", tareaAEliminar);
        }

        // Filtrar la tarea (eliminarla)
        tareas = tareas.filter(t => t.id !== tareaId);

        // Guardar cambios
        guardarTareas(tareas);

        // Actualizar la interfaz
        obtenerTareas();

        alert("¡Tarea eliminada exitosamente!");

    } catch (error) {
        console.error("✗ Error al eliminar tarea:", error);
        alert("Error al eliminar la tarea");
    }
}
