const Avatar = ({ name, color, size = "md" }) => {
  const initials = name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || '??';

  const sizes = {
    sm: "w-8 h-8 text-[10px]",
    md: "w-9 h-9 text-xs",
    lg: "w-14 h-14 text-lg",
    xl: "w-20 h-20 text-2xl"
  };

  return (
    <div
      className={`${sizes[size]} rounded-lg flex items-center justify-center font-bold text-white flex-shrink-0`}
      style={{ backgroundColor: color || '#f97316' }}
    >
      {initials}
    </div>
  );
};

export default Avatar;
