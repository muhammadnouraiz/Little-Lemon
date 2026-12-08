import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';
import '../styles/Nav.css';

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About & Menu' },
];

/**
 * Primary navigation. On small screens the links collapse behind a
 * toggle button (aria-expanded/aria-controls tell assistive tech the
 * state). The menu closes on navigation and on Escape. On desktop a
 * highlight "pill" slides to the active link (Framer Motion layoutId).
 */
const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') setIsOpen(false);
  };

  return (
    <nav className="nav" aria-label="Main" onKeyDown={handleKeyDown}>
      <button
        type="button"
        className={`nav__toggle${isOpen ? ' nav__toggle--open' : ''}`}
        aria-expanded={isOpen}
        aria-controls="primary-menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="nav__toggle-bar" aria-hidden="true" />
        <span className="nav__toggle-bar" aria-hidden="true" />
        <span className="nav__toggle-bar" aria-hidden="true" />
        <span className="visually-hidden">{isOpen ? 'Close menu' : 'Open menu'}</span>
      </button>
      <ul id="primary-menu" className={`nav__list${isOpen ? ' nav__list--open' : ''}`}>
        {NAV_LINKS.map(({ to, label }) => (
          <li key={to}>
            <NavLink to={to} end className="nav__link">
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav__pill"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="nav__label">{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
        <li className="nav__cta-item">
          <NavLink to="/booking" className="button button--primary button--small nav__cta">
            Book a table
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
