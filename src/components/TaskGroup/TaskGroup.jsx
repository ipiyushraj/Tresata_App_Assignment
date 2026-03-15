import { useState } from 'react';
import TaskItem from '../TaskItem/TaskItem';
import './TaskGroup.css';

const STATUS_LABELS = {
  'In Progress': 'In Progress',
  'Pending': 'Pending',
  'Completed': 'Completed',
};

const TaskGroup = ({
  status,
  tasks,
  defaultOpen = false,
  isSearching = false,
  newTaskId,
  deletingIds,
  onEdit,
  onDelete,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const count = tasks.length;

  const open = isSearching ? true : isOpen;

  return (
    <div className={`task-group task-group--${status.toLowerCase().replace(' ', '-')}`}>
      <button
        className={`task-group__header ${open ? 'task-group__header--open' : ''}`}
        onClick={() => setIsOpen(prev => !prev)}
        aria-expanded={open}
        aria-label={`${STATUS_LABELS[status]} tasks, ${count} items`}
      >
        <span className="task-group__label">
          {STATUS_LABELS[status]} ({count})
        </span>
        <svg
          className={`task-group__chevron ${open ? 'task-group__chevron--up' : ''}`}
          width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <div className={`task-group__body ${open ? 'task-group__body--open' : ''}`}>
        <div className="task-group__list">
          {count === 0 ? (
            <p className="task-group__empty">No tasks here.</p>
          ) : (
            tasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                isNew={task.id === newTaskId}
                isDeleting={deletingIds.has(task.id)}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskGroup;
