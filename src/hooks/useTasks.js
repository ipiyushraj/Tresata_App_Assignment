import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'todo-app-tasks';

// Generate a simple unique ID
const generateId = () =>
  `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Format date as "Wed 31, July 2024"
export const formatDate = (isoString) => {
  const date = new Date(isoString);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const dayName = days[date.getDay()];
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  return `${dayName} ${day}, ${month} ${year}`;
};

// Load tasks from localStorage, or start with an empty list
const loadTasks = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn('Failed to load tasks from localStorage:', e);
  }
  return [];
};

export const STATUSES = ['Pending', 'In Progress', 'Completed'];

const useTasks = () => {
  const [tasks, setTasks] = useState(loadTasks);
  const [searchQuery, setSearchQuery] = useState('');
  const [deletingIds, setDeletingIds] = useState(new Set());
  const [newTaskId, setNewTaskId] = useState(null);

  // Persist to localStorage on every tasks change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.warn('Failed to save tasks to localStorage:', e);
    }
  }, [tasks]);

  // Add a new task
  const addTask = useCallback(({ title, description, status = 'Pending' }) => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return false;
    const newTask = {
      id: generateId(),
      title: trimmedTitle,
      description: description.trim(),
      status,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [newTask, ...prev]);
    setNewTaskId(newTask.id);
    // Clear the "new" marker after animation completes
    setTimeout(() => setNewTaskId(null), 600);
    return true;
  }, []);

  // Edit an existing task
  const editTask = useCallback(({ id, title, description, status }) => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return false;
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, title: trimmedTitle, description: description.trim(), status }
          : task
      )
    );
    return true;
  }, []);

  // Delete a task (with animation delay)
  const deleteTask = useCallback((id) => {
    setDeletingIds(prev => new Set([...prev, id]));
    setTimeout(() => {
      setTasks(prev => prev.filter(task => task.id !== id));
      setDeletingIds(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 350);
  }, []);

  // Toggle status between Pending <-> In Progress <-> Completed
  const toggleTask = useCallback((id) => {
    setTasks(prev =>
      prev.map(task => {
        if (task.id !== id) return task;
        const nextStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
        return { ...task, status: nextStatus };
      })
    );
  }, []);

  // Get a single task by id
  const getTaskById = useCallback(
    (id) => tasks.find(t => t.id === id),
    [tasks]
  );

  // Filter tasks by search query
  const getFilteredTasks = useCallback(
    (status) => {
      const q = searchQuery.toLowerCase().trim();
      return tasks.filter(task => {
        const matchesStatus = task.status === status;
        if (!q) return matchesStatus;
        return (
          matchesStatus &&
          (task.title.toLowerCase().includes(q) ||
           task.description.toLowerCase().includes(q))
        );
      });
    },
    [tasks, searchQuery]
  );

  return {
    tasks,
    searchQuery,
    setSearchQuery,
    deletingIds,
    newTaskId,
    addTask,
    editTask,
    deleteTask,
    toggleTask,
    getTaskById,
    getFilteredTasks,
  };
};

export default useTasks;
