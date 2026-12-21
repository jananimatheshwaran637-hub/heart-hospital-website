import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { EcgLine } from './EcgLine.jsx';
import { SITE } from '../data/hospitalData.js';

export function Preloader({ onComplete }) {
  const rootRef = useRef(null);
  const pathRef = useRef(null);
  const brandRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete?.();
      return undefined;
    }

    document.body.classList.add('is-locked');

    const ctx = gsap.context(() => {
      const path = pathRef.current;
      const len = path ? path.getTotalLength() : 320;

      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.set(brandRef.current, { y: 18, opacity: 0 });

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.classList.remove('is-locked');
          onComplete?.();
        },
      });

      tl.to(path, {
        strokeDashoffset: 0,
        duration: 0.9,
        ease: 'power2.inOut',
      })
        .to(
          brandRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
          },
          '-=0.55'
        )
        .to(
          [path, brandRef.current],
          {
            opacity: 0,
            y: -14,
            duration: 0.35,
            ease: 'power2.in',
          },
          '+=0.15'
        )
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.75,
          ease: 'expo.inOut',
        });
    }, rootRef);

    return () => {
      document.body.classList.remove('is-locked');
      ctx.revert();
    };
  }, [onComplete]);

  return (
    <div ref={rootRef} className="preloader" role="status" aria-label="Loading Heart Hospital">
      <div className="preloader__inner">
        <div className="preloader__wave">
          <EcgLine variant="compact" pathRef={pathRef} strokeColor="#E02D44" strokeWidth={2.5} />
        </div>
        <div ref={brandRef} className="preloader__brand">
          <span className="preloader__title">{SITE.brand}</span>
          <span className="preloader__sub">{SITE.tagline}</span>
        </div>
      </div>
    </div>
  );
}
