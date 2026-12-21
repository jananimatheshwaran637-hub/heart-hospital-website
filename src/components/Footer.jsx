import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, HeartPulse } from 'lucide-react';
import { CARDIOLOGY_SERVICES, NAV_LINKS, SITE } from '../data/hospitalData.js';

gsap.registerPlugin(ScrollTrigger);

export function Footer({ onNavigate }) {
  const footerRef = useRef(null);
  const wordmarkRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { xPercent: -4 },
        {
          xPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleLink = (e, href) => {
    e.preventDefault();
    onNavigate?.(href);
  };

  return (
    <footer ref={footerRef} className="section-navy-deep footer">
      <div className="container footer__top">
        <div className="footer__brand-col">
          <div className="footer__logo">
            <span className="navbar__logo-mark" aria-hidden="true">
              <HeartPulse size={20} strokeWidth={2.2} />
            </span>
            <div className="navbar__brand-text">
              <span className="navbar__brand-name">{SITE.brand}</span>
              <span className="navbar__brand-sub">{SITE.tagline}</span>
            </div>
          </div>
          <p className="footer__desc">
            Compassionate Care. Healthier Hearts. Dedicated to modern cardiology diagnostics,
            patient-centered clinical pathways, and calm healing environments.
          </p>
        </div>

        <div className="footer__col">
          <h4>Navigation</h4>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={(e) => handleLink(e, link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Cardiology</h4>
          <ul>
            {CARDIOLOGY_SERVICES.map((svc) => (
              <li key={svc.id}>
                <a href="#cardiology" onClick={(e) => handleLink(e, '#cardiology')}>
                  {svc.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Connect</h4>
          <ul>
            {SITE.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} onClick={(e) => handleLink(e, s.href)}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="footer__top-btn"
            onClick={() => onNavigate?.('#hero')}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>

      <div className="footer__wordmark-wrap" aria-hidden="true">
        <div ref={wordmarkRef} className="footer__wordmark">
          HEART HOSPITAL
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© 2026 {SITE.brand}. Replace placeholder contact and profile details with verified institutional information.</p>
        <p className="footer__bottom-right">Crafted with React · GSAP ScrollTrigger · Lenis</p>
      </div>
    </footer>
  );
}
