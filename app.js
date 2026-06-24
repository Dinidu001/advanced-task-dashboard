const taskInput = document.querySelector("#task-input");
const priorityInput = document.querySelector("#priority-input");
const addBtn = document.querySelector("#add-btn");
const clearAllBtn = document.querySelector("#clear-all-btn");
const pendingList = document.querySelector("#pending-list");
const totalCount = document.querySelector("#total-count");
const completedCount = document.querySelector("#completed-count");

let tasks = JSON.parse(localStorage.getItem("dashboard_tasks_v2")) || [];

document.querySelector("#date-string").innerHTML = new Date().toDateString() + " | Performance";

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    totalCount.innerHTML = total;
    completedCount.innerHTML = completed;
}

function saveToLocalStorage() {
    localStorage.setItem("dashboard_tasks_v2", JSON.stringify(tasks));
    updateStats();
}

function renderTasks() {
    pendingList.innerHTML = "";
    
    // Empty State Checking (කිසිම task එකක් නැත්නම්)
    if (tasks.length === 0) {
        pendingList.innerHTML = `<li class="empty-msg">🎉 All tasks completed! Great job.</li>`;
        updateStats();
        return;
    }

    // High Priority ඒවා උඩට එන විදිහට Sort කිරීම
    const priorityOrder = { high: 1, medium: 2, low: 3 };
    tasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        // Priority එක class එකක් විදිහට එකතු කරනවා (low, medium, high)
        li.className = `task-item ${task.priority} ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <span class="task-text">${task.text} <span class="priority-badge">${task.priority}</span></span>
            <div class="actions">
                <button class="action-btn done-btn" onclick="toggleTask(${index})">${task.completed ? 'Undo' : 'Done'}</button>
                <button class="action-btn delete-btn" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;
        
        pendingList.appendChild(li);
    });
    
    updateStats();
}

function addTask() {
    const taskText = taskInput.value.trim();
    const priorityValue = priorityInput.value;
    
    if(taskText === "") return;
    
    tasks.push({
        text: taskText,
        priority: priorityValue,
        completed: false
    });
    
    taskInput.value = "";
    saveToLocalStorage();
    renderTasks();
}

window.toggleTask = function(index) {
    tasks[index].completed = !tasks[index].completed;
    saveToLocalStorage();
    renderTasks();
}

window.deleteTask = function(index) {
    tasks.splice(index, 1);
    saveToLocalStorage();
    renderTasks();
}

// Clear All Functionality
clearAllBtn.addEventListener("click", () => {
    if(confirm("Are you sure you want to delete all tasks?")) {
        tasks = [];
        saveToLocalStorage();
        renderTasks();
    }
});

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (e) => {
    if(e.key === "Enter") addTask();
});

renderTasks();