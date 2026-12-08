import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import BookingSummary from '../components/BookingSummary';
import '../styles/SimplePage.css';

/** Animated success tick: the circle scales in, then the check mark draws itself. */
const SuccessCheck = () => (
  <motion.svg
    className="success-check"
    viewBox="0 0 52 52"
    aria-hidden="true"
    initial={{ scale: 0.6, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
  >
    <circle cx="26" cy="26" r="25" />
    <motion.path
      d="M14 27 l8 8 l16 -18"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 0.25, duration: 0.45, ease: 'easeOut' }}
    />
  </motion.svg>
);

/**
 * Shown after a successful booking. The booking arrives via router state.
 * If the user lands here directly (refresh or typed URL) there is no state,
 * so we show a helpful empty state instead of a broken summary.
 */
const ConfirmationPage = () => {
  const { state } = useLocation();
  const booking = state?.booking;
  const headingRef = useRef(null);

  // Move focus to the heading so screen-reader users hear the confirmation.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  if (!booking) {
    return (
      <section className="container simple-page" aria-labelledby="confirm-title">
        <div className="panel panel--center">
          <span className="panel__emoji" aria-hidden="true">🍽️</span>
          <h1 id="confirm-title" ref={headingRef} tabIndex={-1}>No reservation found</h1>
          <p>We couldn&apos;t find a recent reservation to show. Would you like to make one?</p>
          <Link to="/booking" className="button button--primary">Reserve a table</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container simple-page" aria-labelledby="confirm-title">
      <div className="panel panel--center">
        <SuccessCheck />
        <h1 id="confirm-title" ref={headingRef} tabIndex={-1}>Your table is booked!</h1>
        <p role="status">Thank you. We look forward to welcoming you to Little Lemon.</p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <BookingSummary booking={booking} />
        </motion.div>
        <div className="panel__actions">
          <Link to="/" className="button button--secondary">Back to home</Link>
          <Link to="/booking" className="button button--ghost-dark">Make another booking</Link>
        </div>
      </div>
    </section>
  );
};

export default ConfirmationPage;
