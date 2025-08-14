function addTask() {
  //obetener valor tarea
  let newTextTask = document.getElementById("newTask").value;

  //validar value no vacio
  if (newTextTask === " ") {
    alert("please add a task");
    return;
  }

  //crear element en la lista
  let newTask = document.createElement("li");

  newTask.textContent = newTextTask + " ";

  //crear btn eliminar
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.onclick = function () {
    newTask.remove();
  };

  //add btn eliminar a la lista
  newTask.appendChild(deleteBtn);

  //add elemento/tarea a la lista
  document.getElementById("tasksList").appendChild(newTask);

  //limpara el cuadro de texto del cuadro d la tarea
  document.getElementById("newTask").value = " ";
}
