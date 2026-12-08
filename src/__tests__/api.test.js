import { CLOSING_HOUR, OPENING_HOUR, fetchAPI, seededRandom, submitAPI } from '../api/api';

describe('seededRandom', () => {
  it('produces the same sequence for the same seed', () => {
    const a = seededRandom(7);
    const b = seededRandom(7);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it('produces values in [0, 1)', () => {
    const random = seededRandom(42);
    for (let i = 0; i < 100; i += 1) {
      const value = random();
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });
});

describe('fetchAPI', () => {
  it('is deterministic for a given date', () => {
    expect(fetchAPI(new Date(2026, 11, 20))).toEqual(fetchAPI(new Date(2026, 11, 20)));
  });

  it('returns HH:MM slots within opening hours', () => {
    const times = fetchAPI(new Date(2026, 11, 20));
    times.forEach((time) => {
      expect(time).toMatch(/^\d{2}:(00|30)$/);
      const hour = Number(time.split(':')[0]);
      expect(hour).toBeGreaterThanOrEqual(OPENING_HOUR);
      expect(hour).toBeLessThanOrEqual(CLOSING_HOUR);
    });
  });

  it('returns an empty list for invalid input', () => {
    expect(fetchAPI(null)).toEqual([]);
    expect(fetchAPI(new Date('not a date'))).toEqual([]);
  });
});

describe('submitAPI', () => {
  const booking = { date: '2026-12-20', time: '18:00', guests: 2, occasion: 'Birthday' };

  it('resolves true when the simulated request succeeds', async () => {
    await expect(submitAPI(booking, { random: () => 0.99, delayMs: 0 })).resolves.toBe(true);
  });

  it('rejects with a helpful message when the simulated request fails', async () => {
    await expect(submitAPI(booking, { random: () => 0, delayMs: 0 })).rejects.toThrow(/try again/i);
  });

  it('rejects when no data is provided', async () => {
    await expect(submitAPI(undefined, { delayMs: 0 })).rejects.toThrow(/no reservation details/i);
  });
});
