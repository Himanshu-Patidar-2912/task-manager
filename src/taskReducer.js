// All the ways a task list can change live here.
export function taskReducer(tasks, action) {
  switch (action.type) {
    case 'add':
      return [
        {
          id: crypto.randomUUID(),
          title: action.title,
          priority: action.priority,
          dueDate: action.dueDate,
          done: false,
        },
        ...tasks,
      ];

    case 'toggle':
      return tasks.map((task) =>
        task.id === action.id ? { ...task, done: !task.done } : task
      );

    case 'edit':
      return tasks.map((task) =>
        task.id === action.id ? { ...task, title: action.title } : task
      );

    case 'delete':
      return tasks.filter((task) => task.id !== action.id);

    case 'clearDone':
      return tasks.filter((task) => !task.done);

    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}
