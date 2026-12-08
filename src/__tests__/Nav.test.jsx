import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ROUTER_FUTURE_FLAGS } from '../routerConfig';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

const renderApp = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]} future={ROUTER_FUTURE_FLAGS}>
      <App />
    </MemoryRouter>
  );

describe('Navigation & layout', () => {
  it('renders semantic landmarks and a skip link', () => {
    renderApp();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /skip to main content/i })).toHaveAttribute('href', '#main-content');
  });

  it('toggles the mobile menu and closes it with Escape', async () => {
    const user = userEvent.setup();
    renderApp();
    const toggle = screen.getByRole('button', { name: /open menu/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(toggle).toHaveAccessibleName(/close menu/i);

    await user.keyboard('{Escape}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('navigates to the booking page and marks the link as current', async () => {
    const user = userEvent.setup();
    renderApp();
    const nav = screen.getByRole('navigation', { name: 'Main' });
    await user.click(screen.getAllByRole('link', { name: 'Book a table' }).find((l) => nav.contains(l)));
    expect(screen.getByRole('heading', { level: 1, name: /reserve a table/i })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Book a table' }).find((l) => nav.contains(l))).toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it('shows a not-found page for unknown routes', () => {
    renderApp('/nope');
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
  });
});
