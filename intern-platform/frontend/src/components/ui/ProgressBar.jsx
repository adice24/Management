const ProgressBar = ({ progress, color = "bg-accent-primary" }) => {
  return (
    <div className="w-full bg-bg-elevated rounded-full h-1.5 overflow-hidden">
      <div
        className={`h-full ${color} rounded-full transition-all duration-700 ease-out`}
        style={{ width: `${Math.min(100, progress)}%` }}
      />
    </div>
  );
};

export default ProgressBar;
