import { Bar, BarChart, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from 'recharts';
import SectionHeader from '@/components/ui/SectionHeader';
import Timeline from '@/components/ui/Timeline';
import { impactBreakdown, milestones, kpis } from '@/lib/dummyData';
import KpiCard from '@/components/ui/KpiCard';

const colors = ['#4F46E5', '#0ea5e9'];

const Impact = () => {
  return (
    <div className="space-y-6">
      <SectionHeader title="Impact Dashboard" description="Annual review ready" />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-900 mb-2">Year-over-year exams protected</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={impactBreakdown.yoy}>
                <XAxis dataKey="label" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#4F46E5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-900 mb-2">Delivery mode mix</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={impactBreakdown.deliveryMode} dataKey="value" nameKey="label" outerRadius={80} label>
                  {impactBreakdown.deliveryMode.map((entry, index) => (
                    <Cell key={entry.label} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <SectionHeader title="Annual Highlights" description="Narrative-ready moments" />
        <Timeline items={milestones} />
        <p className="text-xs text-slate-500 mt-2">TODO: Export as PDF or share link.</p>
      </div>
    </div>
  );
};

export default Impact;
