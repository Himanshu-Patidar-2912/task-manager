import { useEffect, useReducer } from 'react';
import { taskReducer } from '../taskReducer.js';
import { readJSON, writeJSON } from '../utils/storage.js';

const STORAGE_KEY = 'task-manager:tasks';

export function useTasks() {
  const [tasks, dispatch] = useReducer(taskReducer, [], () =>
    readJSON(STORAGE_KEY, [])
  );

  useEffect(() => {
    writeJSON(STORAGE_KEY, tasks);
  }, [tasks]);

  return { tasks, dispatch };
}
