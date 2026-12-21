import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, HeartPulse, ShieldCheck, Stethoscope } from 'lucide-react';
import { EcgLine } from './EcgLine.jsx';
import { SITE } from '../data/hospitalData.js';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection({ ready, onNavigate }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const mediaWrapRef = useRef(null);
  const contentRef = useRef(null);
  const cardRef = useRef(null);
  const scrollHintRef = useRef(null);
  const scrubProgressRef = useRef(null);

  // Entrance animations (visual elements only — video never autoplays)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set('.hero__reveal-el, .hero__line-inner', { y: 0, opacity: 1 });
        return;
      }

      gsap.set('.hero__line-inner', { yPercent: 112, opacity: 0 });
      gsap.set('.hero__reveal-el', { y: 20, opacity: 0 });
      gsap.set(mediaWrapRef.current, { scale: isDesktop ? 1.03 : 1 });
      gsap.set(cardRef.current, { y: 28, opacity: 0 });
      gsap.set('.hero__float-icon', { scale: 0.7, opacity: 0 });

      if (ready) {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        tl.to('.hero__line-inner', {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.12,
        })
          .to(
            '.hero__reveal-el',
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.09,
            },
            '-=0.65'
          )
          .to(
            cardRef.current,
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
            },
            '-=0.7'
          );

        if (isDesktop) {
          tl.to(
            '.hero__float-icon',
            {
              scale: 1,
              opacity: 1,
              duration: 0.8,
              stagger: 0.14,
              ease: 'back.out(1.6)',
            },
            '-=0.75'
          );

          gsap.to('.hero__float-icon--a', {
            y: -12,
            rotation: 4,
            duration: 3.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
          gsap.to('.hero__float-icon--b', {
            y: 10,
            rotation: -4,
            duration: 4.1,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 0.4,
          });
        }

        if (scrollHintRef.current) {
          gsap.to(scrollHintRef.current, {
            y: 6,
            duration: 1.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  // True GSAP ScrollTrigger pinned scroll-controlled video playback
  // Separate responsive configurations: Desktop (>=1024px), Tablet (768-1023px), Mobile (<768px)
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return undefined;

    video.pause();
    if (video.readyState >= 1) {
      video.currentTime = 0;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return undefined;
    }

    // One-time user-gesture prime for iOS Safari so programmatic currentTime seeking renders frames
    let iosPrimed = false;
    const primeVideo = () => {
      if (iosPrimed) return;
      iosPrimed = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            video.pause();
            video.currentTime = Math.min(
              video.currentTime || 0,
              Math.max(0, (video.duration || 0) - 0.04)
            );
          })
          .catch(() => {
            // Keep paused for scroll-driven seeking
          });
      }
    };
    window.addEventListener('touchstart', primeVideo, { once: true, passive: true });

    let ctx = null;
    let resizeTimer = null;

    const setupScrollVideo = () => {
      if (ctx) {
        ctx.revert();
        ctx = null;
      }

      const rawDuration = video.duration;
      if (!rawDuration || !Number.isFinite(rawDuration)) return;

      // Clamp slightly before EOF so Chromium never paints a black frame at 100% progress
      const safeDuration = Math.max(0, rawDuration - 0.04);
      video.pause();

      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        const createScrubTimeline = ({
          scrollEnd,
          scrubValue,
          scaleFrom,
          scaleTo,
          fadeContent,
          fadeCard,
        }) => {
          // Always ensure clean starting visual state when switching breakpoints
          gsap.set(mediaWrapRef.current, { scale: scaleFrom, clearProps: 'transform' });
          gsap.set(mediaWrapRef.current, { scale: scaleFrom });
          if (!fadeContent) {
            gsap.set(contentRef.current, { y: 0, opacity: 1 });
          }
          if (!fadeCard && cardRef.current) {
            gsap.set(cardRef.current, { y: 0, opacity: 1 });
          }

          const proxy = { time: 0 };

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: scrollEnd,
              pin: true,
              scrub: scrubValue,
              refreshPriority: 10,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                if (scrubProgressRef.current) {
                  scrubProgressRef.current.style.transform = `scaleX(${self.progress})`;
                }
              },
            },
          });

          // Direct scroll-to-frame seek (smooth forward & reverse)
          tl.to(
            proxy,
            {
              time: safeDuration,
              ease: 'none',
              duration: 1,
              onUpdate: () => {
                if (video.readyState >= 1) {
                  const target = Math.min(safeDuration, Math.max(0, proxy.time));
                  if (Math.abs(video.currentTime - target) > 0.008) {
                    video.currentTime = target;
                  }
                }
              },
            },
            0
          );

          // Scale strictly tailored per viewport — zero unwanted crop on tablet/mobile
          if (scaleFrom !== scaleTo) {
            tl.fromTo(
              mediaWrapRef.current,
              { scale: scaleFrom },
              { scale: scaleTo, ease: 'none', duration: 1 },
              0
            );
          }

          // Desktop only: ease text aside in the second half so full-bleed consultation shines
          if (fadeContent) {
            tl.to(
              contentRef.current,
              {
                y: -36,
                opacity: 0.18,
                ease: 'power1.inOut',
                duration: 0.48,
              },
              0.44
            );
          }

          if (fadeCard && cardRef.current) {
            tl.to(
              cardRef.current,
              {
                y: -28,
                opacity: 0,
                ease: 'power1.inOut',
                duration: 0.38,
              },
              0.35
            );
          }
        };

        // Desktop (>= 1024px): preserve original full-bleed cinematic animation
        mm.add('(min-width: 1024px)', () =>
          createScrubTimeline({
            scrollEnd: '+=3000',
            scrubValue: 1,
            scaleFrom: 1.03,
            scaleTo: 1.1,
            fadeContent: true,
            fadeCard: true,
          })
        );

        // Tablet (768px - 1023px): composed cinema stage with uncropped doctor & moderate pin distance
        mm.add('(min-width: 768px) and (max-width: 1023px)', () =>
          createScrubTimeline({
            scrollEnd: '+=2000',
            scrubValue: 0.85,
            scaleFrom: 1,
            scaleTo: 1.02,
            fadeContent: false,
            fadeCard: false,
          })
        );

        // Mobile (< 768px): full-frame uncropped video stage, crisp readable text, responsive pin distance
        mm.add('(max-width: 767px)', () =>
          createScrubTimeline({
            scrollEnd: '+=1500',
            scrubValue: 0.75,
            scaleFrom: 1,
            scaleTo: 1,
            fadeContent: false,
            fadeCard: false,
          })
        );

        return () => mm.revert();
      }, section);

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };

    const handleLoadedMetadata = () => {
      video.currentTime = 0;
      setupScrollVideo();
    };

    // Recalculate ScrollTrigger & pin spacers cleanly on resize / orientation change
    const handleViewportChange = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 180);
    };

    if (video.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 0) {
      setupScrollVideo();
    } else {
      video.addEventListener('loadedmetadata', handleLoadedMetadata, { once: true });
    }

    window.addEventListener('resize', handleViewportChange, { passive: true });
    window.addEventListener('orientationchange', handleViewportChange, { passive: true });

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('touchstart', primeVideo);
      window.removeEventListener('resize', handleViewportChange);
      window.removeEventListener('orientationchange', handleViewportChange);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      if (ctx) {
        ctx.revert();
      }
    };
  }, []);

  return (
    <section id="hero" ref={sectionRef} className="hero video-section">
      <div className="hero__media-shell" aria-hidden="true">
        <div ref={mediaWrapRef} className="hero__media-wrap">
          <video
            ref={videoRef}
            className="hero__video"
            src="/videos/hero-consultation.mp4"
            poster="/images/hero-first-frame.jpg"
            muted
            playsInline
            preload="auto"
          />
        </div>
        <div className="hero__scrim" />
        <div className="hero__vignette" />
        <div className="hero__stage-scrub" aria-hidden="true">
          <span className="hero__stage-pill">
            <span className="pulse-dot" />
            <span>Scroll to animate</span>
          </span>
        </div>
      </div>

      {/* Subtle floating medical visual elements (desktop) */}
      <div className="hero__floats" aria-hidden="true">
        <div className="hero__float-icon hero__float-icon--a">
          <HeartPulse size={20} />
        </div>
        <div className="hero__float-icon hero__float-icon--b">
          <Stethoscope size={19} />
        </div>
      </div>

      <div className="container hero__container">
        <div ref={contentRef} className="hero__content">
          <div className="hero__badge hero__reveal-el">
            <span className="pulse-dot" />
            <span>{SITE.tagline}</span>
          </div>

          <h1 className="hero__title">
            <span className="reveal-mask">
              <span className="hero__line-inner">{SITE.heroHeadlineLine1}</span>
            </span>
            <span className="reveal-mask">
              <span className="hero__line-inner hero__title-accent serif-accent">
                {SITE.heroHeadlineLine2}
              </span>
            </span>
          </h1>

          <p className="hero__subtitle hero__reveal-el">{SITE.heroSubtitle}</p>

          <div className="hero__actions hero__reveal-el">
            <a
              href="#appointment"
              className="btn btn--crimson"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#appointment');
              }}
            >
              <span>Book an Appointment</span>
              <ArrowUpRight size={18} />
            </a>
            <a
              href="#cardiology"
              className="btn btn--glass"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#cardiology');
              }}
            >
              <span>Explore Our Services</span>
              <ArrowRight size={18} />
            </a>
          </div>
        </div>

        {/* Minimalist glass medical visual card — zero invented numbers */}
        <aside ref={cardRef} className="hero__card" aria-label="Cardiac care overview">
          <div className="hero__card-top">
            <span className="hero__card-label">
              <ShieldCheck size={15} />
              <span>Cardiac Consultation &amp; Diagnostics</span>
            </span>
            <span className="pulse-dot" />
          </div>
          <div className="hero__card-wave">
            <EcgLine variant="compact" strokeColor="#E02D44" strokeWidth={2.2} live />
          </div>
          <p className="hero__card-caption">
            Evidence-guided cardiology, calm imaging suites, and coordinated patient support.
          </p>
        </aside>
      </div>

      <button
        type="button"
        ref={scrollHintRef}
        className="hero__scroll-hint"
        onClick={() => onNavigate?.('#about')}
        aria-label="Scroll to play hero animation and view About Us"
      >
        <span className="hero__scroll-line" />
        <span className="hero__scroll-label">Scroll to explore</span>
      </button>

      <div className="hero__scrub-track" aria-hidden="true">
        <div ref={scrubProgressRef} className="hero__scrub-fill" />
      </div>

      <div className="hero__ecg-bottom" aria-hidden="true">
        <EcgLine variant="wide" strokeColor="#E02D44" strokeWidth={2} live />
      </div>
    </section>
  );
}
