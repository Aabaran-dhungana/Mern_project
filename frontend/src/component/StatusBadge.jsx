const StatusBadge = ({ status }) => {
  const className = "badge badge-" + String(status).toLowerCase().replace(/\s+/g, "-");
  return <span className={className}>{status}</span>;
};

export default StatusBadge;
