import React, { useEffect, useState } from 'react';
import { ArrowUpRight, HeartPulse, Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE } from '../data/hospitalData.js';

export function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('is-locked');
    } else {
      document.body.classList.remove('is-locked');
    }
    return () => document.body.classList.remove('is-locked');
  }, [menuOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate?.(href);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a
            href="#hero"
            className="navbar__brand"
            onClick={(e) => handleLinkClick(e, '#hero')}
            aria-label="Heart Hospital home"
          >
            <span className="navbar__logo-mark" aria-hidden="true">
              <HeartPulse size={20} strokeWidth={2.2} />
            </span>
            <span className="navbar__brand-text">
              <span className="navbar__brand-name">{SITE.brand}</span>
              <span className="navbar__brand-sub">{SITE.tagline}</span>
            </span>
          </a>

          <nav className="navbar__links" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="navbar__link"
                onClick={(e) => handleLinkClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <a
              href="#appointment"
              className="btn btn--crimson navbar__cta"
              onClick={(e) => handleLinkClick(e, '#appointment')}
            >
              <span>Book Appointment</span>
              <ArrowUpRight size={16} />
            </a>

            <button
              type="button"
              className="navbar__toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <div
          className="navbar__progress"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      </header>

      <div
        className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="container mobile-menu__inner">
          <div className="mobile-menu__links">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-menu__link"
                onClick={(e) => handleLinkClick(e, item.href)}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span className="mobile-menu__idx">0{idx + 1}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <div className="mobile-menu__footer">
            <a
              href="#appointment"
              className="btn btn--crimson"
              onClick={(e) => handleLinkClick(e, '#appointment')}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>Book an Appointment</span>
              <ArrowUpRight size={18} />
            </a>
            <p className="mobile-menu__note">{SITE.tagline}</p>
          </div>
        </div>
      </div>
    </>
  );
}
