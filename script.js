const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Add new todo item
function addTodo() {
  const task = todoInput.value.trim();
  if (!task) return;

  const li = document.createElement('li');
  li.textContent = task;

  // Toggle completed on click
  li.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // Create delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.className = 'delete-btn';
  delBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent toggling complete
    todoList.removeChild(li);
  });

  li.appendChild(delBtn);
  todoList.appendChild(li);
  todoInput.value = '';
  todoInput.focus();
}

addBtn.addEventListener('click', addTodo);

// Also add task when pressing Enter key
todoInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTodo();
  }
});