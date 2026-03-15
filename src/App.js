import { useState } from 'react';
import Header from './components/Header/Header';
import SearchBar from './components/SearchBar/SearchBar';
import TaskGroup from './components/TaskGroup/TaskGroup';
import TaskForm from './components/TaskForm/TaskForm';
import useTasks from './hooks/useTasks';
import './App.css';

const STATUSES = ['In Progress', 'Pending', 'Completed'];

const DEFAULT_OPEN = {
  'In Progress': false,
  'Pending': false,
  'Completed': false,
};

function App() {
  const [view, setView] = useState('list');
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  const {
    searchQuery,
    setSearchQuery,
    deletingIds,
    newTaskId,
    addTask,
    editTask,
    deleteTask,
    getTaskById,
    getFilteredTasks,
  } = useTasks();

  const navigateTo = (newView, taskId = null) => {
    setEditingTaskId(taskId);
    setView(newView);
  };

  const navigateBack = () => {
    setIsAnimatingOut(true);
    setTimeout(() => {
      setView('list');
      setEditingTaskId(null);
      setIsAnimatingOut(false);
    }, 300);
  };

  const handleAdd = ({ title, description, status }) => {
    const success = addTask({ title, description, status });
    if (success) navigateBack();
  };

  const handleEdit = ({ title, description, status }) => {
    if (!editingTaskId) return;
    const success = editTask({ id: editingTaskId, title, description, status });
    if (success) navigateBack();
  };

  const editingTask = editingTaskId ? getTaskById(editingTaskId) : null;

  if (view === 'list') {
    return (
      <div className="app">
        <div className="app__shell app__shell--list">
          <Header title="To-Do App" />

          <div className="app__body">
            <div className="app__search">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>

            <div className="app__groups">
              {STATUSES.map(status => {
                const tasks = getFilteredTasks(status);
                if (searchQuery.trim() && tasks.length === 0) return null;
                return (
                  <TaskGroup
                    key={status}
                    status={status}
                    tasks={tasks}
                    defaultOpen={DEFAULT_OPEN[status]}
                    isSearching={!!searchQuery.trim()}
                    newTaskId={newTaskId}
                    deletingIds={deletingIds}
                    onEdit={(id) => navigateTo('edit', id)}
                    onDelete={deleteTask}
                  />
                );
              })}
            </div>
          </div>

          <button
            className="app__fab"
            onClick={() => navigateTo('add')}
            aria-label="Add new task"
            title="Add new task"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        </div>
      </div>
    );
  }

  const isEdit = view === 'edit';

  return (
    <div className="app">
      <div className={`app__shell app__shell--form ${isAnimatingOut ? 'app__shell--slide-out' : 'app__shell--slide-in'}`}>
        <Header
          title={isEdit ? 'Edit Task' : 'Add Task'}
          onBack={navigateBack}
        />
        <div className="app__body">
          <TaskForm
            key={editingTaskId || 'add'}
            initialValues={isEdit ? editingTask : null}
            onSubmit={isEdit ? handleEdit : handleAdd}
            onCancel={navigateBack}
            isEdit={isEdit}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
