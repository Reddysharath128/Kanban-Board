let tasks = JSON.parse(localStorage.getItem("kanbanTasks")) || [];

function saveTasks() {
  localStorage.setItem("kanbanTasks", JSON.stringify(tasks));
}

function renderTasks() {
  document.querySelectorAll(".task-list").forEach(list => list.innerHTML = "");

  tasks.forEach((task, index) => {
    const taskEl = document.createElement("div");
    taskEl.className = "task";
    taskEl.draggable = true;
    taskEl.innerHTML = `
      <span>${task.text}</span>
      <button onclick="deleteTask(${index})">✖</button>
    `;

    taskEl.addEventListener("dragstart", () => {
      taskEl.classList.add("dragging");
      taskEl.dataset.index = index;
    });

    document.getElementById(task.status).appendChild(taskEl);
  });

  saveTasks();
}

function addTask(status) {
  const text = prompt("Enter task:");
  if (!text) return;

  tasks.push({ text, status });
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

document.querySelectorAll(".task-list").forEach(list => {
  list.addEventListener("dragover", e => {
    e.preventDefault();
    list.classList.add("drag-over");
  });

  list.addEventListener("dragleave", () => {
    list.classList.remove("drag-over");
  });

  list.addEventListener("drop", e => {
    e.preventDefault();
    list.classList.remove("drag-over");

    const dragging = document.querySelector(".dragging");
    const index = dragging.dataset.index;

    tasks[index].status = list.id;
    renderTasks();
  });
});

renderTasks();
