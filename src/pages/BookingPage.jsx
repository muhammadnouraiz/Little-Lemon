import { useReducer } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import BookingForm from '../components/BookingForm';
import { fadeUp, stagger } from '../components/motion';
import { submitAPI } from '../api/api';
import { initializeTimes, updateTimes, updateTimesAction } from '../reducers/timesReducer';
import '../styles/BookingPage.css';

const INFO_ITEMS = [
  { icon: '🕔', title: 'Opening hours', text: 'Every day, 5:00pm – 11:30pm' },
  { icon: '📍', title: 'Location', text: '123 Lemon Street, Chicago, IL' },
  { icon: '⏱️', title: 'Arrival', text: 'We hold your table for 15 minutes.' },
  { icon: '📞', title: 'Large parties', text: 'More than 10 guests? Call us at', phone: '(312) 555-0123' },
];

/**
 * Owns the "available times" state (via useReducer) and the submission
 * side-effect, keeping BookingForm a presentational, easily-tested component.
 *
 * `submitBooking` is injectable so tests can simulate success or failure.
 */
const BookingPage = ({ submitBooking = submitAPI }) => {
  // Third argument = lazy initialiser, so fetchAPI only runs on first render.
  const [availableTimes, dispatch] = useReducer(updateTimes, undefined, () => initializeTimes());
  const navigate = useNavigate();

  const handleDateChange = (date) => dispatch(updateTimesAction(date));

  const submitForm = async (formData) => {
    // Throws on failure; BookingForm catches it and shows the error.
    await submitBooking(formData);
    navigate('/confirmed', { state: { booking: formData } });
  };

  return (
    <section className="booking-page" aria-labelledby="booking-title">
      <div className="page-banner">
        <div className="container">
          <p className="eyebrow eyebrow--light">Reservations</p>
          <h1 id="booking-title">Reserve a table</h1>
          <p>Choose a date and time and we&apos;ll have your table ready.</p>
        </div>
      </div>

      <div className="container booking-page__layout">
        <div className="booking-page__form">
          <BookingForm availableTimes={availableTimes} onDateChange={handleDateChange} submitForm={submitForm} />
        </div>

        <motion.aside
          className="info-card"
          aria-labelledby="info-title"
          variants={stagger(0.2, 0.08)}
          initial="hidden"
          animate="visible"
        >
          <h2 id="info-title" className="info-card__title">Good to know</h2>
          <ul className="info-card__list">
            {INFO_ITEMS.map((item) => (
              <motion.li key={item.title} variants={fadeUp}>
                <span className="info-card__icon" aria-hidden="true">{item.icon}</span>
                <span>
                  <strong>{item.title}</strong>
                  {item.text}
                  {item.phone && (
                    <>
                      {' '}
                      <a className="info-card__phone" href={`tel:${item.phone.replace(/\D/g, '')}`}>
                        {item.phone}
                      </a>
                    </>
                  )}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.aside>
      </div>
    </section>
  );
};

export default BookingPage;
