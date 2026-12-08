import { fetchAPI } from '../api/api';
import { UPDATE_TIMES, initializeTimes, updateTimes, updateTimesAction } from '../reducers/timesReducer';

describe('initializeTimes', () => {
  it("returns the API's available times for the given day", () => {
    expect(initializeTimes('2026-12-08')).toEqual(fetchAPI(new Date(2026, 11, 8)));
  });

  it('returns a non-empty array of time strings for a typical day', () => {
    const times = initializeTimes('2026-12-20');
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });
});

describe('updateTimes reducer', () => {
  const previous = ['17:00'];

  it('creates the expected action', () => {
    expect(updateTimesAction('2026-12-20')).toEqual({ type: UPDATE_TIMES, date: '2026-12-20' });
  });

  it('replaces the state with the times for the selected date', () => {
    const next = updateTimes(previous, updateTimesAction('2026-12-20'));
    expect(next).toEqual(fetchAPI(new Date(2026, 11, 20)));
  });

  it('returns different slots for days with different availability', () => {
    const a = updateTimes(previous, updateTimesAction('2026-12-01'));
    const b = updateTimes(previous, updateTimesAction('2026-12-02'));
    expect(a).not.toEqual(b);
  });

  it('returns an empty list when the date is cleared or invalid', () => {
    expect(updateTimes(previous, updateTimesAction(''))).toEqual([]);
    expect(updateTimes(previous, updateTimesAction('2026-02-30'))).toEqual([]);
  });

  it('returns the same state object for unknown actions', () => {
    expect(updateTimes(previous, { type: 'UNKNOWN' })).toBe(previous);
    expect(updateTimes(previous, undefined)).toBe(previous);
  });
});
