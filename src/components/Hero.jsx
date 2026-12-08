import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { fadeUp, stagger } from './motion';
import '../styles/Hero.css';

/** Floating info badge on the hero image; bobs gently up and down. */
const FloatingBadge = ({ className, delay, children }) => (
  <motion.div
    className={`hero__badge ${className}`}
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
    transition={{
      opacity: { delay, duration: 0.4 },
      scale: { delay, duration: 0.4 },
      y: { delay: delay + 0.4, duration: 4, repeat: Infinity, ease: 'easeInOut' },
    }}
  >
    {children}
  </motion.div>
);

const Hero = () => (
  <section className="hero" aria-labelledby="hero-title">
    <div className="hero__glow" aria-hidden="true" />
    <div className="container hero__inner">
      <motion.div className="hero__text" variants={stagger(0.1, 0.12)} initial="hidden" animate="visible">
        <motion.p variants={fadeUp} className="eyebrow eyebrow--light">
          Mediterranean kitchen · Chicago
        </motion.p>
        <motion.h1 variants={fadeUp} id="hero-title">
          Little Lemon
        </motion.h1>
        <motion.p variants={fadeUp} className="hero__lead">
          A family-owned restaurant serving traditional recipes with a modern twist. Book
          your table in under a minute.
        </motion.p>
        <motion.div variants={fadeUp} className="hero__actions">
          <Link to="/booking" className="button button--primary button--large">
            Reserve a Table
          </Link>
          <Link to="/about" className="button button--ghost button--large">
            View the menu
          </Link>
        </motion.div>
        <motion.ul variants={fadeUp} className="hero__stats" aria-label="Restaurant highlights">
          <li><strong>4.9★</strong><span>Guest rating</span></li>
          <li><strong>15+</strong><span>Years serving</span></li>
          <li><strong>5–11pm</strong><span>Open nightly</span></li>
        </motion.ul>
      </motion.div>

      <div className="hero__art" aria-hidden="true">
        <motion.div
          className="hero__plate"
          initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero__dish">🥗</span>
        </motion.div>
        <FloatingBadge className="hero__badge--top" delay={0.6}>
          <span className="hero__badge-icon">🍋</span> Fresh daily
        </FloatingBadge>
        <FloatingBadge className="hero__badge--bottom" delay={0.8}>
          <span className="hero__badge-icon">⭐</span> Chef&apos;s pick
        </FloatingBadge>
      </div>
    </div>
  </section>
);

export default Hero;
