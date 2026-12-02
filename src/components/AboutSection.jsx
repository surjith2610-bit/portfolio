import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sectionRef.current;
    if (!el) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.about-animate', {
          y: 30,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 76%',
            once: true,
          },
        });
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const { sectionIndex, sectionLabel, headline, intro, facts } =
    portfolioData.about;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-section"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="section-header about-animate">
          <div className="section-kicker">
            <span className="section-kicker-index">{sectionIndex}</span>
            <span className="section-kicker-rule" />
            <span>{sectionLabel}</span>
          </div>
          <span className="section-kicker">{portfolioData.meta.location}</span>
        </div>

        <div className="about-grid">
          <div>
            <h2 id="about-heading" className="about-headline about-animate">
              {headline}
            </h2>
            <p className="about-intro about-animate">{intro}</p>
          </div>

          <dl className="about-facts">
            {facts.map((fact) => (
              <div key={fact.label} className="about-fact-row about-animate">
                <dt className="about-fact-label">{fact.label}</dt>
                <dd className="about-fact-value">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
