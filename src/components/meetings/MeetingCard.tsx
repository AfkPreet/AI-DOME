import { Meeting } from '@/lib/types';
import TagPill from '../ui/TagPill';

interface Props {
  meeting: Meeting;
  onOpen: (meeting: Meeting) => void;
}

const MeetingCard = ({ meeting, onOpen }: Props) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col gap-2">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-semibold text-slate-900">{meeting.title}</p>
        <p className="text-xs text-slate-500">{new Date(meeting.datetime).toLocaleString()}</p>
      </div>
      <TagPill label={meeting.host} />
    </div>
    <div className="flex flex-wrap gap-2">
      {meeting.tags.map((tag) => (
        <TagPill key={tag} label={tag} />
      ))}
    </div>
    {meeting.summary && <p className="text-sm text-slate-600">{meeting.summary}</p>}
    <div className="flex justify-between items-center pt-2">
      {meeting.resources && <p className="text-xs text-slate-500">Resources: {meeting.resources.join(', ')}</p>}
      <button
        className="text-sm text-brand-accent font-medium hover:underline"
        onClick={() => onOpen(meeting)}
      >
        View details
      </button>
    </div>
  </div>
);

export default MeetingCard;
