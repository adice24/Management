const SkeletonLoader = ({ type = "rect", className }) => {
  const types = {
    rect: "rounded-2xl",
    circle: "rounded-full",
    card: "rounded-3xl h-32"
  };

  return (
    <div className={`bg-bg-elevated animate-pulse overflow-hidden relative ${types[type]} ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
    </div>
  );
};

export default SkeletonLoader;
