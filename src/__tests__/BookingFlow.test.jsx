import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ROUTER_FUTURE_FLAGS } from '../routerConfig';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import BookingPage from '../pages/BookingPage';
import ConfirmationPage from '../pages/ConfirmationPage';

/** Renders the booking and confirmation routes together, like the real app. */
const renderFlow = (submitBooking) =>
  render(
    <MemoryRouter initialEntries={['/booking']} future={ROUTER_FUTURE_FLAGS}>
      <Routes>
        <Route path="/booking" element={<BookingPage submitBooking={submitBooking} />} />
        <Route path="/confirmed" element={<ConfirmationPage />} />
      </Routes>
    </MemoryRouter>
  );

/** Picks a date guaranteed to have slots, then fills the rest of the form. */
const completeBooking = async (user) => {
  const dateInput = screen.getByLabelText(/date/i);
  // 2099-12-20 is far in the future and the 20th has slots (see reducer tests).
  await user.clear(dateInput);
  await user.type(dateInput, '2099-12-20');
  const timeSelect = screen.getByLabelText(/time/i);
  const firstTime = within(timeSelect).getAllByRole('option')[1].value;
  await user.selectOptions(timeSelect, firstTime);
  await user.selectOptions(screen.getByLabelText(/occasion/i), 'Birthday');
  await user.click(screen.getByRole('button', { name: /make your reservation/i }));
  return firstTime;
};

describe('Booking flow', () => {
  it('shows the confirmation page with booking details after success', async () => {
    const user = userEvent.setup();
    const submitBooking = jest.fn().mockResolvedValue(true);
    renderFlow(submitBooking);

    const time = await completeBooking(user);

    expect(await screen.findByRole('heading', { name: /your table is booked/i })).toHaveFocus();
    expect(screen.getByText('Sunday, December 20, 2099')).toBeInTheDocument();
    expect(screen.getByText(time)).toBeInTheDocument();
    expect(screen.getByText('Birthday')).toBeInTheDocument();
    expect(submitBooking).toHaveBeenCalledWith(expect.objectContaining({ date: '2099-12-20', guests: 2 }));
  });

  it('stays on the form and shows an error when submission fails', async () => {
    const user = userEvent.setup();
    renderFlow(jest.fn().mockRejectedValue(new Error('Network down.')));

    await completeBooking(user);

    expect(await screen.findByText(/network down/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /reserve a table/i })).toBeInTheDocument();
  });
});

describe('ConfirmationPage', () => {
  it('shows a helpful empty state when visited without a booking', () => {
    render(
      <MemoryRouter initialEntries={['/confirmed']} future={ROUTER_FUTURE_FLAGS}>
        <ConfirmationPage />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /no reservation found/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /reserve a table/i })).toHaveAttribute('href', '/booking');
  });
});
