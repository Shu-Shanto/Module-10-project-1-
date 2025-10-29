const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

const modal = document.getElementById("view-modal");
const viewText = document.getElementById("view-text");
const closeModal = document.querySelector(".close");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Display Todos items
function displayTodos() {
    todoList.innerHTML = "";
    todos.forEach((todo, index) => {
        const li = document.createElement("li");
        li.className = "todo-item";
        li.innerHTML = `
        <span class="todo-text ${todo.completed ? "completed" : ""}" onclick="toggleComplete(${index})">${todo.text}</span>
        <div class="actions">
            <button class="view-btn" onclick="viewTodo(${index})">
                <svg
                    xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
                >
                    <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                    <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />
                </svg>
            </button>
            <button class="edit-btn" onclick="editTodo(${index})">
                <svg
                    xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
                >
                    <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" />
                    <path d="M13.5 6.5l4 4" />
                </svg>

            </button>
            <button class="delete-btn" onclick="deleteTodo(${index})">
            <svg
                xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"
                fill="none" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
            >
                <path d="M4 7l16 0" />
                <path d="M10 11l0 6" />
                <path d="M14 11l0 6" />
                <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
            </svg>

            </button>
        </div>
        `;
        todoList.appendChild(li);
    });
}

// Add Todo
addBtn.addEventListener("click", () => {
    const text = todoInput.value.trim();
    if (text === "") return alert("Please enter a todo!");
    todos.push({ text, completed: false });
    todoInput.value = "";
    saveTodos();
    displayTodos();
});

// Mark Completed
function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    displayTodos();
}

// Delete Todo
function deleteTodo(index) {
    if (confirm("Are you sure you want to delete this todo?")) {
        todos.splice(index, 1);
        saveTodos();
        displayTodos();
    }
}

// Edit Todo
function editTodo(index) {
    const newText = prompt("Edit your todo:", todos[index].text);
    if (newText !== null && newText.trim() !== "") {
        todos[index].text = newText.trim();
        saveTodos();
        displayTodos();
    }
}

// View Single Todo
function viewTodo(index) {
    viewText.textContent = todos[index].text;
    modal.style.display = "block";
}

// Close Modal
closeModal.onclick = () => (modal.style.display = "none");
window.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
};

// Save to Local Storage
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Load on start
displayTodos();
