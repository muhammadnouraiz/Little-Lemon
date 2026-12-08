import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm from '../components/BookingForm';

const TODAY = '2026-12-08';
const TIMES = ['17:00', '18:30', '20:00'];

const renderForm = (props = {}) => {
  const handlers = { onDateChange: jest.fn(), submitForm: jest.fn().mockResolvedValue(true) };
  const utils = render(<BookingForm availableTimes={TIMES} today={TODAY} {...handlers} {...props} />);
  return { ...utils, ...handlers, ...props, user: userEvent.setup() };
};

const fillValidForm = async (user) => {
  await user.selectOptions(screen.getByLabelText(/time/i), '18:30');
  await user.clear(screen.getByLabelText(/number of guests/i));
  await user.type(screen.getByLabelText(/number of guests/i), '4');
  await user.selectOptions(screen.getByLabelText(/occasion/i), 'Anniversary');
};

const submitButton = () => screen.getByRole('button', { name: /make your reservation/i });

describe('BookingForm rendering', () => {
  it('renders every field with an associated label', () => {
    renderForm();
    expect(screen.getByLabelText(/date/i)).toHaveAttribute('type', 'date');
    expect(screen.getByLabelText(/time/i).tagName).toBe('SELECT');
    expect(screen.getByLabelText(/number of guests/i)).toHaveAttribute('type', 'number');
    expect(screen.getByLabelText(/occasion/i).tagName).toBe('SELECT');
    expect(submitButton()).toBeInTheDocument();
  });

  it('applies sensible HTML constraints', () => {
    renderForm();
    expect(screen.getByLabelText(/date/i)).toHaveAttribute('min', TODAY);
    expect(screen.getByLabelText(/date/i)).toHaveValue(TODAY);
    const guests = screen.getByLabelText(/number of guests/i);
    expect(guests).toHaveAttribute('min', '1');
    expect(guests).toHaveAttribute('max', '10');
  });

  it('populates the time dropdown from availableTimes', () => {
    renderForm();
    TIMES.forEach((time) => expect(screen.getByRole('option', { name: time })).toBeInTheDocument());
  });

  it('groups fields in labelled fieldsets', () => {
    renderForm();
    expect(screen.getByRole('group', { name: /when/i })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: /party/i })).toBeInTheDocument();
  });

  it('shows an empty state when no times are available', () => {
    renderForm({ availableTimes: [] });
    const time = screen.getByLabelText(/time/i);
    expect(time).toBeDisabled();
    expect(time).toHaveAccessibleDescription(/no tables are available/i);
  });
});

