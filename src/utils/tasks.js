const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };

export function filterTasks(tasks, filter, query) {
  const search = query.trim().toLowerCase();

  return tasks.filter((task) => {
    if (filter === 'active' && task.done) return false;
    if (filter === 'done' && !task.done) return false;
    if (search && !task.title.toLowerCase().includes(search)) return false;
    return true;
  });
}

export function sortTasks(tasks, sortBy) {
  const sorted = [...tasks];

  if (sortBy === 'priority') {
    sorted.sort((a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]);
  }

  if (sortBy === 'due') {
    // Tasks without a due date go to the bottom.
    sorted.sort((a, b) => {
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return a.dueDate.localeCompare(b.dueDate);
    });
  }

  // "newest" keeps the order from state, where new tasks are added at the top.
  return sorted;
}

export function countTasks(tasks) {
  const done = tasks.filter((task) => task.done).length;
  return { all: tasks.length, active: tasks.length - done, done };
}
