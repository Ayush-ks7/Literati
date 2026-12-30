import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GlassSurface } from '../effects/GlassSurface';
import './LiteratiNavbar.css';

const NAV_ITEMS = [
  { label: 'HOME', to: '/' },
  { label: 'EVENTS', to: '/events' },
  { label: 'OUR TEAM', to: '/our-team' },
  { label: 'HALL OF FAME', to: '/hall-of-fame' },
] as const;

export const LiteratiNavbar: React.FC = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (to: string) =>
    to === '/' ? pathname === '/' : pathname.startsWith(to);

  return (
    <header className={`lit-navbar ${scrolled ? 'is-scrolled' : ''}`} role="banner">
      <GlassSurface
        className="lit-navbar-glass"
        borderRadius={999}
        blur={scrolled ? 22 : 16}
        saturation={1.5}
        refraction={scrolled ? 16 : 12}
        opacity={scrolled ? 0.68 : 0.42}
      >
        <div className="lit-navbar-inner">
          {/* Text-based wordmark only — no fake or external logo */}
          <Link to="/" className="lit-wordmark" aria-label="LITERATI — Home">
            <span className="lit-wordmark-text">LITERATI</span>
          </Link>

          {/* Exactly four navigation items */}
          <nav
            className={`lit-nav-links ${menuOpen ? 'is-open' : ''}`}
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`lit-nav-link ${isActive(item.to) ? 'is-active' : ''}`}
                aria-current={isActive(item.to) ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className={`lit-menu-toggle ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </GlassSurface>
    </header>
  );
};

export default LiteratiNavbar;
