// Event dates for the whole site. Every date shown anywhere on the page (hero,
// About, How it works, Important dates, FAQ, venue card) is read from here, so
// editing a date in the AMS admin panel updates all of them at once.
//
// The admin panel's eventDates for the conference are matched to the keys in
// `dates` (src/content.js) by their title, using each entry's `match` pattern.
// A key with no matching admin entry keeps its date from content.js.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
  'September', 'October', 'November', 'December'];
const DAY = 24 * 60 * 60 * 1000;

// 'YYYY-MM-DD' → local midnight (avoids the UTC shift of new Date('YYYY-MM-DD')).
export function parseDay(value) {
  if (value instanceof Date) return value;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
  if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

const sameDay = (a, b) => a.getTime() === b.getTime();

// 18 Feb 2027 · 5 – 10 Jan 2027 · 10 Oct – 25 Dec 2026 · 28 Dec 2026 – 3 Jan 2027
// `long` spells the month out and uses "to": 18 to 20 February 2027.
export function formatRange(start, end, { long = false } = {}) {
  if (!start) return '';
  const M = long ? MONTHS_LONG : MONTHS;
  const sep = long ? ' to ' : ' – ';
  const full = (d) => `${d.getDate()} ${M[d.getMonth()]} ${d.getFullYear()}`;
  if (!end || sameDay(start, end)) return full(start);
  if (start.getFullYear() !== end.getFullYear()) return `${full(start)}${sep}${full(end)}`;
  if (start.getMonth() !== end.getMonth()) {
    return `${start.getDate()} ${M[start.getMonth()]}${sep}${full(end)}`;
  }
  return `${start.getDate()}${sep}${full(end)}`;
}

// One admin-panel eventDate → { label, start, end, was }.
function fromAms(item) {
  const start = parseDay(item.extended && item.newDate ? item.newDate : item.date);
  const end = parseDay(item.endDate) || null;
  return {
    label: item.title,
    start,
    end: end && end > start ? end : start,
    was: item.extended && item.newDate ? parseDay(item.date) : null,
    fromAms: true,
  };
}

// Builds { list, byKey } from the static dates and the (possibly empty) AMS list.
export function resolveDates(staticDates, amsItems) {
  const ams = (Array.isArray(amsItems) ? amsItems : [])
    .filter((i) => i && i.title && i.date)
    .map((i, idx) => ({ ...fromAms(i), order: i.sequence ?? i.order ?? idx }))
    .filter((d) => d.start);

  const claimed = new Set();
  const byKey = {};
  // Claim AMS entries in the order the static list defines its `matchOrder`
  // (more specific patterns first), so "Grand Finale team registration" is not
  // taken for the Grand Finale itself.
  const order = [...staticDates].sort((a, b) => (a.matchOrder ?? 99) - (b.matchOrder ?? 99));
  for (const s of order) {
    const start = parseDay(s.start);
    const end = parseDay(s.end || s.start);
    const hit = ams.find((d) => !claimed.has(d) && s.match?.test(d.label));
    if (hit) {
      claimed.add(hit);
      // An admin entry has one date; keep the static span (e.g. a 3-day finale)
      // when the admin panel does not give an end date.
      const span = end - start;
      const hitEnd = hit.end > hit.start ? hit.end : new Date(hit.start.getTime() + Math.round(span / DAY) * DAY);
      byKey[s.key] = { ...s, start: hit.start, end: hitEnd, was: hit.was, amsLabel: hit.label, fromAms: true };
    } else {
      byKey[s.key] = { ...s, start, end, was: null, fromAms: false };
    }
  }

  // The Important dates list: the admin panel's own list when it has one
  // (admin titles and order), otherwise the static list.
  const list = ams.length
    ? [...ams].sort((a, b) => a.order - b.order || a.start - b.start).map((d) => {
        const key = Object.keys(byKey).find((k) => byKey[k].amsLabel === d.label);
        return { ...d, key, end: key ? byKey[key].end : d.end };
      })
    : staticDates.map((s) => ({ ...byKey[s.key], key: s.key }));

  return { list, byKey, fromAms: ams.length > 0 };
}
