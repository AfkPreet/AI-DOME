import { Menu, Search } from 'lucide-react';
import { heroProfile } from '@/lib/dummyData';

interface TopbarProps {
  onToggleSidebar?: () => void;
}

const Topbar = ({ onToggleSidebar }: TopbarProps) => {
  return (
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="flex items-center justify-between px-4 lg:px-8 py-3 gap-4">
        <div className="flex items-center gap-3">
          <button
            aria-label="Toggle navigation"
            className="lg:hidden inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-slate-700 hover:bg-slate-100"
            onClick={onToggleSidebar}
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden sm:flex items-center gap-2 text-sm text-slate-600">
            <Search className="h-4 w-4 text-slate-500" />
            <span>Search (placeholder)</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-900">{heroProfile.name}</p>
            <p className="text-xs text-slate-500">{heroProfile.role}</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-accent to-indigo-400 text-white flex items-center justify-center font-semibold">
            {heroProfile.name.slice(0, 2)}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
