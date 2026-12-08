import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import { fadeUp, hoverLift, revealOnScroll, stagger } from '../components/motion';
import '../styles/HomePage.css';

const FEATURES = [
  { icon: '🌿', title: 'Fresh ingredients', text: 'Produce from local farms, delivered every morning.' },
  { icon: '👨‍🍳', title: 'Family recipes', text: 'Dishes passed down through three generations.' },
  { icon: '📅', title: 'Easy booking', text: 'Pick a date and time online and your table is held.' },
];

const SPECIALS = [
  { icon: '🥗', tint: 'green', title: 'Greek Salad', description: 'Crispy lettuce, peppers, olives and Chicago-style feta.', price: '$12.99' },
  { icon: '🍞', tint: 'peach', title: 'Bruschetta', description: 'Grilled bread with garlic, salt, olive oil and tomato.', price: '$5.99' },
  { icon: '🍋', tint: 'yellow', title: 'Lemon Dessert', description: "Grandma's recipe, with all ingredients sourced locally.", price: '$5.00' },
];

const TESTIMONIALS = [
  { name: 'Sara L.', quote: 'The best Greek salad in Chicago, and booking took seconds.' },
  { name: 'James P.', quote: 'Warm staff, cosy room, and the lemon dessert is a must.' },
  { name: 'Amira K.', quote: 'We celebrated our anniversary here. They made it special.' },
];

/** Section heading with a small eyebrow label above the title. */
const SectionHeading = ({ id, eyebrow, title, children }) => (
  <motion.div className="section-heading" variants={fadeUp}>
    <p className="eyebrow">{eyebrow}</p>
    <h2 id={id}>{title}</h2>
    {children}
  </motion.div>
);

const HomePage = () => (
  <>
    <Hero />

    <motion.section className="container features" aria-label="Why dine with us" variants={stagger(0, 0.12)} {...revealOnScroll}>
      <ul className="features__grid">
        {FEATURES.map((feature) => (
          <motion.li key={feature.title} className="feature" variants={fadeUp}>
            <span className="feature__icon" aria-hidden="true">{feature.icon}</span>
            <div>
              <h3 className="feature__title">{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.section>

    <motion.section className="container section" aria-labelledby="highlights-title" variants={stagger(0, 0.12)} {...revealOnScroll}>
      <div className="section__header">
        <SectionHeading id="highlights-title" eyebrow="On the menu" title="This week's specials" />
        <motion.div variants={fadeUp}>
          <Link to="/about" className="button button--secondary">See the full menu</Link>
        </motion.div>
      </div>
      <ul className="specials__grid">
        {SPECIALS.map((dish) => (
          <motion.li key={dish.title} className="dish-card" variants={fadeUp} {...hoverLift}>
            <div className={`dish-card__image dish-card__image--${dish.tint}`} aria-hidden="true">
              <span>{dish.icon}</span>
            </div>
            <div className="dish-card__body">
              <div className="dish-card__top">
                <h3 className="dish-card__title">{dish.title}</h3>
                <span className="dish-card__price">{dish.price}</span>
              </div>
              <p>{dish.description}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.section>

    <motion.section className="testimonials" aria-labelledby="testimonials-title" variants={stagger(0, 0.12)} {...revealOnScroll}>
      <div className="container">
        <SectionHeading id="testimonials-title" eyebrow="Testimonials" title="What our guests say" />
        <ul className="testimonials__grid">
          {TESTIMONIALS.map((review) => (
            <motion.li key={review.name} className="testimonial" variants={fadeUp}>
              <p className="testimonial__stars" aria-label="Rated 5 out of 5">★★★★★</p>
              <blockquote>
                <p>“{review.quote}”</p>
              </blockquote>
              <p className="testimonial__name">— {review.name}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.section>

    <motion.section className="container" aria-labelledby="cta-title" variants={fadeUp} {...revealOnScroll}>
      <div className="cta-band">
        <div>
          <h2 id="cta-title">Ready for dinner?</h2>
          <p>Tables fill up fast on weekends. Reserve yours now.</p>
        </div>
        <Link to="/booking" className="button button--primary button--large">Book a table</Link>
      </div>
    </motion.section>
  </>
);

export default HomePage;
