import { fetchAPI } from '../api/api';
import { getTodayISO, parseISODate } from '../utils/dateUtils';

/** Action type dispatched when the selected booking date changes. */
export const UPDATE_TIMES = 'UPDATE_TIMES';

/** Action creator so components never hand-build action objects. */
export const updateTimesAction = (date) => ({ type: UPDATE_TIMES, date });

/**
 * Lazy initialiser for useReducer: the times available today, because
 * the form pre-selects today's date.
 *
 * @param {string} [todayISO] injectable for tests
 */
export const initializeTimes = (todayISO = getTodayISO()) => fetchAPI(parseISODate(todayISO));

/**
 * Reducer for the list of available reservation times.
 *
 * The state is simply an array of "HH:MM" strings. When the user picks a
 * new date we ask the (simulated) API for that day's slots. An empty or
 * invalid date yields an empty list, which the form renders as an
 * explicit "choose a date" empty state rather than a blank dropdown.
 * Unknown actions return the current state unchanged, per reducer convention.
 */
export const updateTimes = (state, action) => {
  switch (action?.type) {
    case UPDATE_TIMES: {
      const date = parseISODate(action.date);
      return date ? fetchAPI(date) : [];
    }
    default:
      return state;
  }
};
