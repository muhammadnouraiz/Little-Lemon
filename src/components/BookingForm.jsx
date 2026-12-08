import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import FormField from './FormField';
import { getTodayISO } from '../utils/dateUtils';
import { MAX_GUESTS, MIN_GUESTS, OCCASIONS, isFormValid, validateBooking } from '../utils/validation';
import '../styles/BookingForm.css';

const FIELDS = ['date', 'time', 'guests', 'occasion'];
const noneTouched = Object.fromEntries(FIELDS.map((field) => [field, false]));

/**
 * Table reservation form.
 *
 * - Values are controlled with useState. Validation errors are *derived*
 *   from the values on every render (never stored), so they can't go stale.
 * - An error is only shown once the user has left (blurred) or changed that
 *   field, so nobody is told off before they've typed anything.
 * - Submit stays disabled until the form is valid. A visible note next to
 *   the button explains why, so the disabled state is never "silent".
 * - A progress bar shows how many of the four details are complete.
 *
 * @param {{
 *   availableTimes: string[],
 *   onDateChange: (date: string) => void,
 *   submitForm: (values: object) => Promise<unknown>,
 *   today?: string,
 * }} props
 */
const BookingForm = ({ availableTimes, onDateChange, submitForm, today = getTodayISO() }) => {
  const [values, setValues] = useState({ date: today, time: '', guests: '2', occasion: '' });
  const [touched, setTouched] = useState(noneTouched);
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'error'
  const [submitError, setSubmitError] = useState('');

  const errors = useMemo(
    () => validateBooking(values, availableTimes, today),
    [values, availableTimes, today]
  );
  const isValid = isFormValid(errors);
  const isSubmitting = status === 'submitting';
  const completedCount = FIELDS.filter((field) => !errors[field]).length;

  // When the date changes the list of times is replaced. If the previously
  // chosen time is no longer offered, clear it instead of keeping an
  // invisible, invalid selection.
  useEffect(() => {
    setValues((current) =>
      current.time && !availableTimes.includes(current.time) ? { ...current, time: '' } : current
    );
  }, [availableTimes]);

  const visibleError = (field) => (touched[field] ? errors[field] : undefined);

  /** Single place that updates a field, marks it touched and clears a stale submit error. */
  const updateField = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setTouched((current) => ({ ...current, [name]: true }));
    if (name === 'date') onDateChange(value);
    if (status === 'error') setStatus('idle');
  };

  const handleChange = (event) => updateField(event.target.name, event.target.value);

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  };

  // −/+ stepper buttons. A non-numeric value restarts from the minimum.
  const guestCount = Number.parseInt(values.guests, 10);
  const stepGuests = (delta) => {
    const base = Number.isNaN(guestCount) ? MIN_GUESTS - delta : guestCount;
    const next = Math.min(MAX_GUESTS, Math.max(MIN_GUESTS, base + delta));
    updateField('guests', String(next));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    // Defensive: the button is disabled when invalid, but Enter-key
    // submission or a stale render should still be blocked.
    setTouched(Object.fromEntries(FIELDS.map((field) => [field, true])));
    if (!isValid || isSubmitting) return;

    setStatus('submitting');
    setSubmitError('');
    try {
      await submitForm({ ...values, guests: Number(values.guests) });
      // On success the parent navigates away, so there is nothing to reset.
    } catch (error) {
      setStatus('error');
      setSubmitError(error?.message || 'Something went wrong. Please try again.');
    }
  };

  const noTimesAvailable = availableTimes.length === 0;

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate aria-labelledby="booking-form-title">
      <div className="booking-form__header">
        <h2 id="booking-form-title" className="booking-form__title">
          Reservation details
        </h2>
        <p className="booking-form__required-note">
          Fields marked <span aria-hidden="true">*</span>
          <span className="visually-hidden">with an asterisk</span> are required.
        </p>
        <div
          className="progress"
          role="progressbar"
          aria-label="Booking details completed"
          aria-valuemin={0}
          aria-valuemax={FIELDS.length}
          aria-valuenow={completedCount}
          aria-valuetext={`${completedCount} of ${FIELDS.length} details complete`}
        >
          <motion.span
            className="progress__bar"
            initial={false}
            animate={{ width: `${(completedCount / FIELDS.length) * 100}%` }}
            transition={{ type: 'spring', stiffness: 160, damping: 24 }}
          />
        </div>
        <p className="progress__label" aria-hidden="true">
          {completedCount} of {FIELDS.length} details complete
        </p>
      </div>

      <fieldset className="booking-form__group" disabled={isSubmitting}>
        <legend>When</legend>
        <FormField id="res-date" label="Date" icon="📅" error={visibleError('date')}>
          {(aria) => (
            <input
              {...aria}
              type="date"
              name="date"
              min={today}
              value={values.date}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          )}
        </FormField>

        <FormField
          id="res-time"
          label="Time"
          icon="🕒"
          error={visibleError('time')}
          hint={noTimesAvailable ? 'No tables are available on this date. Please choose another date.' : undefined}
        >
          {(aria) => (
            <select
              {...aria}
              name="time"
              value={values.time}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={noTimesAvailable}
            >
              <option value="">{noTimesAvailable ? 'No times available' : 'Select a time'}</option>
              {availableTimes.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          )}
        </FormField>
      </fieldset>

      <fieldset className="booking-form__group" disabled={isSubmitting}>
        <legend>Party</legend>
        <FormField
          id="guests"
          label="Number of guests"
          icon="👥"
          hint={`Between ${MIN_GUESTS} and ${MAX_GUESTS}. For larger parties, please call us.`}
          error={visibleError('guests')}
        >
          {(aria) => (
            <div className="stepper">
              <button
                type="button"
                className="stepper__button"
                aria-label="Remove a guest"
                onClick={() => stepGuests(-1)}
                disabled={guestCount <= MIN_GUESTS}
              >
                −
              </button>
              <input
                {...aria}
                type="number"
                name="guests"
                inputMode="numeric"
                min={MIN_GUESTS}
                max={MAX_GUESTS}
                step={1}
                value={values.guests}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <button
                type="button"
                className="stepper__button"
                aria-label="Add a guest"
                onClick={() => stepGuests(1)}
                disabled={guestCount >= MAX_GUESTS}
              >
                +
              </button>
            </div>
          )}
        </FormField>

        <FormField id="occasion" label="Occasion" icon="🎉" error={visibleError('occasion')}>
          {(aria) => (
            <select {...aria} name="occasion" value={values.occasion} onChange={handleChange} onBlur={handleBlur}>
              <option value="">Select an occasion</option>
              {OCCASIONS.map((occasion) => (
                <option key={occasion} value={occasion}>
                  {occasion}
                </option>
              ))}
            </select>
          )}
        </FormField>
      </fieldset>

      {status === 'error' && (
        <motion.div
          className="booking-form__alert"
          role="alert"
          initial={{ opacity: 0, x: 0 }}
          animate={{ opacity: 1, x: [0, -6, 6, -3, 3, 0] }}
          transition={{ duration: 0.45 }}
        >
          <span className="booking-form__alert-icon" aria-hidden="true">⚠️</span>
          <span>
            <strong>Your reservation was not completed.</strong> {submitError}
          </span>
        </motion.div>
      )}

      <div className="booking-form__actions">
        <motion.button
          type="submit"
          className="button button--primary button--large"
          disabled={!isValid || isSubmitting}
          aria-describedby={!isValid ? 'submit-hint' : undefined}
          whileHover={isValid && !isSubmitting ? { scale: 1.02 } : undefined}
          whileTap={isValid && !isSubmitting ? { scale: 0.98 } : undefined}
        >
          {isSubmitting && <span className="spinner" aria-hidden="true" />}
          {isSubmitting ? 'Booking…' : 'Make Your Reservation'}
        </motion.button>
        {!isValid && (
          <p id="submit-hint" className="booking-form__submit-hint">
            Please complete all required fields correctly to make your reservation.
          </p>
        )}
        {/* Polite live region so screen readers hear progress without stealing focus. */}
        <p className="visually-hidden" aria-live="polite">
          {isSubmitting ? 'Submitting your reservation…' : ''}
        </p>
      </div>
    </form>
  );
};

export default BookingForm;
