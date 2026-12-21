import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_PILLARS } from '../data/hospitalData.js';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS =
  'Dedicated to thoughtful cardiac medicine where modern clinical infrastructure meets calm, attentive human care.'.split(
    ' '
  );

export function AboutSection() {
  const sectionRef = useRef(null);
  const mainImgRef = useRef(null);
  const detailImgRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      // Scrubbed word-by-word reading highlight
      gsap.fromTo(
        '.about__word',
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about__statement',
            start: 'top 82%',
            end: 'bottom 52%',
            scrub: true,
          },
        }
      );

      // Masked clip-path reveal for primary hospital atrium image
      gsap.fromTo(
        mainImgRef.current,
        { clipPath: 'inset(12% 0% 0% 0%)', scale: 1.08 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 1.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: mainImgRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );

      // Secondary floating detail image reveal + differential parallax
      gsap.fromTo(
        detailImgRef.current,
        { y: 60, opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.about__visuals',
            start: 'top 72%',
            once: true,
          },
        }
      );

      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        gsap.to('.about__img-main-inner', {
          yPercent: 8,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about__visuals',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(detailImgRef.current, {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about__visuals',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      // Pillar cards stagger + numeric index counter animation (00 -> 01/02/03)
      gsap.from('.about__pillar', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about__pillars',
          start: 'top 84%',
          once: true,
        },
      });

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-light about">
      <div className="container">
        <div className="about__grid">
          <div className="about__text-col">
            <span className="eyebrow">01 / About Us</span>

            <h2 className="about__statement">
              {STATEMENT_WORDS.map((word, idx) => (
                <span key={`${word}-${idx}`} className="about__word">
                  {word}{' '}
                </span>
              ))}
            </h2>

            <p className="lead-text about__copy">
              Every detail of Heart Hospital—from sunlit consultation suites to integrated
              imaging laboratories—is shaped to lower patient anxiety and keep clinical teams
              focused on clarity, safety, and compassionate recovery.
            </p>

            <div className="about__pillars">
              {ABOUT_PILLARS.map((pillar) => (
                <article key={pillar.index} className="about__pillar">
                  <span className="about__pillar-index">{pillar.index}</span>
                  <div>
                    <h3 className="about__pillar-title">{pillar.title}</h3>
                    <p className="about__pillar-desc">{pillar.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="about__visuals">
            <figure ref={mainImgRef} className="about__img-main">
              <img
                src="/images/atrium.jpg"
                alt="Sunlit modern atrium inside Heart Hospital"
                className="about__img-main-inner"
                loading="lazy"
              />
              <figcaption className="about__caption">
                Arrival Atrium
              </figcaption>
            </figure>

            <div ref={detailImgRef} className="about__img-detail">
              <img
                src="/images/stethoscope-detail.jpg"
                alt="Cardiology stethoscope ready on consultation desk"
                loading="lazy"
              />
              <div className="about__detail-tag">
                <span className="pulse-dot" />
                <span>Focused Cardiac Evaluation</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
