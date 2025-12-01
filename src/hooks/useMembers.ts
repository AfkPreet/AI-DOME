import { useMemo, useState } from 'react';
import { members as memberData } from '@/lib/dummyData';
import { Member, Role } from '@/lib/types';

export interface MemberFilters {
  search: string;
  region: string;
  role: Role | 'All';
}

export const useMembers = () => {
  const [filters, setFilters] = useState<MemberFilters>({ search: '', region: 'All', role: 'All' });

  const data = useMemo(() => {
    const searchTerm = filters.search.toLowerCase();
    return memberData.filter((member) => {
      const matchesSearch = [member.name, member.organization, member.country, member.focusAreas.join(' ')].some((field) =>
        field.toLowerCase().includes(searchTerm)
      );
      const matchesRegion = filters.region === 'All' || member.region === filters.region;
      const matchesRole = filters.role === 'All' || member.role === filters.role;
      return matchesSearch && matchesRegion && matchesRole;
    });
  }, [filters]);

  const updateFilters = (next: Partial<MemberFilters>) => setFilters((prev) => ({ ...prev, ...next }));

  return {
    filters,
    members: data,
    updateFilters
  };
};
