import { useMemo, useState } from 'react';
import { meetings as meetingData } from '@/lib/dummyData';
import { Meeting } from '@/lib/types';

export type MeetingTab = 'upcoming' | 'past' | 'all';

export const useMeetings = () => {
  const [tab, setTab] = useState<MeetingTab>('upcoming');

  const filtered = useMemo<Meeting[]>(() => {
    if (tab === 'all') return meetingData;
    return meetingData.filter((meeting) => meeting.status === tab);
  }, [tab]);

  return { tab, setTab, meetings: filtered };
};
