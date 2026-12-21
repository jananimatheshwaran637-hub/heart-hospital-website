import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeartHandshake } from 'lucide-react';
import { CARE_JOURNEY } from '../data/hospitalData.js';

gsap.registerPlugin(ScrollTrigger);

export function PatientCareSection() {
  const sectionRef = useRef(null);
  const lineFillRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      // Scroll-scrubbed vertical crimson journey line
      gsap.fromTo(
        lineFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.care__steps',
            start: 'top 76%',
            end: 'bottom 58%',
            scrub: 0.6,
          },
        }
      );

      gsap.from('.care-step', {
        x: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.care__steps',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.fromTo(
        '.care__media-frame',
        { clipPath: 'inset(10% 0% 0% 0%)', scale: 1.05 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 1.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.care__media-frame',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="patient-care" ref={sectionRef} className="section-light care">
      <div className="container">
        <div className="care__grid">
          <div className="care__visual-col">
            <span className="eyebrow">06 / Patient Care</span>
            <h2 className="display-heading care__title">
              Attentive care at <span className="serif-accent">every step</span>
            </h2>
            <p className="lead-text care__intro">
              Navigating cardiac care can feel overwhelming. Our approach prioritizes clear
              explanations, calm consultation rooms, and family inclusion across every milestone.
            </p>

            <div className="care__media-frame">
              <img
                src="/images/patient-care.jpg"
                alt="Cardiologist speaking warmly with a patient in a bright consultation lounge"
                loading="lazy"
              />
              <div className="care__badge">
                <HeartHandshake size={18} />
                <span>Patient &amp; Family-Centered Guidance</span>
              </div>
            </div>
          </div>

          <div className="care__steps">
            <div className="care__line-track" aria-hidden="true">
              <div ref={lineFillRef} className="care__line-fill" />
            </div>

            {CARE_JOURNEY.map((item) => (
              <article key={item.step} className="care-step">
                <div className="care-step__node" aria-hidden="true">
                  <span>{item.step}</span>
                </div>
                <div className="care-step__body">
                  <h3 className="care-step__title">{item.title}</h3>
                  <p className="care-step__desc">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
