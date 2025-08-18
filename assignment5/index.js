const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

document.addEventListener("DOMContentLoaded", loadTasks);
addTaskBtn.addEventListener("click", addTask);

function loadTasks() {
  const tasks = getTasksFromStorage();
  renderTasks(tasks);
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    alert("Please enter a task");
    return;
  }
  const tasks = getTasksFromStorage();
  tasks.push({ text, done: false });
  saveTasksToStorage(tasks);
  taskInput.value = "";
  renderTasks(tasks);
}

function markTaskDone(index) {
  const tasks = getTasksFromStorage();
  tasks[index].done = !tasks[index].done;
  saveTasksToStorage(tasks);
  renderTasks(tasks);
}

function deleteTask(index) {
  const tasks = getTasksFromStorage();
  tasks.splice(index, 1);
  saveTasksToStorage(tasks);
  renderTasks(tasks);
}

function renderTasks(tasks) {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const taskText = document.createElement("span");
    taskText.textContent = task.text;

    const btnContainer = document.createElement("div");
    btnContainer.classList.add("actionBtns");

    const doneBtn = document.createElement("button");
    doneBtn.innerHTML = '<i class="fa fa-check"></i>';
    doneBtn.classList.add("doneBtn");
    doneBtn.addEventListener("click", () => markTaskDone(index));

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = '<i class="fa fa-trash"></i>';
    deleteBtn.classList.add("deleteBtn");
    deleteBtn.addEventListener("click", () => deleteTask(index));

    btnContainer.appendChild(doneBtn);
    btnContainer.appendChild(deleteBtn);

    li.appendChild(taskText);
    li.appendChild(btnContainer);
    taskList.appendChild(li);
  });
}

function getTasksFromStorage() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasksToStorage(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
