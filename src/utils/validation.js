import { getTodayISO, isDateInPast, parseISODate } from './dateUtils';

export const MIN_GUESTS = 1;
export const MAX_GUESTS = 10;
export const OCCASIONS = ['Birthday', 'Anniversary', 'Engagement', 'Business', 'Other'];

/**
 * Validates the booking form.
 *
 * Returns an object mapping field name -> error message. Fields with no
 * problem are omitted, so an empty object means the form is valid.
 * Keeping this a pure function (no React) makes it easy to unit-test and
 * reuse both for live inline errors and for the final submit check.
 *
 * @param {{date: string, time: string, guests: string|number, occasion: string}} values
 * @param {string[]} availableTimes times the user may choose from
 * @param {string} [todayISO] injectable "today" for deterministic tests
 */
export const validateBooking = (values, availableTimes = [], todayISO = getTodayISO()) => {
  const errors = {};
  const { date = '', time = '', guests = '', occasion = '' } = values;

  // Date: required, a real calendar date, and not before today.
  if (!date) {
    errors.date = 'Please choose a date.';
  } else if (!parseISODate(date)) {
    errors.date = 'Please enter a valid date.';
  } else if (isDateInPast(date, todayISO)) {
    errors.date = 'The date cannot be in the past.';
  }

  // Time: required and must be one of the slots currently offered
  // (protects against a stale selection after the date changes).
  if (!time) {
    errors.time = 'Please choose a time.';
  } else if (!availableTimes.includes(time)) {
    errors.time = 'That time is no longer available. Please pick another.';
  }

  // Guests: whole number within the allowed range. The input gives us a
  // string, so convert explicitly and reject decimals like "2.5".
  const guestText = String(guests).trim();
  const guestCount = Number(guestText);
  if (guestText === '') {
    errors.guests = 'Please enter the number of guests.';
  } else if (!Number.isInteger(guestCount)) {
    errors.guests = 'Number of guests must be a whole number.';
  } else if (guestCount < MIN_GUESTS || guestCount > MAX_GUESTS) {
    errors.guests = `Number of guests must be between ${MIN_GUESTS} and ${MAX_GUESTS}.`;
  }

  if (!occasion) {
    errors.occasion = 'Please choose an occasion.';
  } else if (!OCCASIONS.includes(occasion)) {
    errors.occasion = 'Please choose an occasion from the list.';
  }

  return errors;
};

/** Convenience predicate: true when the errors object is empty. */
export const isFormValid = (errors) => Object.keys(errors).length === 0;
