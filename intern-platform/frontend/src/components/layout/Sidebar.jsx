import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserPlus,
  BarChart3,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Hexagon
} from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const logout = useAuthStore(state => state.logout);

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Interns', path: '/interns', icon: Users },
    { name: 'Add Intern', path: '/interns/add', icon: UserPlus },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  ];

  return (
    <aside className={`h-screen flex flex-col bg-bg-surface border-r border-border transition-all duration-300 relative ${collapsed ? 'w-[72px]' : 'w-60'}`}>
      {/* Brand */}
      <div className="h-16 px-4 flex items-center gap-3 border-b border-border">
        <div className="w-8 h-8 bg-accent-primary rounded-lg flex items-center justify-center flex-shrink-0">
          <Hexagon className="w-4.5 h-4.5 text-white" />
        </div>
        {!collapsed && <span className="font-bold text-base">InternOS</span>}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/' || item.path === '/interns'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-accent-primary/10 text-accent-primary'
                  : 'text-text-secondary hover:bg-bg-elevated hover:text-text-primary'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={`w-[18px] h-[18px] flex-shrink-0 ${isActive ? 'text-accent-primary' : ''}`} />
                {!collapsed && <span>{item.name}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User/Logout */}
      <div className="p-3 border-t border-border">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2.5 w-full text-text-tertiary hover:text-accent-danger hover:bg-accent-danger/5 rounded-lg transition-all text-sm"
        >
          <LogOut className="w-[18px] h-[18px] flex-shrink-0" />
          {!collapsed && <span className="font-medium">Sign Out</span>}
        </button>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-bg-elevated border border-border rounded-full flex items-center justify-center hover:bg-bg-hover transition-colors z-50"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>
    </aside>
  );
};

export default Sidebar;
