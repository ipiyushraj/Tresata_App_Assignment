import StatusBadge from '../StatusBadge/StatusBadge';
import { formatDate } from '../../hooks/useTasks';
import './TaskItem.css';

const TaskItem = ({ task, isNew, isDeleting, onEdit, onDelete }) => {
  const initial = task.title.charAt(0).toUpperCase();

  return (
    <div
      className={[
        'task-item',
        isNew ? 'task-item--new' : '',
        isDeleting ? 'task-item--deleting' : '',
      ].filter(Boolean).join(' ')}
    >
      <div className="task-item__avatar">
        <span className="task-item__avatar-letter">{initial}</span>
      </div>

      <div className="task-item__content">
        <div className="task-item__top">
          <span className="task-item__title">{task.title}</span>
          <StatusBadge status={task.status} />
        </div>
        {task.description && (
          <p className="task-item__description">{task.description}</p>
        )}
        <span className="task-item__date">{formatDate(task.createdAt)}</span>
      </div>

      <div className="task-item__actions">
        <button
          className="task-item__action-btn task-item__action-btn--edit"
          onClick={() => onEdit(task.id)}
          aria-label={`Edit task: ${task.title}`}
          title="Edit task"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </button>
        <button
          className="task-item__action-btn task-item__action-btn--delete"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete task: ${task.title}`}
          title="Delete task"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
