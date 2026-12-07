import { useMemo, useState } from 'react';
import TaskForm from './components/TaskForm.jsx';
import FilterBar from './components/FilterBar.jsx';
import TaskList from './components/TaskList.jsx';
import { useTasks } from './hooks/useTasks.js';
import { useTheme } from './hooks/useTheme.js';
import { countTasks, filterTasks, sortTasks } from './utils/tasks.js';

export default function App() {
  const { tasks, dispatch } = useTasks();
  const { theme, toggleTheme } = useTheme();

  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const counts = useMemo(() => countTasks(tasks), [tasks]);

  const visibleTasks = useMemo(
    () => sortTasks(filterTasks(tasks, filter, query), sortBy),
    [tasks, filter, query, sortBy]
  );

  const addTask = (task) => dispatch({ type: 'add', ...task });
  const toggleTask = (id) => dispatch({ type: 'toggle', id });
  const editTask = (id, title) => dispatch({ type: 'edit', id, title });
  const deleteTask = (id) => dispatch({ type: 'delete', id });
  const clearDone = () => dispatch({ type: 'clearDone' });

  return (
    <main className="app">
      <header className="app-header">
        <div>
          <h1>Tasks</h1>
          <p className="summary">
            {counts.all === 0
              ? 'Nothing planned yet'
              : `${counts.active} left out of ${counts.all}`}
          </p>
        </div>
        <button type="button" className="btn-outline" onClick={toggleTheme}>
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </header>

      <TaskForm onAdd={addTask} />

      <FilterBar
        filter={filter}
        onFilterChange={setFilter}
        counts={counts}
        query={query}
        onQueryChange={setQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <TaskList
        tasks={visibleTasks}
        hasAnyTasks={tasks.length > 0}
        onToggle={toggleTask}
        onEdit={editTask}
        onDelete={deleteTask}
      />

      {counts.done > 0 && (
        <footer className="app-footer">
          <button type="button" className="btn-text btn-danger" onClick={clearDone}>
            Clear {counts.done} completed
          </button>
        </footer>
      )}
    </main>
  );
}
