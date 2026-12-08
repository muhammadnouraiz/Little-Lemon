import { MAX_GUESTS, isFormValid, validateBooking } from '../utils/validation';

const TODAY = '2026-12-08';
const TIMES = ['17:00', '18:30'];
const valid = { date: '2026-12-10', time: '18:30', guests: '4', occasion: 'Birthday' };
const validate = (overrides) => validateBooking({ ...valid, ...overrides }, TIMES, TODAY);

describe('validateBooking', () => {
  it('returns no errors for a valid booking', () => {
    expect(validate({})).toEqual({});
    expect(isFormValid(validate({}))).toBe(true);
  });

  it('accepts today as a booking date', () => {
    expect(validate({ date: TODAY }).date).toBeUndefined();
  });

  it('requires every field', () => {
    const errors = validateBooking({}, TIMES, TODAY);
    expect(Object.keys(errors).sort()).toEqual(['date', 'guests', 'occasion', 'time']);
    expect(isFormValid(errors)).toBe(false);
  });

  it('rejects past dates', () => {
    expect(validate({ date: '2026-12-07' }).date).toMatch(/past/i);
  });

  it('rejects impossible dates', () => {
    expect(validate({ date: '2026-02-30' }).date).toMatch(/valid date/i);
  });

  it('rejects a time that is not currently available', () => {
    expect(validate({ time: '21:00' }).time).toMatch(/no longer available/i);
  });

  it.each([
    ['0', /between/i],
    ['-3', /between/i],
    [String(MAX_GUESTS + 1), /between/i],
    ['2.5', /whole number/i],
    ['abc', /whole number/i],
    ['  ', /enter the number/i],
  ])('rejects guests value %p', (guests, message) => {
    expect(validate({ guests }).guests).toMatch(message);
  });

  it.each(['1', String(MAX_GUESTS), 5])('accepts guests value %p', (guests) => {
    expect(validate({ guests }).guests).toBeUndefined();
  });

  it('rejects an occasion that is not in the list', () => {
    expect(validate({ occasion: 'Wedding Crash' }).occasion).toMatch(/from the list/i);
  });
});
