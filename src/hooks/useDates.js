import { useMemo } from 'react';
import useConfData from './useConfData';
import { resolveDates } from '../api/eventDates';
import { dates as staticDates } from '../content';

// The site's event dates: AMS eventDates where the admin panel has them,
// src/content.js otherwise. Returns { list, byKey, fromAms, loading }.
export default function useDates() {
  const { data, loading } = useConfData((id) => `eventDates/conference/${id}`);
  return useMemo(() => ({ ...resolveDates(staticDates, data), loading }), [data, loading]);
}
