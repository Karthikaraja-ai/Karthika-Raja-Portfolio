import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useReducedMotion, AnimatePresence } from 'framer-motion';
import { Compass, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { PAGE_ROUTES, PagePath, useRouter } from '../router/Router';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { path, navigate } = useRouter();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const goTo = (to: PagePath) => {
    setMenuOpen(false);
    navigate(to);
  };

  return (
    <header className="story-nav">
      <motion.div
        className="story-nav__progress"
        style={{ scaleX: reduce ? scrollYProgress : scaleX }}
        aria-hidden="true"
      />
      <div className="story-nav__inner">
        <a
          href="/"
          className="story-nav__brand"
          onClick={(e) => {
            e.preventDefault();
            goTo('/');
          }}
        >
          <span className="story-nav__brand-dot">
            <Compass size={16} aria-hidden="true" />
          </span>
          <span>{PROFILE.name}</span>
        </a>

        <nav className="story-nav__links" aria-label="Primary">
          {PAGE_ROUTES.map((route) => {
            const active = path === route.path;
            return (
              <a
                key={route.path}
                href={route.path}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(route.path);
                }}
                className={`story-nav__link ${active ? 'is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {active && (
                  <motion.span
                    layoutId="story-nav-pill"
                    className="story-nav__pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                <span className="story-nav__label">{route.label}</span>
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="story-nav__toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-story-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-story-menu"
            className="story-mobile-menu"
            aria-label="Mobile navigation"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {PAGE_ROUTES.map((route) => (
              <a
                key={route.path}
                href={route.path}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(route.path);
                }}
                className={path === route.path ? 'is-active' : ''}
                aria-current={path === route.path ? 'page' : undefined}
              >
                {route.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
