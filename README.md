# Todo App

A clean, minimal task management app built with React. Tasks are grouped by status, persisted to localStorage, and require no backend.

## Tech Stack

- **React 19** - UI and state management via hooks
- **Vanilla CSS** - no UI library or CSS framework
- **localStorage** - client-side persistence
- **Create React App** - build tooling

## Features

- Add, edit, and delete tasks
- Three statuses: **Pending**, **In Progress**, **Completed**
- Tasks grouped by status in collapsible panels
- Live search - filters across all groups, hides empty panels, auto-expands matches
- Form validation with inline error messages
- Slide-in / slide-out animations between list and form views
- Add/delete entry animations
- Keyboard support - `Enter` to submit, `Escape` to cancel
- Fully persisted to `localStorage`

## Project Structure

```
src/
├── App.js                  # Root — view switching (list / add / edit)
├── hooks/
│   └── useTasks.js         # All task logic and localStorage persistence
└── components/
    ├── Header/             # App bar with optional back button
    ├── SearchBar/          # Search input with clear button
    ├── TaskGroup/          # Collapsible group per status
    ├── TaskItem/           # Single task row with edit/delete actions
    ├── TaskForm/           # Add / Edit form with status dropdown
    └── StatusBadge/        # Colored status label
```

## Getting Started

```bash
npm install
npm start
```

App runs at `http://localhost:3000`.

## Scripts

| Command | Description |
|---|---|
| `npm start` | Start development server |
| `npm run build` | Build for production |
| `npm test` | Run tests |
