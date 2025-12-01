import clsx from 'clsx';
import { MeetingTab } from '@/hooks/useMeetings';

interface Props {
  active: MeetingTab;
  onChange: (tab: MeetingTab) => void;
}

const tabs: { id: MeetingTab; label: string }[] = [
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'past', label: 'Past' },
  { id: 'all', label: 'All' }
];

const MeetingTabs = ({ active, onChange }: Props) => (
  <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
    {tabs.map((tab) => (
      <button
        key={tab.id}
        onClick={() => onChange(tab.id)}
        className={clsx(
          'px-4 py-2 text-sm font-medium rounded-full transition-colors',
          active === tab.id ? 'bg-brand-accent text-white' : 'text-slate-600 hover:bg-slate-100'
        )}
      >
        {tab.label}
      </button>
    ))}
  </div>
);

export default MeetingTabs;