describe('BookingForm validation', () => {
  it('disables submit and explains why while the form is incomplete', () => {
    renderForm();
    expect(submitButton()).toBeDisabled();
    expect(submitButton()).toHaveAccessibleDescription(/complete all required fields/i);
  });

  it('does not show errors before the user interacts', () => {
    renderForm();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('shows an inline error when a required field is left empty', async () => {
    const { user } = renderForm();
    await user.click(screen.getByLabelText(/occasion/i));
    await user.tab();
    const occasion = screen.getByLabelText(/occasion/i);
    expect(occasion).toHaveAttribute('aria-invalid', 'true');
    expect(occasion).toHaveAccessibleDescription(/please choose an occasion/i);
  });

  it.each([
    ['0', /must be between 1 and 10/i],
    ['11', /must be between 1 and 10/i],
  ])('flags guests = %s as invalid', async (value, message) => {
    const { user } = renderForm();
    const guests = screen.getByLabelText(/number of guests/i);
    await user.clear(guests);
    await user.type(guests, value);
    expect(screen.getByText(message)).toHaveAttribute('role', 'alert');
    expect(guests).toHaveAttribute('aria-invalid', 'true');
  });

  it('rejects a date in the past', () => {
    renderForm();
    const date = screen.getByLabelText(/date/i);
    fireEvent.change(date, { target: { value: '2026-12-01' } });
    expect(date).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(/cannot be in the past/i)).toBeInTheDocument();
  });

  it('notifies the parent when the date changes so times can update', () => {
    const { onDateChange } = renderForm();
    fireEvent.change(screen.getByLabelText(/date/i), { target: { value: '2026-12-20' } });
    expect(onDateChange).toHaveBeenCalledWith('2026-12-20');
  });

  it('clears the selected time if it is no longer available', async () => {
    const { user, rerender, onDateChange, submitForm } = renderForm();
    await user.selectOptions(screen.getByLabelText(/time/i), '20:00');
    rerender(
      <BookingForm availableTimes={['17:00']} today={TODAY} onDateChange={onDateChange} submitForm={submitForm} />
    );
    expect(screen.getByLabelText(/time/i)).toHaveValue('');
  });

  it('enables submit once every field is valid', async () => {
    const { user } = renderForm();
    await fillValidForm(user);
    expect(submitButton()).toBeEnabled();
    expect(screen.queryByText(/complete all required fields/i)).not.toBeInTheDocument();
  });
});

describe('BookingForm submission', () => {
  it('submits the form values with guests as a number', async () => {
    const { user, submitForm } = renderForm();
    await fillValidForm(user);
    await user.click(submitButton());
    expect(submitForm).toHaveBeenCalledWith({
      date: TODAY,
      time: '18:30',
      guests: 4,
      occasion: 'Anniversary',
    });
  });

  it('can be completed with the keyboard alone', async () => {
    const { user, submitForm } = renderForm();
    await fillValidForm(user);
    // Tab from the last field to the submit button, then press Enter.
    await user.click(screen.getByLabelText(/occasion/i));
    await user.tab();
    expect(submitButton()).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(submitForm).toHaveBeenCalledTimes(1);
  });

  it('shows a meaningful error when submission fails, and dismisses it on edit', async () => {
    const submitForm = jest.fn().mockRejectedValue(new Error('Service unavailable.'));
    const { user } = renderForm({ submitForm });
    await fillValidForm(user);
    await user.click(submitButton());

    const alert = await screen.findByText(/your reservation was not completed/i);
    expect(alert.closest('[role="alert"]')).toHaveTextContent('Service unavailable.');
    expect(submitButton()).toBeEnabled(); // user can retry

    await user.selectOptions(screen.getByLabelText(/time/i), '17:00');
    expect(screen.queryByText(/your reservation was not completed/i)).not.toBeInTheDocument();
  });

  it('shows a busy state and blocks double submission while submitting', async () => {
    let resolveSubmit;
    const submitForm = jest.fn(() => new Promise((resolve) => { resolveSubmit = resolve; }));
    const { user } = renderForm({ submitForm });
    await fillValidForm(user);
    await user.click(submitButton());

    const busyButton = screen.getByRole('button', { name: /booking…/i });
    expect(busyButton).toBeDisabled();
    expect(screen.getByLabelText(/occasion/i)).toBeDisabled();
    await user.click(busyButton);
    expect(submitForm).toHaveBeenCalledTimes(1);

    resolveSubmit(true);
    await waitFor(() => expect(submitForm).toHaveBeenCalledTimes(1));
  });
});

describe('BookingForm guest stepper & progress', () => {
  it('adds and removes guests within the allowed range', async () => {
    const { user } = renderForm();
    const guests = screen.getByLabelText(/number of guests/i);
    const add = screen.getByRole('button', { name: /add a guest/i });
    const remove = screen.getByRole('button', { name: /remove a guest/i });

    await user.click(add);
    expect(guests).toHaveValue(3);
    await user.click(remove);
    await user.click(remove);
    expect(guests).toHaveValue(1);
    expect(remove).toBeDisabled();
  });

  it('stops at the maximum number of guests', async () => {
    const { user } = renderForm();
    const guests = screen.getByLabelText(/number of guests/i);
    await user.clear(guests);
    await user.type(guests, '10');
    expect(screen.getByRole('button', { name: /add a guest/i })).toBeDisabled();
  });

  it('reports how many details are complete', async () => {
    const { user } = renderForm();
    const progress = screen.getByRole('progressbar', { name: /booking details completed/i });
    // Date (today) and guests (2) start valid.
    expect(progress).toHaveAttribute('aria-valuenow', '2');
    await fillValidForm(user);
    expect(progress).toHaveAttribute('aria-valuenow', '4');
    expect(progress).toHaveAttribute('aria-valuetext', '4 of 4 details complete');
  });
});
