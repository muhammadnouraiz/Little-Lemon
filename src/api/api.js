/**
 * Simulated booking API (no backend).
 *
 * Mirrors the `fetchAPI` / `submitAPI` functions provided in the Meta
 * Front-End capstone. Available times are generated with a *seeded*
 * pseudo-random generator so that the same date always yields the same
 * slots — this keeps the UI stable and makes the functions testable.
 */

/**
 * Park–Miller style linear congruential generator.
 * Returns a function producing numbers in [0, 1) deterministically for a seed.
 */
export const seededRandom = (seed) => {
  const modulus = 2 ** 35 - 31;
  const multiplier = 185852;
  let state = seed % modulus;
  return () => {
    state = (state * multiplier) % modulus;
    return state / modulus;
  };
};

/** Restaurant opening hours for reservations (24h clock). */
export const OPENING_HOUR = 17;
export const CLOSING_HOUR = 23;

/**
 * Returns the reservation times still available on the given date.
 * Each half-hour slot between opening and closing has ~50% chance of
 * being "free", decided by the seeded generator.
 *
 * @param {Date} date
 * @returns {string[]} e.g. ["17:00", "18:30", ...]
 */
export const fetchAPI = (date) => {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return [];

  const random = seededRandom(date.getDate());
  const times = [];
  for (let hour = OPENING_HOUR; hour <= CLOSING_HOUR; hour += 1) {
    if (random() < 0.5) times.push(`${hour}:00`);
    if (random() < 0.5) times.push(`${hour}:30`);
  }
  return times;
};

/**
 * Simulates sending a reservation to the server.
 *
 * Resolves `true` on success and rejects with an Error on failure, so the
 * UI can show a meaningful message. A small failure rate is built in to
 * demonstrate error handling; tests can inject `random` and `delayMs` to
 * make the outcome deterministic and instant.
 *
 * @param {object} formData
 * @param {{ failureRate?: number, random?: () => number, delayMs?: number }} [options]
 * @returns {Promise<true>}
 */
export const submitAPI = (
  formData,
  { failureRate = 0.1, random = Math.random, delayMs = 800 } = {}
) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!formData) {
        reject(new Error('No reservation details were provided.'));
      } else if (random() < failureRate) {
        reject(new Error('We could not reach the reservation service. Please try again.'));
      } else {
        resolve(true);
      }
    }, delayMs);
  });
