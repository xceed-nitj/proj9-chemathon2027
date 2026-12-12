import { useMemo } from 'react';
import useConfData from './useConfData';
import { resolveDates, formatRange } from '../api/eventDates';
import { dates as staticDates } from '../content';

// The site's event dates: AMS eventDates where the admin panel has them,
// src/content.js otherwise. Returns { list, byKey, fromAms, loading }.
export default function useDates() {
  const { data, loading } = useConfData((id) => `eventDates/conference/${id}`);
  return useMemo(() => ({ ...resolveDates(staticDates, data), loading }), [data, loading]);
}

// Grand Finale dates: { short: '18 – 20 Feb 2027', long: '18 to 20 February 2027' }.
export function useFinale() {
  const { byKey } = useDates();
  const f = byKey.finale;
  return {
    short: formatRange(f.start, f.end),
    long: formatRange(f.start, f.end, { long: true }),
  };
}
