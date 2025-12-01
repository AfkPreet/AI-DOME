import { useState } from 'react';
import MemberCard from '@/components/members/MemberCard';
import MemberFilterBar from '@/components/members/MemberFilterBar';
import SectionHeader from '@/components/ui/SectionHeader';
import { useMembers } from '@/hooks/useMembers';
import { Member } from '@/lib/types';
import { AnimatePresence, motion } from 'framer-motion';
import TagPill from '@/components/ui/TagPill';

const Members = () => {
  const { filters, members, updateFilters } = useMembers();
  const [selected, setSelected] = useState<Member | null>(null);

  return (
    <div className="space-y-6">
      <SectionHeader title="Member Directory" description="Search the alliance" />
      <MemberFilterBar filters={filters} onChange={updateFilters} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {members.map((member) => (
          <MemberCard key={member.id} member={member} onSelect={setSelected} />
        ))}
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-sm flex justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="h-full w-full max-w-md bg-white p-6 overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-lg font-semibold text-slate-900">{selected.name}</p>
                  <p className="text-sm text-slate-500">{selected.organization}</p>
                </div>
                <button className="text-sm text-brand-accent" onClick={() => setSelected(null)}>
                  Close
                </button>
              </div>
              <p className="text-sm text-slate-600">{selected.bio}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {selected.expertise.map((area) => (
                  <TagPill key={area} label={area} />
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-4">Links: LinkedIn (placeholder)</p>
              <p className="text-xs text-slate-500">TODO: Connect profile to member API + deep links.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Members;
