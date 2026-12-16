import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MAX_LENGTH, addTask, countLeft, deleteTask, parseSaved, toggleTask } from '../site/todo.js';

const milk = { id: '1', text: 'Buy milk', done: false };
const bins = { id: '2', text: 'Take bins out', done: true };

test('adds a task to the end, not done', () => {
  assert.deepEqual(addTask([bins], 'Buy milk', '1'), [bins, milk]);
});

test('removes spaces around a new task', () => {
  assert.equal(addTask([], '  Buy milk  ')[0].text, 'Buy milk');
});

test('refuses an empty task', () => {
  assert.throws(() => addTask([], '   '), /type a task/);
});

test('accepts the longest allowed task and refuses a longer one', () => {
  assert.equal(addTask([], 'a'.repeat(MAX_LENGTH)).length, 1);
  assert.throws(() => addTask([], 'a'.repeat(MAX_LENGTH + 1)), /under/);
});

test('gives tasks with the same text different ids', () => {
  const tasks = addTask(addTask([], 'Same'), 'Same');
  assert.notEqual(tasks[0].id, tasks[1].id);
});

test('ticks a task off and back on, leaving the others alone', () => {
  const ticked = toggleTask([milk, bins], '1');
  assert.deepEqual(ticked, [{ ...milk, done: true }, bins]);
  assert.deepEqual(toggleTask(ticked, '1'), [milk, bins]);
});

test('deletes only the chosen task', () => {
  assert.deepEqual(deleteTask([milk, bins], '1'), [bins]);
});

test('counts the tasks left to do', () => {
  assert.equal(countLeft([milk, bins]), 1);
});

test('does not change the original list', () => {
  const tasks = Object.freeze([Object.freeze({ ...milk })]);
  addTask(tasks, 'New');
  toggleTask(tasks, '1');
  deleteTask(tasks, '1');
  assert.deepEqual(tasks, [milk]);
});

test('reads saved tasks and ignores missing or damaged data', () => {
  assert.deepEqual(parseSaved(JSON.stringify([milk, bins])), [milk, bins]);
  assert.deepEqual(parseSaved(null), []);
  assert.deepEqual(parseSaved('not json'), []);
  assert.deepEqual(parseSaved('{}'), []);
  assert.deepEqual(parseSaved(JSON.stringify([milk, null, { id: 3 }])), [milk]);
});
