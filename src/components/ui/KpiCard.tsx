import { ImpactKpi } from '@/lib/types';

interface Props {
  kpi: ImpactKpi;
}

const KpiCard = ({ kpi }: Props) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
    <p className="text-sm text-slate-500">{kpi.label}</p>
    <p className="text-2xl font-semibold mt-1">{kpi.value.toLocaleString()}</p>
    {kpi.change && <p className="text-xs text-emerald-600 mt-1">{kpi.change}</p>}
  </div>
);

export default KpiCard;
