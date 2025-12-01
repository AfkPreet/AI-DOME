import SectionHeader from '@/components/ui/SectionHeader';
import TrendCard from '@/components/trends/TrendCard';
import MarketItem from '@/components/trends/MarketItem';
import { useTrends } from '@/hooks/useTrends';

const Trends = () => {
  const { filter, setFilter, filteredTrends, filteredMarket } = useTrends();
  const filters: Array<'All' | 'Cheating' | 'Market' | 'Regulation'> = ['All', 'Cheating', 'Market', 'Regulation'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <SectionHeader title="Cheating Trends & Market Watch" description="Signals we monitor" />
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-sm border ${
                filter === f ? 'bg-brand-accent text-white border-brand-accent' : 'border-slate-200 text-slate-600'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="space-y-3 lg:col-span-2">
          {filteredTrends.map((item) => (
            <TrendCard key={item.id} item={item} />
          ))}
          {filteredTrends.length === 0 && <p className="text-sm text-slate-500">No items for this filter.</p>}
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-900">Market Watch</p>
          {filteredMarket.map((item) => (
            <MarketItem key={item.id} item={item} />
          ))}
          {filteredMarket.length === 0 && <p className="text-sm text-slate-500">No headlines in this view.</p>}
        </div>
      </div>
      <p className="text-xs text-slate-500">TODO: Connect to live threat intel + news feeds.</p>
    </div>
  );
};

export default Trends;
