// Connects the page to the rules in todo.js. Tasks are saved in this browser only.
import { addTask, countLeft, deleteTask, parseSaved, toggleTask } from './todo.js';

// Staging and production share one web address, so each path keeps its own tasks.
const folder = new URL('.', location.href).pathname;
const KEY = `agentic-cicd-demo.tasks:${folder}`;
const form = document.querySelector('#add-form');
const input = document.querySelector('#new-task');
const message = document.querySelector('#message');
const list = document.querySelector('#tasks');
const summary = document.querySelector('#summary');

let tasks = parseSaved(localStorage.getItem(KEY));

function update(next) {
  tasks = next;
  localStorage.setItem(KEY, JSON.stringify(tasks));
  render();
}

function render() {
  list.replaceChildren(...tasks.map(row));
  const left = countLeft(tasks);
  summary.textContent =
    tasks.length === 0 ? 'Nothing to do yet. Add your first task.' : `${left} of ${tasks.length} left to do`;
}

function row(task) {
  const item = document.createElement('li');
  const label = document.createElement('label');
  const box = document.createElement('input');
  const text = document.createElement('span');
  const remove = document.createElement('button');

  box.type = 'checkbox';
  box.checked = task.done;
  box.addEventListener('change', () => {
    const index = tasks.findIndex((t) => t.id === task.id);
    update(toggleTask(tasks, task.id));
    list.children[index]?.querySelector('input').focus();
  });

  text.textContent = task.text; // textContent, so typed HTML is shown and never run

  remove.type = 'button';
  remove.textContent = 'Delete';
  remove.setAttribute('aria-label', `Delete ${task.text}`);
  remove.addEventListener('click', () => {
    update(deleteTask(tasks, task.id));
    input.focus();
  });

  label.append(box, text);
  item.append(label, remove);
  return item;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  try {
    update(addTask(tasks, input.value));
    input.value = '';
    message.textContent = '';
  } catch (error) {
    message.textContent = error.message;
  }
  input.focus();
});

document.querySelector('#staging-note').hidden = !folder.endsWith('/staging/');
render();
