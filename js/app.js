// DOM Elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskState = document.getElementById("taskState");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tareas")) || [];

// Guardar en localStorage
function saveTasks() {
  localStorage.setItem("tareas", JSON.stringify(tasks));
}

// Renderizar tareas
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item";

    const row = document.createElement("div");
    row.className = "d-flex justify-content-between align-items-start";

    const info = document.createElement("div");

    // Título
    const title = document.createElement("h5");
    title.textContent = task.descripcion;

    // Select de estado
    const estadoSelect = document.createElement("select");
    estadoSelect.className = "form-select form-select-sm w-auto mb-2";
    ["creada", "en proceso", "terminada"].forEach((option) => {
      const opt = document.createElement("option");
      opt.value = option;
      opt.textContent = option.charAt(0).toUpperCase() + option.slice(1);
      if (option === task.estado) opt.selected = true;
      estadoSelect.appendChild(opt);
    });

    estadoSelect.addEventListener("change", () => {
      tasks[index].estado = estadoSelect.value;
      tasks[index].ultimaModificacion = new Date().toLocaleString();
      saveTasks();
      renderTasks();
    });

    // Fechas
    const creado = document.createElement("small");
    creado.className = "text-muted";
    creado.textContent = `Creada: ${task.fechaCreacion}`;

    const modificado = document.createElement("small");
    modificado.className = "text-muted d-block";
    modificado.textContent = `Última modificación: ${task.ultimaModificacion}`;

    info.appendChild(title);
    info.appendChild(estadoSelect);
    info.appendChild(creado);
    info.appendChild(modificado);

    // Botones
    const botones = document.createElement("div");

    const editBtn = document.createElement("button");
    editBtn.className = "btn btn-sm btn-warning me-2";
    editBtn.textContent = "Editar";
    editBtn.addEventListener("click", () => {
      const nuevaDescripcion = prompt("Editar descripción:", task.descripcion);
      if (nuevaDescripcion !== null && nuevaDescripcion.trim() !== "") {
        tasks[index].descripcion = nuevaDescripcion.trim();
        tasks[index].ultimaModificacion = new Date().toLocaleString();
        saveTasks();
        renderTasks();
      }
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-sm btn-danger";
    deleteBtn.textContent = "Borrar";
    deleteBtn.addEventListener("click", () => {
      Swal.fire({
        title: "¿Estás seguro?",
        text: "Esta acción no se puede deshacer.",
        icon: "warning",
        theme: "dark",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Sí, borrar",
        cancelButtonText: "Cancelar",
      }).then((result) => {
        if (result.isConfirmed) {
          tasks.splice(index, 1);
          saveTasks();
          renderTasks();

          Swal.fire({
            title: "Eliminada",
            text: "La tarea fue borrada.",
            icon: "success",
            theme: "dark",
            timer: 2000,
            showConfirmButton: false,
          });
        }
      });
    });

    botones.appendChild(editBtn);
    botones.appendChild(deleteBtn);

    row.appendChild(info);
    row.appendChild(botones);
    li.appendChild(row);
    taskList.appendChild(li);
  });
}

// Agregar nueva tarea
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const descripcion = taskInput.value.trim();
  const estado = taskState.value;

  if (!descripcion) return;

  const ahora = new Date().toLocaleString();

  const nuevaTarea = {
    descripcion,
    estado,
    fechaCreacion: ahora,
    ultimaModificacion: ahora,
  };

  tasks.push(nuevaTarea);
  saveTasks();
  renderTasks();
  taskForm.reset();

  //
  Swal.fire({
    title: "Tarea creada",
    text: "¡La tarea fue agregada exitosamente!",
    icon: "success",
    theme: "dark",
    timer: 2000,
    showConfirmButton: false,
  });
});

// Primera carga
renderTasks();
