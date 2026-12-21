import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Expand, X } from 'lucide-react';
import { FACILITIES } from '../data/hospitalData.js';

gsap.registerPlugin(ScrollTrigger);

export function FacilitiesSection() {
  const sectionRef = useRef(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.facility-card', {
        y: 44,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.facilities__grid',
          start: 'top 84%',
          once: true,
        },
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        gsap.utils.toArray('.facility-card__img').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.12 },
            {
              yPercent: 6,
              scale: 1.12,
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });
      });

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    if (selected) {
      document.body.classList.add('is-locked');
      window.addEventListener('keydown', onKey);
    } else {
      document.body.classList.remove('is-locked');
    }
    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  return (
    <section id="facilities" ref={sectionRef} className="section-navy-deep facilities">
      <div className="container">
        <div className="facilities__header">
          <div>
            <span className="eyebrow eyebrow--light">05 / Medical Facilities</span>
            <h2 className="display-heading">
              Architecture shaped for <span className="serif-accent">calm healing</span>
            </h2>
          </div>
          <p className="lead-text lead-text--light facilities__intro">
            Modern cardiac infrastructure paired with generous natural light, acoustic privacy,
            and intuitive patient circulation.
          </p>
        </div>

        <div className="facilities__grid">
          {FACILITIES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`facility-card facility-card--${item.span}`}
              onClick={() => setSelected(item)}
              aria-label={`Inspect ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="facility-card__img"
                loading="lazy"
              />
              <div className="facility-card__scrim" />
              <span className="facility-card__expand" aria-hidden="true">
                <Expand size={16} />
              </span>
              <div className="facility-card__content">
                <span className="facility-card__code">{item.code}</span>
                <h3 className="facility-card__title">{item.title}</h3>
                <p className="facility-card__sub">{item.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div className="lightbox__panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setSelected(null)}
              aria-label="Close facility preview"
            >
              <X size={22} />
            </button>
            <img src={selected.image} alt={selected.title} className="lightbox__img" />
            <div className="lightbox__meta">
              <span className="facility-card__code">{selected.code}</span>
              <h3>{selected.title}</h3>
              <p>{selected.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
