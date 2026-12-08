import { formatDisplayDate } from '../utils/dateUtils';

/** Read-only summary of a booking, used on the confirmation page. */
const BookingSummary = ({ booking }) => {
  const rows = [
    { icon: '📅', label: 'Date', value: formatDisplayDate(booking.date) },
    { icon: '🕒', label: 'Time', value: booking.time },
    { icon: '👥', label: 'Guests', value: booking.guests },
    { icon: '🎉', label: 'Occasion', value: booking.occasion },
  ];

  return (
    <dl className="booking-summary">
      {rows.map((row) => (
        <div key={row.label} className="booking-summary__row">
          <dt>
            <span aria-hidden="true">{row.icon}</span> {row.label}
          </dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
};

export default BookingSummary;
