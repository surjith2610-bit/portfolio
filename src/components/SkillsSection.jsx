import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const [activeSkillId, setActiveSkillId] = useState(
    portfolioData.skills.items[0].id
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sectionRef.current;
    if (!el) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.skills-header-animate', {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            once: true,
          },
        });

        gsap.from('.skill-row', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-list',
            start: 'top 80%',
            once: true,
          },
        });
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const { sectionIndex, sectionLabel, heading, subtext, items } =
    portfolioData.skills;

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="skills-section"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="section-header skills-header-animate">
          <div className="section-kicker">
            <span className="section-kicker-index">{sectionIndex}</span>
            <span className="section-kicker-rule" />
            <span>{sectionLabel}</span>
          </div>
          <span className="section-kicker">05 DISCIPLINES</span>
        </div>

        <div className="skills-top skills-header-animate">
          <h2 id="skills-heading" className="skills-heading">
            {heading}
          </h2>
          <p className="skills-subtext">{subtext}</p>
        </div>

        <ul className="skills-list">
          {items.map((skill) => {
            const isActive = activeSkillId === skill.id;
            return (
              <li
                key={skill.id}
                className={`skill-row ${isActive ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveSkillId(skill.id)}
                onFocus={() => setActiveSkillId(skill.id)}
                onClick={() => setActiveSkillId(skill.id)}
                tabIndex={0}
                data-cursor="FOCUS"
              >
                <span className="skill-index">{skill.index}</span>
                <span className="skill-name">{skill.name}</span>
                <span className="skill-focus">{skill.focus}</span>
                <span className="skill-category">{skill.category}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
