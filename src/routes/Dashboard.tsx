import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import KpiCard from '@/components/ui/KpiCard';
import SectionHeader from '@/components/ui/SectionHeader';
import Timeline from '@/components/ui/Timeline';
import { examVolumeSeries, heroProfile, kpis, milestones } from '@/lib/dummyData';

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-gradient-to-br from-brand-primary to-slate-900 text-white p-8 flex flex-col gap-4">
        <p className="text-sm uppercase tracking-wide text-slate-200">Mission Dashboard</p>
        <h1 className="text-3xl font-semibold">AI-DOME Community</h1>
        <p className="text-slate-200 max-w-2xl">
          A private alliance for global exam & assessment security leaders. Building trusted rails against malpractice.
        </p>
        <div className="flex items-center gap-3 text-sm text-slate-100">
          <span className="rounded-full bg-white/10 px-3 py-1">Steward: {heroProfile.name}</span>
          <span className="rounded-full bg-white/10 px-3 py-1">Role: {heroProfile.role}</span>
        </div>
      </section>

      <section>
        <SectionHeader title="KPI Snapshot" description="Track the pulse of the community" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {kpis.map((kpi) => (
            <KpiCard key={kpi.id} kpi={kpi} />
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SectionHeader title="Progress & Impact" description="Exams proctored over time" />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={examVolumeSeries}>
                <XAxis dataKey="label" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#4F46E5" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <SectionHeader title="Milestones" description="Moments that moved us" />
          <Timeline items={milestones} />
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
