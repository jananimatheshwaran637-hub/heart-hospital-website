import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CARDIOLOGY_SERVICES } from '../data/hospitalData.js';

gsap.registerPlugin(ScrollTrigger);

export function CardiologySection({ onNavigate }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: cinematic pinned horizontal scrolling track
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        if (!track) return;

        const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${getScrollDistance() * 1.15}`,
            pin: true,
            scrub: 0.9,
            refreshPriority: 5,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(
                CARDIOLOGY_SERVICES.length - 1,
                Math.floor(self.progress * CARDIOLOGY_SERVICES.length)
              );
              setActiveIndex(idx);
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
              }
            },
          },
        });

        // Parallax image slide inside each horizontal card
        gsap.utils.toArray('.cardio-card__img').forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -6, scale: 1.14 },
            {
              xPercent: 6,
              scale: 1.14,
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                containerAnimation: tween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        });
      });

      // Tablet & mobile: crisp stagger entrance
      mm.add('(max-width: 1023px)', () => {
        gsap.from('.cardio-card', {
          y: 36,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cardio__track',
            start: 'top 84%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="cardiology" ref={sectionRef} className="section-navy cardio">
      <div className="container cardio__header">
        <div>
          <span className="eyebrow eyebrow--light">02 / Cardiology Services</span>
          <h2 className="display-heading cardio__title">
            Comprehensive care across every <span className="serif-accent">heartbeat</span>
          </h2>
        </div>

        <div className="cardio__controls">
          <div className="cardio__counter" aria-live="polite">
            <span className="cardio__counter-active">
              0{activeIndex + 1}
            </span>
            <span className="cardio__counter-sep">/</span>
            <span>0{CARDIOLOGY_SERVICES.length}</span>
          </div>
          <div className="cardio__bar" aria-hidden="true">
            <div ref={progressRef} className="cardio__bar-fill" />
          </div>
          <span className="cardio__hint">Scroll to explore services</span>
        </div>
      </div>

      <div className="cardio__viewport">
        <div ref={trackRef} className="cardio__track">
          {CARDIOLOGY_SERVICES.map((service) => (
            <article key={service.id} className="cardio-card">
              <div className="cardio-card__media">
                <img
                  src={service.image}
                  alt={service.title}
                  className="cardio-card__img"
                  loading="lazy"
                />
                <div className="cardio-card__media-overlay" />
                <span className="cardio-card__index">{service.index}</span>
                <span className="cardio-card__category">{service.category}</span>
              </div>

              <div className="cardio-card__body">
                <h3 className="cardio-card__title">{service.title}</h3>
                <p className="cardio-card__summary">{service.summary}</p>
                <ul className="cardio-card__list">
                  {service.focus.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="cardio-card__link"
                  onClick={() => onNavigate?.('#appointment')}
                >
                  <span>Request Consultation</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
