const MSSV = "22123456";
const STORAGE_KEY = `tasks_${MSSV}`;
const isEven = parseInt(MSSV[MSSV.length - 1]) % 2 === 0;

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const form = document.getElementById("task-form");
const nameInput = document.getElementById("task-name");
const priorityInput = document.getElementById("priority");

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  document.querySelectorAll(".cell").forEach(c => c.querySelectorAll(".task").forEach(t => t.remove()));

  tasks.forEach(task => {
    const div = document.createElement("div");
    div.className = "task";
    div.textContent = task.name;

    if (task.name.length > 10) {
      div.style.color = isEven ? "red" : "blue";
    }

    document.getElementById(`p${task.priority}`).appendChild(div);
  });
}

form.addEventListener("submit", e => {
  e.preventDefault();

  tasks.push({
    name: nameInput.value,
    priority: priorityInput.value
  });

  save();
  render();
  form.reset();
});

render();
