import './StatusBadge.css';

const STATUS_CONFIG = {
  'Pending': { color: '#9e9e9e', bg: '#f5f5f5', label: 'Pending' },
  'In Progress': { color: '#ff9800', bg: '#fff3e0', label: 'In Progress' },
  'Completed': { color: '#4caf50', bg: '#e8f5e9', label: 'Completed' },
};

const StatusBadge = ({ status }) => {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG['Pending'];

  return (
    <span
      className="status-badge"
      style={{ '--dot-color': config.color, '--badge-bg': config.bg }}
    >
      <span className="status-badge__dot" />
      <span className="status-badge__label">{config.label}</span>
    </span>
  );
};

export default StatusBadge;
export { STATUS_CONFIG };
