import { Member } from '@/lib/types';
import TagPill from '../ui/TagPill';

interface Props {
  member: Member;
  onSelect: (member: Member) => void;
}

const MemberCard = ({ member, onSelect }: Props) => (
  <button
    onClick={() => onSelect(member)}
    className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm hover:shadow-md transition-shadow"
  >
    <div className="flex items-center justify-between gap-2">
      <div>
        <p className="text-sm font-semibold text-slate-900">{member.name}</p>
        <p className="text-xs text-slate-500">{member.organization}</p>
      </div>
      <TagPill label={member.role} />
    </div>
    <p className="text-xs text-slate-500 mt-2">{member.country} · {member.region}</p>
    <div className="flex flex-wrap gap-2 mt-3">
      {member.focusAreas.map((area) => (
        <TagPill key={area} label={area} />
      ))}
    </div>
  </button>
);

export default MemberCard;
