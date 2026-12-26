
let input = document.querySelector("#todo-input");
let addBtn = document.querySelector("#add-btn");
let todoList = document.querySelector("#todo-list");

let totalCount = document.querySelector("#total-count");
let pendingCount = document.querySelector("#pending-count");
let completedCount = document.querySelector("#completed-count");

let tabs = document.querySelectorAll(".tab");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function updateStats() {
    totalCount.textContent = tasks.length;

    pendingCount.textContent =
        tasks.filter(task => !task.completed).length;

    completedCount.textContent =
        tasks.filter(task => task.completed).length;
}


function displayTasks() {

    todoList.innerHTML = "";

    
    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    
    if (filteredTasks.length === 0) {
        let li = document.createElement("li");
        li.classList.add("empty-message");

        li.textContent = "No tasks found!";

        todoList.appendChild(li);
    }

    filteredTasks.forEach(task => {

        let li = document.createElement("li");

        
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        
        let span = document.createElement("span");
        span.textContent = task.text;
        span.classList.add("task-text");

        if (task.completed) {
            span.classList.add("completed");
        }

      
        checkbox.addEventListener("change", () => {

            task.completed = checkbox.checked;

            saveTasks();
            displayTasks();
            updateStats();

        });

        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("del");

        deleteBtn.addEventListener("click", () => {

            tasks = tasks.filter(t => t.id !== task.id);

            saveTasks();
            displayTasks();
            updateStats();

        });

        li.append(checkbox, span, deleteBtn);

        todoList.appendChild(li);

    });

}

// Add task
function addTask() {

    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    input.value = "";

    displayTasks();
    updateStats();

    input.focus();
}

// Add button
addBtn.addEventListener("click", addTask);

// Enter key
input.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        addTask();
    }

});

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        currentFilter = tab.dataset.filter;

        tabs.forEach(t => t.classList.remove("active"));

        tab.classList.add("active");

        displayTasks();

    });

});

displayTasks();
updateStats();
