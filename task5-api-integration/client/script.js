
const API = "http://localhost:5000/tasks";

async function loadTasks() {
  const res = await fetch(API);
  const data = await res.json();
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  data.forEach(t => {
    list.innerHTML += `<li>${t.title} <button onclick="deleteTask(${t.id})">X</button></li>`;
  });
}

async function addTask() {
  const title = document.getElementById("taskInput").value;
  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  loadTasks();
}

loadTasks();
