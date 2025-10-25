const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const totalCount = document.getElementById("totalCount");
const pendingCount = document.getElementById("pendingCount");
const doneCount = document.getElementById("doneCount");
const clearAllBtn = document.getElementById("clearAllBtn");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const showAllBtn = document.getElementById("showAllBtn");
const feedbackBtn = document.getElementById("feedbackBtn");
const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let darkMode = localStorage.getItem("darkMode") === "true";

if (darkMode) document.body.classList.add("dark");
updateThemeIcon();

function updateThemeIcon() {
  themeToggle.textContent = darkMode ? "☀️" : "🌙";
}

themeToggle.addEventListener("click", () => {
  darkMode = !darkMode;
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", darkMode);
  updateThemeIcon();
});

feedbackBtn.addEventListener("click", () => {
  window.open("https://docs.google.com/forms/d/e/1FAIpQLSeVQjjcgLHVyiE7C9E53LQIPuxc4eYuszSSNAhcF38PBCGfuQ/viewform?usp=publish-editor", "_blank");
});

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
  totalCount.textContent = tasks.length;
  pendingCount.textContent = tasks.filter(t => !t.completed).length;
  doneCount.textContent = tasks.filter(t => t.completed).length;
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const infoDiv = document.createElement("div");
    infoDiv.classList.add("task-info");

    const span = document.createElement("span");
    span.textContent = task.text;

    const date = document.createElement("small");
    date.classList.add("task-date");
    date.textContent = task.due ? `Due: ${task.due}` : "No due date";

    infoDiv.append(span, date);

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✅";
    completeBtn.onclick = () => toggleComplete(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.onclick = () => deleteTask(index);

    li.append(infoDiv, completeBtn, deleteBtn);
    taskList.appendChild(li);
  });

  updateStats();
}

function addTask() {
  const text = taskInput.value.trim();
  const due = dueDate.value;
  if (text === "") return;
  tasks.push({ text, due, completed: false });
  taskInput.value = "";
  dueDate.value = "";
  saveTasks();
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function clearCompleted() {
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  renderTasks();
}

function clearAll() {
  tasks = [];
  saveTasks();
  renderTasks();
}

addTaskBtn.addEventListener("click", addTask);
clearCompletedBtn.addEventListener("click", clearCompleted);
clearAllBtn.addEventListener("click", clearAll);
showAllBtn.addEventListener("click", renderTasks);

renderTasks();
