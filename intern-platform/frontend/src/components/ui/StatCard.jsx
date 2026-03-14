import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ title, value, delta, icon: Icon, color = 'primary', index = 0 }) => {
  const colorMap = {
    primary: { bg: 'bg-accent-primary/10', text: 'text-accent-primary' },
    success: { bg: 'bg-accent-success/10', text: 'text-accent-success' },
    warning: { bg: 'bg-accent-warning/10', text: 'text-accent-warning' },
    danger: { bg: 'bg-accent-danger/10', text: 'text-accent-danger' },
  };

  const c = colorMap[color] || colorMap.primary;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.3 }}
      className="card p-5 hover:border-border-hover transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2.5 rounded-xl ${c.bg}`}>
          <Icon className={`w-5 h-5 ${c.text}`} />
        </div>
        {delta !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-medium ${delta >= 0 ? 'text-accent-success' : 'text-accent-danger'}`}>
            {delta >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {Math.abs(delta)}%
          </div>
        )}
      </div>
      <p className="text-xs text-text-tertiary font-medium mb-1">{title}</p>
      <p className="stat-value">{value}</p>
    </motion.div>
  );
};

export default StatCard;
