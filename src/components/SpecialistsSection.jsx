import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SPECIALISTS } from '../data/hospitalData.js';

gsap.registerPlugin(ScrollTrigger);

export function SpecialistsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.specialist-card', {
        y: 48,
        opacity: 0,
        duration: 0.95,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.specialists__grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.fromTo(
        '.specialist-card__media',
        { clipPath: 'inset(14% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          stagger: 0.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.specialists__grid',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="specialists" ref={sectionRef} className="section-light specialists">
      <div className="container">
        <div className="specialists__header">
          <div>
            <span className="eyebrow">04 / Our Specialists</span>
            <h2 className="display-heading">
              Clinical leadership guided by <span className="serif-accent">experience</span>
            </h2>
          </div>
          <p className="lead-text specialists__note">
            Profile cards are structured with role-based placeholders—ready for your hospital’s
            verified physician names, registrations, and qualifications before publication.
          </p>
        </div>

        <div className="specialists__grid">
          {SPECIALISTS.map((doc, idx) => (
            <article key={doc.id} className={`specialist-card specialist-card--${idx + 1}`}>
              <div className="specialist-card__media">
                <img
                  src={doc.image}
                  alt={doc.role}
                  style={{ objectPosition: doc.imagePosition }}
                  loading="lazy"
                />
                <div className="specialist-card__badge">Profile Slot 0{idx + 1}</div>
              </div>
              <div className="specialist-card__body">
                <span className="specialist-card__role">{doc.role}</span>
                <h3 className="specialist-card__name">{doc.name}</h3>
                <p className="specialist-card__creds">{doc.credentials}</p>
                <p className="specialist-card__focus">{doc.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
