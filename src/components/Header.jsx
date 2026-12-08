import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Nav from './Nav';
import '../styles/Header.css';

/** Sticky header that gains a shadow once the page has scrolled. */
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header${isScrolled ? ' site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <Link to="/" className="logo" aria-label="Little Lemon home">
          <span className="logo__mark" aria-hidden="true">🍋</span>
          <span className="logo__text">Little Lemon</span>
        </Link>
        <Nav />
      </div>
    </header>
  );
};

export default Header;
