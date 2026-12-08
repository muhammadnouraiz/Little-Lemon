import { MotionConfig, motion } from 'framer-motion';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

/**
 * Page shell: skip link, header, routed content in <main>, footer.
 * The motion wrapper is keyed by path, so each page fades in when you navigate.
 * There is no exit animation, which keeps navigation instant.
 */
const Layout = () => {
  const { pathname } = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
    </MotionConfig>
  );
};

export default Layout;
