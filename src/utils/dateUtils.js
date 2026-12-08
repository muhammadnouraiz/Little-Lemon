/**
 * Date helpers that work with the "YYYY-MM-DD" strings used by
 * <input type="date">. All parsing is done in *local* time: `new Date("2026-12-08")`
 * would be parsed as UTC midnight and can shift to the previous day in
 * time zones west of UTC, which is a classic booking-form bug.
 */

const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Formats a Date as "YYYY-MM-DD" using local time. */
export const toISODateString = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/** Today's date as "YYYY-MM-DD" (local time). */
export const getTodayISO = () => toISODateString(new Date());

/**
 * Parses "YYYY-MM-DD" into a local Date at midnight.
 * Returns null for empty, malformed or impossible dates (e.g. 2026-02-30).
 */
export const parseISODate = (value) => {
  const match = ISO_DATE_PATTERN.exec(value ?? '');
  if (!match) return null;

  const [, year, month, day] = match.map(Number);
  const date = new Date(year, month - 1, day);

  // Date rolls invalid days over (Feb 30 -> Mar 2); detect that.
  const isRealDate =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  return isRealDate ? date : null;
};

/**
 * True when `value` is before `todayISO`. Comparing ISO strings
 * lexicographically is safe because the format is zero-padded.
 */
export const isDateInPast = (value, todayISO = getTodayISO()) => value < todayISO;

/** Human-friendly date, e.g. "Tuesday, December 8, 2026". */
export const formatDisplayDate = (value) => {
  const date = parseISODate(value);
  if (!date) return value;
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};
