import { Bell, User } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const Topbar = () => {
  const user = useAuthStore(state => state.user);

  return (
    <header className="h-16 border-b border-border bg-bg-base/80 backdrop-blur-md px-6 flex items-center justify-between z-40">
      <div className="flex items-center gap-2">
        <h2 className="text-sm font-medium text-text-secondary">Welcome back,</h2>
        <span className="text-sm font-semibold text-text-primary">{user?.name || 'Admin'}</span>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-text-tertiary hover:text-text-primary hover:bg-bg-elevated rounded-lg transition-colors">
          <Bell className="w-[18px] h-[18px]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-primary rounded-full" />
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="text-right">
            <p className="text-sm font-medium leading-tight">{user?.name || 'Admin'}</p>
            <p className="text-[11px] text-text-tertiary font-mono uppercase">{user?.role || 'admin'}</p>
          </div>
          <div className="w-8 h-8 rounded-lg bg-accent-primary/15 flex items-center justify-center text-accent-primary">
            <User className="w-4 h-4" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
