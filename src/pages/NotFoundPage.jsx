import { Link } from 'react-router-dom';
import '../styles/SimplePage.css';

const NotFoundPage = () => (
  <section className="container simple-page" aria-labelledby="notfound-title">
    <div className="panel panel--center">
      <span className="panel__emoji" aria-hidden="true">🍋</span>
      <h1 id="notfound-title">Page not found</h1>
      <p>Sorry, we couldn&apos;t find that page.</p>
      <Link to="/" className="button button--primary">Back to home</Link>
    </div>
  </section>
);

export default NotFoundPage;
