let tareas = [];

const txtTarea = document.getElementById("txtTarea");
const prioridad = document.getElementById("prioridad");
const btnAgregar = document.getElementById("btnAgregar");
const listTareas = document.getElementById("listaTareas");
const contador = document.getElementById("contador");

btnAgregar.addEventListener("click", agregarTarea);

function agregarTarea(){
    const nombreTarea = txtTarea.value.trim();
    const prioridadTarea = prioridad.value;
    if(nombreTarea == "" || prioridadTarea == ""){
        Swal.fire({
            icon: "warning",
            title: "Campos incompletos",
            text: "Debes escribir una tarea y seleccionar una prioridad.",
            confirmButtonText: 'Aceptar'
        });
        return
    }
    const tarea = {
        nomre: nombreTarea,
        prioridad: prioridadTarea,
    };
    tareas.push(tarea);

    mostrarTareas();
    limpiarFormulario();

    Swal.fire({
        icon: "success",
        title: "Tarea agregada",
        text: "La tarea se agregó correctamente.",
        confirmButtonText: "Aceptar"
    });
}

function mostrarTareas(){
    listaTareas.innerHTML = "";

    contador.textContent = tareas.length

    tareas.forEach(function(tarea, index){
        listaTareas.innerHTML += `
        <article class="bg-light rounded-2 p-2 d-flex justify-content-between aling-items-center">
            <div>
                <h5 class="mb-1">${tarea.nomre}</h5>
                <p class="mb.0 text-muted">Prioridad: ${tarea.prioridad}</p>
            </div>
            <div>
                <button class="btn btn-danger btn-sm" onclick="eliminarTarea(${index})">
                    Eliminar
                </button>
            </div>
        </article>`;
    });
}

function eliminarTarea(index){
    tareas.splice(index, 1);

    mostrarTareas();

    Swal.fire({
        icon: "success",
        title: "Tarea eliminada",
        text: "La tarea se eliminó correctamente.",
        confirmButtonText: "Aceptar"
    });
}

btnEliminar.addEventListener("click", eliminarTarea);

function limpiarFormulario(){
    txtTarea.value = "";
    prioridad.value = "";
    txtTarea.focus();
}
