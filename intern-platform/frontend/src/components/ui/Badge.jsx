const Badge = ({ status, children }) => {
  const styles = {
    Active: 'badge-active',
    Completed: 'badge-completed',
    Terminated: 'badge-terminated',
  };

  return (
    <span className={`badge ${styles[status] || 'bg-bg-elevated text-text-tertiary'}`}>
      {children || status}
    </span>
  );
};

export default Badge;
