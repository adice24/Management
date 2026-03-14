import { Mail, Phone, GraduationCap, Briefcase, User, Calendar } from 'lucide-react';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import ProgressBar from '../ui/ProgressBar';
import { format } from 'date-fns';

const InternProfile = ({ intern }) => {
  if (!intern) return null;

  const completionRate = intern.tasksAssigned > 0
    ? Math.round((intern.tasksCompleted / intern.tasksAssigned) * 100)
    : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-5 pb-6 border-b border-border">
        <Avatar name={intern.name} color={intern.avatar} size="xl" />
        <div>
          <h2 className="text-2xl font-bold mb-1">{intern.name}</h2>
          <div className="flex items-center gap-3">
            <Badge status={intern.status} />
            <span className="text-sm text-text-tertiary">
              {intern.department} · {intern.role}
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-bg-elevated rounded-xl p-4 text-center">
          <p className="text-[10px] text-text-tertiary uppercase tracking-wider mb-1">Completion</p>
          <p className="text-xl font-bold text-accent-success">{completionRate}%</p>
        </div>
        <div className="bg-bg-elevated rounded-xl p-4 text-center">
          <p className="text-[10px] text-text-tertiary uppercase tracking-wider mb-1">Score</p>
          <p className="text-xl font-bold text-accent-primary">{Math.round(intern.performanceScore)}</p>
        </div>
        <div className="bg-bg-elevated rounded-xl p-4 text-center">
          <p className="text-[10px] text-text-tertiary uppercase tracking-wider mb-1">Tasks</p>
          <p className="text-xl font-bold">{intern.tasksCompleted}/{intern.tasksAssigned}</p>
        </div>
      </div>

      {/* Performance Bar */}
      <div>
        <div className="flex justify-between text-xs text-text-tertiary mb-2">
          <span>Task Progress</span>
          <span>{completionRate}%</span>
        </div>
        <ProgressBar progress={completionRate} color={completionRate > 80 ? 'bg-accent-success' : 'bg-accent-primary'} />
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <h4 className="section-title mb-3 flex items-center gap-1.5">
              <User className="w-3 h-3" /> Contact
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-text-secondary">
                <Mail className="w-3.5 h-3.5 text-accent-primary" />
                {intern.email}
              </div>
              <div className="flex items-center gap-2 text-text-secondary">
                <Phone className="w-3.5 h-3.5 text-accent-primary" />
                {intern.phone || 'Not provided'}
              </div>
            </div>
          </div>

          <div>
            <h4 className="section-title mb-3 flex items-center gap-1.5">
              <GraduationCap className="w-3 h-3" /> Academic
            </h4>
            <p className="text-sm font-medium">{intern.college}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="section-title mb-3 flex items-center gap-1.5">
              <Briefcase className="w-3 h-3" /> Assignment
            </h4>
            <div className="space-y-1.5 text-sm text-text-secondary">
              <p>Mentor: <span className="text-text-primary font-medium">{intern.mentor || 'Unassigned'}</span></p>
              <p>Dept: <span className="text-text-primary font-medium">{intern.department}</span></p>
            </div>
          </div>

          <div>
            <h4 className="section-title mb-3 flex items-center gap-1.5">
              <Calendar className="w-3 h-3" /> Timeline
            </h4>
            <div className="space-y-1 text-sm text-text-secondary">
              <p>Start: <span className="font-mono text-text-primary">{format(new Date(intern.startDate), 'MMM dd, yyyy')}</span></p>
              <p>End: <span className="font-mono text-text-primary">{format(new Date(intern.endDate), 'MMM dd, yyyy')}</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Skills */}
      {intern.skills?.length > 0 && (
        <div>
          <h4 className="section-title mb-3">Skills</h4>
          <div className="flex flex-wrap gap-2">
            {intern.skills.map(skill => (
              <span key={skill} className="px-3 py-1 bg-bg-elevated border border-border rounded-lg text-xs text-text-secondary">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Notes */}
      {intern.notes && (
        <div>
          <h4 className="section-title mb-3">Notes</h4>
          <div className="bg-bg-elevated rounded-xl p-4 text-sm text-text-secondary leading-relaxed border-l-2 border-accent-primary">
            {intern.notes}
          </div>
        </div>
      )}
    </div>
  );
};

export default InternProfile;
