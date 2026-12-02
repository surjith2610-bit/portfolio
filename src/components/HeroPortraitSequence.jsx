import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';

export default function HeroPortraitSequence() {
  const rootRef = useRef(null);
  const letters = portfolioData.meta.brand.split('');

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Initial letter-by-letter cinematic hero reveal
        const introTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
        introTl
          .from('.hero-letter', {
            yPercent: 120,
            opacity: 0,
            duration: 0.95,
            stagger: 0.055,
          })
          .from(
            '.hero-role',
            {
              y: 16,
              opacity: 0,
              duration: 0.7,
            },
            '-=0.45'
          )
          .from(
            '.hero-scroll-cue',
            {
              y: 12,
              opacity: 0,
              duration: 0.65,
            },
            '-=0.4'
          );

        // Pinned Hero -> Portrait reveal scroll choreography
        const heroScrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.hero-stage',
            start: 'top top',
            end: '+=85%',
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
          },
        });

        heroScrollTl
          .to(
            '.hero-scroll-cue',
            {
              opacity: 0,
              y: -14,
              duration: 0.25,
            },
            0
          )
          .to(
            '.hero-center-lockup',
            {
              y: '-24vh',
              scale: 0.72,
              opacity: 0.08,
              duration: 0.75,
              ease: 'power2.inOut',
            },
            0
          )
          .to(
            '.hero-bg-transition',
            {
              opacity: 1,
              duration: 0.6,
            },
            0.05
          )
          .to(
            '.hero-portrait-preview',
            {
              opacity: 0.95,
              scale: 1,
              y: 0,
              duration: 0.85,
              ease: 'power2.out',
            },
            0.15
          );

        // Dedicated Portrait section zoom-out + fade-in + copy stagger
        gsap.fromTo(
          '.portrait-image',
          { scale: 1.18, opacity: 0.55 },
          {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.portrait-section',
              start: 'top 88%',
              end: 'center center',
              scrub: 0.9,
            },
          }
        );

        gsap.from('.portrait-reveal-item', {
          y: 34,
          opacity: 0,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.portrait-copy-col',
            start: 'top 80%',
            once: true,
          },
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* Section 1: Cinematic Opening */}
      <section
        id="hero"
        className="hero-stage"
        aria-label="Opening introduction"
      >
        <div className="hero-bg-transition" aria-hidden="true" />

        <div className="hero-portrait-preview" aria-hidden="true">
          <div className="hero-portrait-preview-frame">
            <img
              src={portfolioData.portrait.image}
              alt=""
              loading="eager"
              decoding="async"
            />
          </div>
        </div>

        <div className="hero-center-lockup">
          <p className="hero-role">{portfolioData.meta.role}</p>
          <h1 className="hero-wordmark" aria-label={portfolioData.meta.brand}>
            {letters.map((char, idx) => (
              <span key={`${char}-${idx}`} className="hero-letter-mask">
                <span className="hero-letter">{char}</span>
              </span>
            ))}
          </h1>
        </div>

        <div className="hero-scroll-cue" aria-hidden="true">
          <span>{portfolioData.meta.scrollPrompt}</span>
          <span className="hero-scroll-arrow">↓</span>
        </div>
      </section>

      {/* Section 2: Editorial Portrait */}
      <section
        id="portrait"
        className="portrait-section"
        aria-label="Portrait introduction"
      >
        <div className="container">
          <div className="portrait-grid">
            <div className="portrait-media-col">
              <div className="portrait-crop-frame">
                <img
                  src={portfolioData.portrait.image}
                  alt={portfolioData.portrait.imageAlt}
                  className="portrait-image"
                  loading="eager"
                />
              </div>
              <div className="portrait-caption-bar">
                <span>{portfolioData.portrait.caption}</span>
                <span>{portfolioData.meta.location}</span>
              </div>
            </div>

            <div className="portrait-copy-col">
              <span className="portrait-eyebrow portrait-reveal-item">
                01 / INTRODUCTION
              </span>
              <h2 className="portrait-heading portrait-reveal-item">
                {portfolioData.portrait.headline}
              </h2>
              <div className="portrait-rule portrait-reveal-item" />
              <p className="portrait-statement portrait-reveal-item">
                {portfolioData.portrait.statement}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
