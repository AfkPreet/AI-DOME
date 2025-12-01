import { TrendItem } from '@/lib/types';
import TagPill from '../ui/TagPill';

const severityTone = {
  Low: 'success',
  Medium: 'warning',
  High: 'danger'
} as const;

const TrendCard = ({ item }: { item: TrendItem }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-2">
    <div className="flex items-center justify-between">
      <p className="text-sm font-semibold text-slate-900">{item.title}</p>
      <TagPill label={item.severity} tone={severityTone[item.severity]} />
    </div>
    <p className="text-xs text-slate-500">{item.examType}</p>
    <p className="text-sm text-slate-600">{item.description}</p>
    <div className="flex flex-wrap gap-2">
      {item.tags.map((tag) => (
        <TagPill key={tag} label={tag} />
      ))}
    </div>
    <p className="text-xs text-slate-500">Source: {item.source}</p>
  </div>
);

export default TrendCard;
