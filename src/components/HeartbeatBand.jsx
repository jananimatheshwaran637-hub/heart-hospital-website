import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EcgLine } from './EcgLine.jsx';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  'PREVENTIVE CARDIOLOGY',
  'DIAGNOSTICS & IMAGING',
  'INTERVENTIONAL CARE',
  'RHYTHM MONITORING',
  'CARDIAC REHABILITATION',
];

export function HeartbeatBand() {
  const bandRef = useRef(null);
  const pathRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      const path = pathRef.current;
      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: bandRef.current,
            start: 'top 90%',
            end: 'bottom 25%',
            scrub: 0.6,
          },
        });
      }

      gsap.to(trackRef.current, {
        xPercent: -22,
        ease: 'none',
        scrollTrigger: {
          trigger: bandRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, bandRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={bandRef} className="section-navy-deep heartbeat-band" aria-label="Core cardiac care pillars">
      <div className="heartbeat-band__wave" aria-hidden="true">
        <EcgLine variant="wide" pathRef={pathRef} strokeColor="#E02D44" strokeWidth={2.5} />
      </div>

      <div ref={trackRef} className="heartbeat-band__track">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <span key={`${item}-${idx}`} className="heartbeat-band__item">
            <span className="heartbeat-band__dot" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
