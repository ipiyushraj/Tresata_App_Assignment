import { useState, useRef, useEffect } from 'react';
import { STATUSES } from '../../hooks/useTasks';
import './TaskForm.css';

const STATUS_DOTS = {
  'Pending': '#9e9e9e',
  'In Progress': '#ff9800',
  'Completed': '#4caf50',
};

const TaskForm = ({ initialValues, onSubmit, onCancel, isEdit }) => {
  const [title, setTitle] = useState(initialValues?.title || '');
  const [description, setDescription] = useState(initialValues?.description || '');
  const [status, setStatus] = useState(initialValues?.status || 'Pending');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [errors, setErrors] = useState({});

  const titleRef = useRef(null);
  const dropdownRef = useRef(null);

  // Focus title on mount
  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Title is required.';
    return newErrors;
  };

  const handleSubmit = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit({ title, description, status });
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    if (errors.title) setErrors(prev => ({ ...prev, title: null }));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
    if (e.key === 'Escape') {
      onCancel();
    }
  };

  return (
    <div className="task-form">
      <div className="task-form__field">
        <input
          ref={titleRef}
          type="text"
          className={`task-form__input ${errors.title ? 'task-form__input--error' : ''}`}
          placeholder="Enter the title"
          value={title}
          onChange={handleTitleChange}
          onKeyDown={handleKeyDown}
          maxLength={120}
          aria-label="Task title"
          aria-describedby={errors.title ? 'title-error' : undefined}
        />
        {errors.title && (
          <span className="task-form__error" id="title-error">{errors.title}</span>
        )}
      </div>

      <div className="task-form__field">
        <textarea
          className="task-form__textarea"
          placeholder="Enter the description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Escape') onCancel(); }}
          rows={4}
          maxLength={500}
          aria-label="Task description"
        />
      </div>

      {isEdit && (
        <div className="task-form__field" ref={dropdownRef}>
          <div
            className={`task-form__dropdown ${dropdownOpen ? 'task-form__dropdown--open' : ''}`}
            role="listbox"
            aria-label="Task status"
          >
            <button
              type="button"
              className="task-form__dropdown-trigger"
              onClick={() => setDropdownOpen(prev => !prev)}
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
            >
              <span className="task-form__dropdown-selected">
                <span
                  className="task-form__status-dot"
                  style={{ background: STATUS_DOTS[status] }}
                />
                {status}
              </span>
              <svg
                className={`task-form__dropdown-chevron ${dropdownOpen ? 'task-form__dropdown-chevron--up' : ''}`}
                width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {dropdownOpen && (
              <ul className="task-form__dropdown-menu" role="listbox">
                {STATUSES.map(s => (
                  <li
                    key={s}
                    role="option"
                    aria-selected={status === s}
                    className={`task-form__dropdown-option ${status === s ? 'task-form__dropdown-option--active' : ''}`}
                    onClick={() => { setStatus(s); setDropdownOpen(false); }}
                  >
                    <span
                      className="task-form__status-dot"
                      style={{ background: STATUS_DOTS[s] }}
                    />
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      <div className="task-form__actions">
        <button
          type="button"
          className="task-form__btn task-form__btn--cancel"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="button"
          className="task-form__btn task-form__btn--submit"
          onClick={handleSubmit}
        >
          {isEdit ? 'Update' : 'ADD'}
        </button>
      </div>
    </div>
  );
};

export default TaskForm;
