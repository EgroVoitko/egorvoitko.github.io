const list = document.getElementById('todo-list')
const itemCountSpan = document.getElementById('item-count')
const uncheckedCountSpan = document.getElementById('unchecked-count')

// Структура для зберігання справ
let todos = []

// Завантаження даних з LocalStorage при запуску
function loadTodos() {
    const savedTodos = localStorage.getItem('todos')
    if (savedTodos) {
        todos = JSON.parse(savedTodos)
        render(todos)
        updateCounter()
    }
}

// Збереження даних в LocalStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos))
}

function newTodo() {
    const text = prompt('Введіть нове завдання:')
    if (text) {
        const todo = {
            id: Date.now().toString(),
            text: text,
            checked: false
        }
        todos.push(todo)
        saveTodos()
        render(todos)
        updateCounter()
    }
}

function renderTodo(todo) {
    const checkedClass = todo.checked ? 'text-success text-decoration-line-through' : ''
    return `
        <li class="list-group-item">
            <input type="checkbox" class="form-check-input me-2" id="${todo.id}" 
                ${todo.checked ? 'checked' : ''} onclick="checkTodo('${todo.id}')" />
            <label for="${todo.id}"><span class="${checkedClass}">${todo.text}</span></label>
            <button class="btn btn-danger btn-sm float-end" onclick="deleteTodo('${todo.id}')">delete</button>
        </li>
    `
}

function render(todos) {
    const todoHTML = todos.map(todo => renderTodo(todo)).join('')
    list.innerHTML = todoHTML
}

function updateCounter() {
    itemCountSpan.textContent = todos.length
    const uncheckedCount = todos.filter(todo => !todo.checked).length
    uncheckedCountSpan.textContent = uncheckedCount
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id)
    saveTodos()
    render(todos)
    updateCounter()
}

function checkTodo(id) {
    const todo = todos.find(todo => todo.id === id)
    if (todo) {
        todo.checked = !todo.checked
        saveTodos()
        render(todos)
        updateCounter()
    }
}

// Завантаження даних при запуску сторінки
loadTodos()
