import { useMemo, useState } from 'react';
import { marketWatch, trends } from '@/lib/dummyData';
import { MarketItem, TrendItem } from '@/lib/types';

type TrendFilter = 'All' | 'Cheating' | 'Market' | 'Regulation';

const mapFilter = (filter: TrendFilter) => {
  switch (filter) {
    case 'Cheating':
      return (item: TrendItem) => item.tags.some((tag) => ['Remote', 'AI misuse', 'In-center'].includes(tag));
    case 'Market':
      return (item: TrendItem) => item.tags.some((tag) => ['Market', 'Vendor News'].includes(tag));
    case 'Regulation':
      return (item: TrendItem) => item.tags.some((tag) => ['Regulation'].includes(tag));
    default:
      return () => true;
  }
};

export const useTrends = () => {
  const [filter, setFilter] = useState<TrendFilter>('All');

  const filteredTrends = useMemo<TrendItem[]>(() => {
    const predicate = mapFilter(filter);
    return trends.filter(predicate);
  }, [filter]);

  const filteredMarket = useMemo<MarketItem[]>(() => {
    if (filter === 'Cheating') return [];
    if (filter === 'Regulation') return marketWatch.filter((item) => item.tags.includes('Regulation'));
    if (filter === 'Market') return marketWatch.filter((item) => item.tags.some((tag) => tag.includes('Vendor')));
    return marketWatch;
  }, [filter]);

  return { filter, setFilter, filteredTrends, filteredMarket };
};
