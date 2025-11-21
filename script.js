const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const search = document.getElementById("search");
const filters = document.querySelectorAll(".filter");
const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// ----------------- Render Tasks -----------------
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "completed") return task.completed;
        if (currentFilter === "pending") return !task.completed;
        return true;
    }).filter(task =>
        task.text.toLowerCase().includes(search.value.toLowerCase())
    );

    filteredTasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.className = `task ${task.completed ? "completed" : ""}`;

        li.innerHTML = `
            <span class="text" onclick="toggleTask(${index})">${task.text}</span>
            <div>
                <button class="edit" onclick="editTask(${index})">Edit</button>
                <button class="delete" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ----------------- Add Task -----------------
addBtn.onclick = () => {
    if (taskInput.value.trim() === "") return alert("Enter a task!");

    tasks.push({ text: taskInput.value, completed: false });
    taskInput.value = "";
    renderTasks();
};

// ----------------- Task Actions -----------------
function toggleTask(i) {
    tasks[i].completed = !tasks[i].completed;
    renderTasks();
}

function deleteTask(i) {
    tasks.splice(i, 1);
    renderTasks();
}

function editTask(i) {
    let newText = prompt("Edit task:", tasks[i].text);
    if (newText !== null) tasks[i].text = newText;
    renderTasks();
}

// ----------------- Filters -----------------
filters.forEach(btn => {
    btn.onclick = () => {
        document.querySelector(".filter.active").classList.remove("active");
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderTasks();
    };
});

// ----------------- Search -----------------
search.oninput = () => renderTasks();

// ----------------- Theme Toggle -----------------
themeToggle.onclick = () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
};

// Initial load
renderTasks();
