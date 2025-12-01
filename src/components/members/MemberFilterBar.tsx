import { MemberFilters } from '@/hooks/useMembers';

interface Props {
  filters: MemberFilters;
  onChange: (filters: Partial<MemberFilters>) => void;
}

const MemberFilterBar = ({ filters, onChange }: Props) => (
  <div className="flex flex-col sm:flex-row gap-3">
    <input
      value={filters.search}
      onChange={(e) => onChange({ search: e.target.value })}
      placeholder="Search members"
      className="w-full sm:w-1/3 rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
    />
    <select
      value={filters.region}
      onChange={(e) => onChange({ region: e.target.value })}
      className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
    >
      {['All', 'APAC', 'EMEA', 'Americas'].map((region) => (
        <option key={region} value={region}>
          {region}
        </option>
      ))}
    </select>
    <select
      value={filters.role}
      onChange={(e) => onChange({ role: e.target.value as MemberFilters['role'] })}
      className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
    >
      {['All', 'Board Member', 'Observer', 'Guest'].map((role) => (
        <option key={role} value={role}>
          {role}
        </option>
      ))}
    </select>
  </div>
);

export default MemberFilterBar;
