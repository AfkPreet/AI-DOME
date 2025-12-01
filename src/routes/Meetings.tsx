import { useState } from 'react';
import MeetingCard from '@/components/meetings/MeetingCard';
import MeetingDetailsDrawer from '@/components/meetings/MeetingDetailsDrawer';
import MeetingTabs from '@/components/meetings/MeetingTabs';
import SectionHeader from '@/components/ui/SectionHeader';
import { useMeetings } from '@/hooks/useMeetings';
import { Meeting } from '@/lib/types';

const Meetings = () => {
  const { meetings, tab, setTab } = useMeetings();
  const [active, setActive] = useState<Meeting | null>(null);

  const monthPlaceholders = Array.from({ length: 12 }).map((_, idx) => ({
    label: `Day ${idx + 1}`,
    note: idx % 3 === 0 ? 'Hold' : 'Free'
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <SectionHeader title="Meeting Calendar" description="Syncs, briefings, archives" />
        <MeetingTabs active={tab} onChange={setTab} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          {meetings.map((meeting) => (
            <MeetingCard key={meeting.id} meeting={meeting} onOpen={setActive} />
          ))}
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-900 mb-2">Calendar view (placeholder)</p>
          <div className="grid grid-cols-4 gap-2">
            {monthPlaceholders.map((day) => (
              <div
                key={day.label}
                className={`rounded-lg border px-2 py-3 text-center text-xs ${
                  day.note === 'Hold' ? 'border-brand-accent bg-indigo-50 text-brand-accent' : 'border-slate-200 text-slate-600'
                }`}
              >
                <p>{day.label}</p>
                <p>{day.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <MeetingDetailsDrawer meeting={active} onClose={() => setActive(null)} />
    </div>
  );
};

export default Meetings;
