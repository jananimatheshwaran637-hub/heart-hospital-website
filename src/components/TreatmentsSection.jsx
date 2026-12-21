import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2 } from 'lucide-react';
import { ADVANCED_TREATMENTS } from '../data/hospitalData.js';

gsap.registerPlugin(ScrollTrigger);

export function TreatmentsSection() {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const visualRefs = useRef([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.treatment-item');

      items.forEach((item, idx) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 52%',
          end: 'bottom 48%',
          onToggle: (self) => {
            if (self.isActive) setActiveIdx(idx);
          },
        });

        gsap.from(item, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Subtle masked reveal transition whenever activeIdx changes
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    visualRefs.current.forEach((el, idx) => {
      if (!el) return;
      if (prefersReduced) {
        gsap.set(el, { opacity: idx === activeIdx ? 1 : 0, clipPath: 'inset(0% 0% 0% 0%)' });
        return;
      }
      if (idx === activeIdx) {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 1.07, clipPath: 'inset(8% 0% 0% 0%)' },
          {
            opacity: 1,
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.85,
            ease: 'expo.out',
            overwrite: true,
          }
        );
      } else {
        gsap.to(el, {
          opacity: 0,
          duration: 0.45,
          ease: 'power2.out',
          overwrite: true,
        });
      }
    });
  }, [activeIdx]);

  const activeItem = ADVANCED_TREATMENTS[activeIdx];

  return (
    <section id="treatments" ref={sectionRef} className="section-surface treatments">
      <div className="container">
        <div className="treatments__header">
          <span className="eyebrow">03 / Advanced Treatments</span>
          <h2 className="display-heading">
            Precision pathways built for <span className="serif-accent">clarity &amp; safety</span>
          </h2>
          <p className="lead-text treatments__intro">
            From non-invasive ultrasound diagnostics to imaging-guided interventions and recovery
            suites, each care pathway centers on transparent medical guidance.
          </p>
        </div>

        <div className="treatments__layout">
          {/* Pinned / sticky visual frame */}
          <div className="treatments__sticky">
            <div className="treatments__frame">
              {ADVANCED_TREATMENTS.map((item, idx) => (
                <div
                  key={item.id}
                  ref={(el) => {
                    visualRefs.current[idx] = el;
                  }}
                  className="treatments__visual"
                  style={{ opacity: idx === 0 ? 1 : 0, zIndex: idx === activeIdx ? 2 : 1 }}
                >
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className="treatments__visual-scrim" />
                </div>
              ))}

              <div className="treatments__overlay-meta">
                <div className="treatments__overlay-top">
                  <span className="treatments__overlay-index">{activeItem.index} / 05</span>
                  <span className="pulse-dot" />
                </div>
                <p className="treatments__overlay-title">{activeItem.title}</p>
                <p className="treatments__overlay-sub">{activeItem.subtitle}</p>
              </div>
            </div>

            <div className="treatments__dots" role="tablist" aria-label="Treatment visual selector">
              {ADVANCED_TREATMENTS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  className={`treatments__dot ${idx === activeIdx ? 'is-active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <span>{item.index}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Scrolling content blocks */}
          <div className="treatments__list">
            {ADVANCED_TREATMENTS.map((item, idx) => (
              <article
                key={item.id}
                className={`treatment-item ${idx === activeIdx ? 'is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
              >
                <div className="treatment-item__meta">
                  <span className="treatment-item__index">{item.index}</span>
                  <span className="treatment-item__subtitle">{item.subtitle}</span>
                </div>
                <h3 className="treatment-item__title">{item.title}</h3>
                <p className="treatment-item__desc">{item.description}</p>
                <ul className="treatment-item__highlights">
                  {item.highlights.map((h) => (
                    <li key={h}>
                      <CheckCircle2 size={16} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
