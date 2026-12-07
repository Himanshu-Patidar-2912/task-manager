import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, hasAnyTasks, onToggle, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return (
      <p className="empty">
        {hasAnyTasks
          ? 'No tasks match this filter.'
          : 'No tasks yet. Add your first one above.'}
      </p>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
