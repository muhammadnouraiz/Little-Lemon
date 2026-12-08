import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { fadeUp, stagger } from '../components/motion';
import '../styles/SimplePage.css';

/** Placeholder About & Menu page (out of scope for the booking capstone). */
const AboutPage = () => (
  <section aria-labelledby="about-title">
    <div className="page-banner">
      <div className="container">
        <p className="eyebrow eyebrow--light">Our story</p>
        <h1 id="about-title">About &amp; Menu</h1>
      </div>
    </div>
    <motion.div className="container simple-page about" variants={stagger(0.1, 0.12)} initial="hidden" animate="visible">
      <motion.div className="panel" variants={fadeUp}>
        <h2>Mario &amp; Adrian</h2>
        <p>
          Little Lemon is owned by two Italian brothers, Mario and Adrian, who moved to the United
          States to pursue their shared dream of owning a restaurant.
        </p>
      </motion.div>
      <motion.div className="panel" variants={fadeUp}>
        <h2>The menu</h2>
        <p>The full menu is coming soon. In the meantime, book a table and let us surprise you!</p>
        <Link to="/booking" className="button button--primary">Reserve a table</Link>
      </motion.div>
    </motion.div>
  </section>
);

export default AboutPage;
