// main.js content
let token = null;
let currentPage = 1;

// Base URL for backend API
const baseURL = "http://localhost:5000/api";

// -------- AUTHENTICATION --------
async function register() {
    const username = document.getElementById("reg-username").value;
    const password = document.getElementById("reg-password").value;

    const res = await fetch(`${baseURL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    alert(data.message || data.error);
}

async function login() {
    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;

    const res = await fetch(`${baseURL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if (data.token) {
        token = data.token;
        localStorage.setItem("token", token);
        window.location.href = "tasks.html";
    } else {
        alert(data.message);
    }
}

// -------- TASK MANAGEMENT --------
async function createTask() {
    const title = document.getElementById("task-title").value;
    const description = document.getElementById("task-desc").value;
    const dueDate = document.getElementById("task-due").value;
    const priority = document.getElementById("task-priority").value;

    await fetch(`${baseURL}/tasks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({ title, description, dueDate, priority })
    });

    loadTasks();
}

async function loadTasks() {
    const res = await fetch(`${baseURL}/tasks?page=${currentPage}&limit=5`, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    });
    const data = await res.json();
    const list = document.getElementById("task-list");
    list.innerHTML = "";

    data.tasks.forEach(task => {
        const div = document.createElement("div");
        div.classList.add("task-card", task.priority.toLowerCase());
        if (task.status === "Completed") div.classList.add("completed");

        div.innerHTML = `
            <h4>${task.title}</h4>
            <p>${task.description}</p>
            <p>Due: ${new Date(task.dueDate).toLocaleDateString()}</p>
            <p>Status: ${task.status}</p>
            <p>Priority: ${task.priority}</p>
            <button onclick="updateStatus('${task._id}')">Toggle Status</button>
            <button onclick="deleteTask('${task._id}')">Delete</button>
        `;
        list.appendChild(div);
    });
}

async function updateStatus(id) {
    const res = await fetch(`${baseURL}/tasks/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({ status: "Completed" })
    });
    loadTasks();
}

async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) return;
    await fetch(`${baseURL}/tasks/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });
    loadTasks();
}

function prevPage() {
    if (currentPage > 1) currentPage--;
    loadTasks();
}

function nextPage() {
    currentPage++;
    loadTasks();
}

// Load tasks on page load
if (window.location.pathname.includes("tasks.html")) {
    document.addEventListener("DOMContentLoaded", loadTasks);
}
