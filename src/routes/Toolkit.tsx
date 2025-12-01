import { useState } from 'react';
import DataTable from '@/components/ui/DataTable';
import SectionHeader from '@/components/ui/SectionHeader';
import { referralsSeed, toolkitCards } from '@/lib/dummyData';
import { Referral } from '@/lib/types';

const Toolkit = () => {
  const [referrals, setReferrals] = useState<Referral[]>(referralsSeed);
  const [form, setForm] = useState({ organization: '', contact: '', email: '', reason: '', volume: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Referral = {
      id: crypto.randomUUID(),
      organization: form.organization,
      contact: form.contact,
      email: form.email,
      reason: form.reason,
      volume: form.volume,
      submittedAt: new Date().toISOString()
    };
    setReferrals((prev) => [next, ...prev]);
    setForm({ organization: '', contact: '', email: '', reason: '', volume: '' });
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="Influencer Toolkit" description="Amplify the mission" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {toolkitCards.map((card) => (
          <div key={card.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-2">
            <p className="text-sm font-semibold text-slate-900">{card.title}</p>
            <p className="text-xs text-slate-500">Ready-to-use resource</p>
            <button
              className="text-sm text-brand-accent font-semibold"
              onClick={() => console.log(`${card.action} ${card.title}`)}
            >
              {card.action}
            </button>
          </div>
        ))}
      </div>

      <SectionHeader title="Referral & Pipeline Hub" description="Nominate aligned organizations" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <form className="space-y-3" onSubmit={handleSubmit}>
            <div>
              <label className="text-xs text-slate-500">Organization</label>
              <input
                required
                value={form.organization}
                onChange={(e) => setForm((f) => ({ ...f, organization: e.target.value }))}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500">Contact name</label>
              <input
                required
                value={form.contact}
                onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500">Reason</label>
              <textarea
                value={form.reason}
                onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value }))}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500">Expected volume</label>
              <input
                value={form.volume}
                onChange={(e) => setForm((f) => ({ ...f, volume: e.target.value }))}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent"
              />
            </div>
            <button type="submit" className="w-full rounded-lg bg-brand-accent text-white py-2 text-sm font-semibold">
              Submit nomination
            </button>
            <p className="text-xs text-slate-500">TODO: Persist referral via API or CRM.</p>
          </form>
        </div>
        <div className="lg:col-span-2">
          <DataTable<Referral>
            columns={[
              { key: 'organization', header: 'Organization' },
              { key: 'contact', header: 'Contact' },
              { key: 'email', header: 'Email' },
              { key: 'reason', header: 'Reason' },
              { key: 'volume', header: 'Expected Volume' },
              { key: 'submittedAt', header: 'Submitted', render: (val) => new Date(String(val)).toLocaleString() }
            ]}
            data={referrals}
            emptyState="No nominations yet"
          />
        </div>
      </div>
    </div>
  );
};

export default Toolkit;
