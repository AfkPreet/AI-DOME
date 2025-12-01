import { MarketItem as MarketItemType } from '@/lib/types';
import TagPill from '../ui/TagPill';

const MarketItem = ({ item }: { item: MarketItemType }) => (
  <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm flex items-start justify-between gap-3">
    <div>
      <p className="text-sm font-semibold text-slate-900">{item.headline}</p>
      <div className="flex gap-2 mt-1">
        {item.tags.map((tag) => (
          <TagPill key={tag} label={tag} />
        ))}
      </div>
    </div>
    <p className="text-xs text-slate-500">{item.published}</p>
  </div>
);

export default MarketItem;
