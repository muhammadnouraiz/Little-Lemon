import { formatDisplayDate, isDateInPast, parseISODate, toISODateString } from '../utils/dateUtils';

describe('dateUtils', () => {
  it('formats a Date as zero-padded YYYY-MM-DD in local time', () => {
    expect(toISODateString(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('parses a valid ISO date into a local Date', () => {
    const date = parseISODate('2026-12-08');
    expect(date.getFullYear()).toBe(2026);
    expect(date.getMonth()).toBe(11);
    expect(date.getDate()).toBe(8);
  });

  it.each(['', null, undefined, '2026-2-1', 'hello', '2026-02-30', '2026-13-01'])(
    'returns null for invalid value %p',
    (value) => {
      expect(parseISODate(value)).toBeNull();
    }
  );

  it('detects past dates relative to today', () => {
    expect(isDateInPast('2026-12-07', '2026-12-08')).toBe(true);
    expect(isDateInPast('2026-12-08', '2026-12-08')).toBe(false);
    expect(isDateInPast('2027-01-01', '2026-12-08')).toBe(false);
  });

  it('formats a readable date and passes through invalid input', () => {
    expect(formatDisplayDate('2026-12-08')).toBe('Tuesday, December 8, 2026');
    expect(formatDisplayDate('oops')).toBe('oops');
  });
});
