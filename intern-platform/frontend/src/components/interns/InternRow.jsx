import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import ProgressBar from '../ui/ProgressBar';
import { Eye, Edit2, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

const InternRow = ({ intern, onView, onEdit, onDelete }) => {
  const completionRate = intern.tasksAssigned > 0
    ? Math.round((intern.tasksCompleted / intern.tasksAssigned) * 100)
    : 0;

  return (
    <tr className="hover:bg-bg-elevated/50 transition-colors group border-b border-border/50 last:border-0">
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <Avatar name={intern.name} color={intern.avatar} size="md" />
          <div>
            <p className="text-sm font-medium text-text-primary">{intern.name}</p>
            <p className="text-xs text-text-tertiary font-mono">{intern.email}</p>
          </div>
        </div>
      </td>
      <td className="px-5 py-3.5">
        <p className="text-sm text-text-primary">{intern.department}</p>
        <p className="text-[11px] text-text-tertiary">{intern.role}</p>
      </td>
      <td className="px-5 py-3.5">
        <Badge status={intern.status} />
      </td>
      <td className="px-5 py-3.5 w-36">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-[11px] text-text-tertiary font-medium">{completionRate}%</span>
          <span className="text-[11px] text-text-muted">{intern.tasksCompleted}/{intern.tasksAssigned}</span>
        </div>
        <ProgressBar
          progress={completionRate}
          color={completionRate > 80 ? 'bg-accent-success' : 'bg-accent-primary'}
        />
      </td>
      <td className="px-5 py-3.5">
        <span className={`text-sm font-mono font-semibold ${intern.performanceScore >= 90 ? 'text-accent-success' : 'text-text-primary'}`}>
          {Math.round(intern.performanceScore)}
        </span>
      </td>
      <td className="px-5 py-3.5 text-xs text-text-secondary font-mono">
        {format(new Date(intern.startDate), 'MMM dd, yyyy')}
      </td>
      <td className="px-5 py-3.5">
        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onView(intern)}
            className="p-2 hover:bg-bg-hover rounded-lg text-text-tertiary hover:text-accent-primary transition-colors"
            title="View Profile"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => onEdit(intern._id)}
            className="p-2 hover:bg-bg-hover rounded-lg text-text-tertiary hover:text-accent-warning transition-colors"
            title="Edit"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(intern._id)}
            className="p-2 hover:bg-bg-hover rounded-lg text-text-tertiary hover:text-accent-danger transition-colors"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default InternRow;
