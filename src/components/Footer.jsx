import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => (
  <footer className="site-footer">
    <div className="container site-footer__grid">
      <section aria-labelledby="footer-about">
        <h2 id="footer-about" className="site-footer__heading">Little Lemon</h2>
        <p>A family-owned Mediterranean restaurant serving traditional recipes with a modern twist.</p>
      </section>
      <section aria-labelledby="footer-contact">
        <h2 id="footer-contact" className="site-footer__heading">Contact</h2>
        <address>
          123 Lemon Street, Chicago, IL
          <br />
          <a href="tel:+13125550123">(312) 555-0123</a>
        </address>
      </section>
      <nav aria-labelledby="footer-links">
        <h2 id="footer-links" className="site-footer__heading">Links</h2>
        <ul className="site-footer__links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About &amp; Menu</Link></li>
          <li><Link to="/booking">Reservations</Link></li>
        </ul>
      </nav>
    </div>
    <p className="site-footer__legal">© {new Date().getFullYear()} Little Lemon. All rights reserved.</p>
  </footer>
);

export default Footer;
