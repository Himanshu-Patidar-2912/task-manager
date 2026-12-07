import { useEffect, useState } from 'react';
import { readJSON, writeJSON } from '../utils/storage.js';

const STORAGE_KEY = 'task-manager:theme';

function getInitialTheme() {
  const saved = readJSON(STORAGE_KEY, null);
  if (saved === 'light' || saved === 'dark') return saved;

  // First visit: follow the system setting.
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    writeJSON(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  return { theme, toggleTheme };
}
