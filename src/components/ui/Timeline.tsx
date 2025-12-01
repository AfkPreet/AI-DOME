import { Milestone } from '@/lib/types';

interface Props {
  items: Milestone[];
}

const Timeline = ({ items }: Props) => (
  <ol className="relative border-l border-slate-200 space-y-6 pl-4">
    {items.map((item) => (
      <li key={item.id} className="ml-2">
        <div className="absolute -left-[7px] mt-1 h-3 w-3 rounded-full bg-brand-accent" />
        <p className="text-xs uppercase tracking-wide text-slate-500">{item.date}</p>
        <p className="text-sm font-semibold text-slate-900">{item.title}</p>
        <p className="text-sm text-slate-600">{item.description}</p>
      </li>
    ))}
  </ol>
);

export default Timeline;
