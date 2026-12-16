// The rules of the to-do list. No page code here, so it is easy to test.
// Every function returns a new list and leaves the old one unchanged.

export const MAX_LENGTH = 200;

export function addTask(tasks, text, id = crypto.randomUUID()) {
  const clean = text.trim();
  if (clean === '') throw new Error('Please type a task first.');
  if (clean.length > MAX_LENGTH) throw new Error(`Please keep it under ${MAX_LENGTH} characters.`);
  return [...tasks, { id, text: clean, done: false }];
}

export function toggleTask(tasks, id) {
  return tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task));
}

export function deleteTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function countLeft(tasks) {
  return tasks.filter((task) => !task.done).length;
}

// Saved data can be missing or damaged, so anything unexpected is dropped.
export function parseSaved(json) {
  try {
    const data = JSON.parse(json);
    if (!Array.isArray(data)) return [];
    return data.filter(
      (t) => typeof t?.id === 'string' && typeof t.text === 'string' && typeof t.done === 'boolean',
    );
  } catch {
    return [];
  }
}
