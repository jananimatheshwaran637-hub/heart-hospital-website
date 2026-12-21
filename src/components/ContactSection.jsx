import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Mail, MapPin, Phone, Siren } from 'lucide-react';
import { SITE } from '../data/hospitalData.js';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.contact-card', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact__cards',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="section-light contact">
      <div className="container">
        <div className="contact__header">
          <div>
            <span className="eyebrow">08 / Contact Us</span>
            <h2 className="display-heading">
              Reach our <span className="serif-accent">cardiac campus</span>
            </h2>
          </div>
          <p className="lead-text contact__note">
            All address, telephone, and schedule fields below are editable placeholders located in{' '}
            <code>src/data/hospitalData.js</code>.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__cards">
            <article className="contact-card">
              <span className="contact-card__icon">
                <MapPin size={20} />
              </span>
              <h3>Hospital Address</h3>
              <p>
                {SITE.contact.addressLine1}
                <br />
                {SITE.contact.addressLine2}
              </p>
            </article>

            <article className="contact-card">
              <span className="contact-card__icon">
                <Phone size={20} />
              </span>
              <h3>Consultation Desk</h3>
              <p>{SITE.contact.phone}</p>
            </article>

            <article className="contact-card">
              <span className="contact-card__icon">
                <Mail size={20} />
              </span>
              <h3>Email Enquiries</h3>
              <p>{SITE.contact.email}</p>
            </article>

            <article className="contact-card contact-card--accent">
              <span className="contact-card__icon">
                <Siren size={20} />
              </span>
              <h3>Emergency Desk</h3>
              <p>
                {SITE.contact.emergencyLine}
                <br />
                <span className="contact-card__sub">
                  <Clock size={13} /> {SITE.contact.hours}
                </span>
              </p>
            </article>
          </div>

          <div className="contact__map" aria-label="Stylized hospital location map placeholder">
            <svg
              className="contact__map-svg"
              viewBox="0 0 600 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect width="600" height="420" fill="#0B1F3A" />
              <g stroke="rgba(216,234,245,0.1)" strokeWidth="1">
                {Array.from({ length: 13 }).map((_, i) => (
                  <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="420" />
                ))}
                {Array.from({ length: 9 }).map((_, i) => (
                  <line key={`h-${i}`} x1="0" y1={i * 50} x2="600" y2={i * 50} />
                ))}
              </g>
              <path
                d="M-20 270 Q140 245 250 190 T520 120 L620 105"
                stroke="rgba(126,163,194,0.34)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d="M170 -20 L215 160 L300 225 L360 440"
                stroke="rgba(126,163,194,0.28)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M40 90 L300 225 L560 320"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="4"
                strokeDasharray="6 8"
              />
              <circle cx="300" cy="215" r="78" stroke="rgba(224,45,68,0.2)" strokeWidth="1.5" />
              <circle cx="300" cy="215" r="44" stroke="rgba(224,45,68,0.35)" strokeWidth="1.5" />
            </svg>

            <div className="contact__map-pin">
              <span className="pulse-dot" />
              <div>
                <strong>{SITE.brand}</strong>
                <span>Embed verified map coordinates here</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
