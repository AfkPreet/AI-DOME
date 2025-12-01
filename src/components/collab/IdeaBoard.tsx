import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IdeaCardData } from '@/lib/types';
import IdeaCard from './IdeaCard';

const tags = ['All', 'Feature idea', 'Policy', 'Research', 'Event'] as const;
type TagFilter = (typeof tags)[number];

const IdeaBoard = ({ initialIdeas }: { initialIdeas: IdeaCardData[] }) => {
  const [ideas, setIdeas] = useState<IdeaCardData[]>(initialIdeas);
  const [filter, setFilter] = useState<TagFilter>('All');
  const [form, setForm] = useState({ title: '', description: '', tag: 'Feature idea' as IdeaCardData['tag'] });

  const filteredIdeas = useMemo(() => {
    if (filter === 'All') return ideas;
    return ideas.filter((idea) => idea.tag === filter);
  }, [filter, ideas]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const next: IdeaCardData = {
      id: crypto.randomUUID(),
      title: form.title,
      description: form.description,
      tag: form.tag
    };
    setIdeas((prev) => [next, ...prev]);
    setForm({ title: '', description: '', tag: form.tag });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-3 py-1 rounded-full text-sm border ${
                filter === t ? 'bg-brand-accent text-white border-brand-accent' : 'border-slate-200 text-slate-600'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <AnimatePresence>
            {filteredIdeas.map((idea) => (
              <IdeaCard key={idea.id} idea={idea} />
            ))}
          </AnimatePresence>
        </div>
      </div>
      <div className="space-y-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900 mb-2">Add a new idea</h3>
          <form className="space-y-3" onSubmit={handleSubmit}>
            <div>
              <label className="text-xs text-slate-500">Title</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
                rows={3}
              />
            </div>
            <div>
              <label className="text-xs text-slate-500">Tag</label>
              <select
                value={form.tag}
                onChange={(e) => setForm((f) => ({ ...f, tag: e.target.value as IdeaCardData['tag'] }))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
              >
                {tags.filter((t) => t !== 'All').map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-brand-accent text-white py-2 text-sm font-semibold hover:opacity-90"
            >
              Add idea
            </button>
          </form>
        </div>
        <p className="text-xs text-slate-500">Drag cards as a placeholder for whiteboard interactions. TODO: Persist state via API or realtime channel.</p>
      </div>
    </div>
  );
};

export default IdeaBoard;
