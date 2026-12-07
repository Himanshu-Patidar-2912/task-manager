# Task Manager

A small task manager I built with React and Vite. You can add tasks with a priority and due date, edit them, tick them off, search, and sort. Everything is saved in the browser, so your list is still there after a refresh.

I built this to practice state management with `useReducer`, working with `localStorage`, and structuring a React project into small components and hooks.

## Features

- Add, edit, complete and delete tasks
- Priority levels (low, medium, high) shown as a coloured edge on each task
- Optional due dates, with overdue tasks highlighted
- Filter by all, active or done, with live counts
- Search by title and sort by newest, priority or due date
- Clear all completed tasks at once
- Light and dark theme (follows your system on the first visit, then remembers your choice)
- Works on mobile screens
- Data saved in `localStorage`

## Tech stack

- React 18
- Vite
- Plain CSS with custom properties for theming

## Getting started

You need Node.js 18 or newer.

```bash
git clone https://github.com/Himanshu-Patidar-2912/task-manager.git
cd task-manager
npm install
npm run dev
```

Then open the local URL that Vite prints (usually http://localhost:5173).

To make a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/   TaskForm, TaskList, TaskItem, FilterBar
  hooks/        useTasks (reducer + saving), useTheme
  utils/        storage, dates, filtering and sorting helpers
  taskReducer.js
  App.jsx
  main.jsx
  styles/index.css
```

A few notes on how it's put together:

- `taskReducer.js` holds every change that can happen to the task list, which keeps the components simple.
- `useTasks` wraps the reducer and saves the list to `localStorage` whenever it changes.
- Filtering and sorting are pure functions in `utils/tasks.js`, so they are easy to test later.

## Things I want to add

- Drag and drop to reorder tasks
- Categories or tags
- Unit tests for the reducer and the helpers
- Keyboard shortcuts

## License

MIT
