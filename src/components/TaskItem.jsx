import { useState } from 'react';
import { formatDue, isOverdue } from '../utils/dates.js';

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  const overdue = isOverdue(task.dueDate, task.done);

  const saveEdit = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== task.title) {
      onEdit(task.id, trimmed);
    } else {
      setDraft(task.title);
    }
    setEditing(false);
  };

  const cancelEdit = () => {
    setDraft(task.title);
    setEditing(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') saveEdit();
    if (event.key === 'Escape') cancelEdit();
  };

  return (
    <li className={`task priority-${task.priority} ${task.done ? 'is-done' : ''}`}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" as ${task.done ? 'not done' : 'done'}`}
      />

      <div className="task-body">
        {editing ? (
          <input
            className="task-edit"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={saveEdit}
            maxLength={120}
            autoFocus
          />
        ) : (
          <span className="task-title">{task.title}</span>
        )}

        <span className="task-meta">
          {task.priority} priority
          {task.dueDate && (
            <span className={overdue ? 'overdue' : ''}>
              {' '}
              &middot; {overdue ? 'Overdue, was due' : 'Due'} {formatDue(task.dueDate)}
            </span>
          )}
        </span>
      </div>

      <div className="task-actions">
        {!editing && (
          <button type="button" className="btn-text" onClick={() => setEditing(true)}>
            Edit
          </button>
        )}
        <button
          type="button"
          className="btn-text btn-danger"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
