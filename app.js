/* ============================================
   TaskFlow – Application Logic (app.js)
   ============================================ */

'use strict';

// ---- Auth Guard ----
const currentUser = sessionStorage.getItem('taskflow_user');
if (!currentUser) {
  window.location.href = 'index.html';
}

// ---- DOM References ----
const taskListEl     = document.getElementById('task-list');
const taskInputEl    = document.getElementById('task-input');
const taskPriorityEl = document.getElementById('task-priority');
const addTaskForm    = document.getElementById('add-task-form');
const taskErrorEl    = document.getElementById('task-error');
const emptyStateEl   = document.getElementById('empty-state');
const currentUserEl  = document.getElementById('current-user');
const logoutBtn      = document.getElementById('logout-btn');
const filterBtns     = document.querySelectorAll('.filter-btn');
const clearCompleted = document.getElementById('clear-completed');

const statTotal     = document.getElementById('stat-total');
const statPending   = document.getElementById('stat-pending');
const statCompleted = document.getElementById('stat-completed');

// ---- State ----
let tasks       = loadTasks();
let activeFilter = 'all';

// ---- Init ----
currentUserEl.textContent = currentUser;
render();

// ---- Storage ----
function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem('taskflow_tasks') || '[]');
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
}

// ---- CRUD ----
function addTask(text, priority) {
  const task = {
    id:        Date.now().toString(),
    text:      text.trim(),
    priority:  priority,
    completed: false,
    createdAt: new Date().toISOString(),
  };
  tasks.unshift(task);
  saveTasks();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
  }
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
}

function clearCompletedTasks() {
  tasks = tasks.filter(t => !t.completed);
  saveTasks();
}

// ---- Filtering ----
function getFilteredTasks() {
  if (activeFilter === 'pending')   return tasks.filter(t => !t.completed);
  if (activeFilter === 'completed') return tasks.filter(t =>  t.completed);
  return tasks;
}

// ---- Render ----
function render() {
  const filtered = getFilteredTasks();

  // Stats
  const total     = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending   = total - completed;
  statTotal.textContent     = total;
  statPending.textContent   = pending;
  statCompleted.textContent = completed;

  // Empty state
  emptyStateEl.hidden = filtered.length > 0;

  // Task list
  taskListEl.innerHTML = '';
  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item${task.completed ? ' completed' : ''}`;
    li.setAttribute('data-task-id', task.id);
    li.setAttribute('aria-label', `Task: ${task.text}, ${task.completed ? 'completed' : 'pending'}, priority ${task.priority}`);

    li.innerHTML = `
      <input
        type="checkbox"
        class="task-checkbox"
        id="chk-${task.id}"
        ${task.completed ? 'checked' : ''}
        aria-label="Mark '${escapeHtml(task.text)}' as ${task.completed ? 'incomplete' : 'complete'}"
      />
      <label for="chk-${task.id}" class="task-text">${escapeHtml(task.text)}</label>
      <span class="priority-badge priority-${task.priority}" aria-label="${task.priority} priority">${task.priority}</span>
      <button
        class="task-delete-btn"
        data-id="${task.id}"
        aria-label="Delete task: ${escapeHtml(task.text)}"
        title="Delete task"
      >✕</button>
    `;
    taskListEl.appendChild(li);
  });
}

// ---- Event Listeners ----

// Add task
addTaskForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const text = taskInputEl.value.trim();
  taskErrorEl.hidden = true;

  if (!text) {
    taskErrorEl.textContent = 'Please enter a task description.';
    taskErrorEl.hidden = false;
    taskInputEl.focus();
    return;
  }
  if (text.length < 2) {
    taskErrorEl.textContent = 'Task must be at least 2 characters.';
    taskErrorEl.hidden = false;
    return;
  }

  addTask(text, taskPriorityEl.value);
  taskInputEl.value = '';
  taskPriorityEl.value = 'medium';
  render();
  taskInputEl.focus();
});

// Toggle & delete via event delegation on list
taskListEl.addEventListener('click', function (e) {
  const deleteBtn = e.target.closest('.task-delete-btn');
  const checkbox  = e.target.closest('.task-checkbox');

  if (deleteBtn) {
    deleteTask(deleteBtn.dataset.id);
    render();
  } else if (checkbox) {
    const li = checkbox.closest('.task-item');
    toggleTask(li.dataset.taskId);
    render();
  }
});

// Filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener('click', function () {
    activeFilter = this.dataset.filter;
    filterBtns.forEach(b => {
      b.classList.toggle('active', b === this);
      b.setAttribute('aria-pressed', b === this ? 'true' : 'false');
    });
    render();
  });
});

// Clear completed
clearCompleted.addEventListener('click', function () {
  clearCompletedTasks();
  render();
});

// Logout
logoutBtn.addEventListener('click', function () {
  sessionStorage.removeItem('taskflow_user');
  window.location.href = 'index.html';
});

// ---- Helpers ----
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
