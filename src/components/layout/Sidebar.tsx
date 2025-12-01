import { NavLink } from 'react-router-dom';
import { LucideIcon, LayoutDashboard, Users, CalendarClock, Files, Wand2, Sparkles, FolderSearch, Share2, BarChart3 } from 'lucide-react';
import clsx from 'clsx';

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { to: '/dashboard', label: 'Mission Dashboard', icon: LayoutDashboard },
  { to: '/members', label: 'Member Directory', icon: Users },
  { to: '/meetings', label: 'Meetings', icon: CalendarClock },
  { to: '/collab', label: 'Collab Space', icon: Wand2 },
  { to: '/documents', label: 'Documents', icon: Files },
  { to: '/trends', label: 'Trends', icon: FolderSearch },
  { to: '/toolkit', label: 'Toolkit', icon: Share2 },
  { to: '/impact', label: 'Impact', icon: BarChart3 }
];

const Sidebar = () => {
  return (
    <aside className="fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 px-4 py-6 hidden lg:flex flex-col gap-6">
      <div className="flex items-center gap-3 text-xl font-semibold text-slate-900">
        <Sparkles className="h-6 w-6 text-brand-accent" />
        <span>AI-DOME</span>
      </div>
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-slate-100',
                isActive ? 'bg-slate-100 text-brand-primary' : 'text-slate-600'
              )
            }
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600">
        <p className="font-semibold text-slate-900 mb-1">Private member hub</p>
        <p>Access for verified assessment security leaders. TODO: Wire to real auth provider.</p>
      </div>
    </aside>
  );
};

export default Sidebar;
