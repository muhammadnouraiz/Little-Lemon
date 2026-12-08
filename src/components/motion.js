/**
 * Shared Framer Motion presets so animations feel consistent across the app.
 * Every animation is short and subtle. <MotionConfig reducedMotion="user"> in
 * Layout turns off movement for users who ask their OS for reduced motion.
 */

const EASE_OUT = [0.22, 1, 0.36, 1];

/** Fade in while sliding up a little. */
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT } },
};

/** Parent variant that reveals its children one after another. */
export const stagger = (delayChildren = 0, staggerChildren = 0.1) => ({
  hidden: {},
  visible: { transition: { delayChildren, staggerChildren } },
});

/** Props for sections that animate the first time they scroll into view. */
export const revealOnScroll = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, amount: 0.2 },
};

/** Lift effect for interactive cards. */
export const hoverLift = {
  whileHover: { y: -6, transition: { duration: 0.2 } },
};
