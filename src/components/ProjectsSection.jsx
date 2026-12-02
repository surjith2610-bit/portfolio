import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const modalPanelRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const { sectionIndex, sectionLabel, heading, categories, items } =
    portfolioData.projects;

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'ALL') return items;
    return items.filter((item) => item.categoryGroup === activeCategory);
  }, [activeCategory, items]);

  const selectedProject = useMemo(
    () => items.find((item) => item.id === selectedProjectId) || null,
    [items, selectedProjectId]
  );

  const selectedIndex = useMemo(
    () => items.findIndex((item) => item.id === selectedProjectId),
    [items, selectedProjectId]
  );

  // Sync deep-link hash (#case-study/<id>)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#case-study/')) {
        const id = hash.replace('#case-study/', '');
        if (items.some((item) => item.id === id)) {
          setSelectedProjectId(id);
          return;
        }
      }
      setSelectedProjectId(null);
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [items]);

  const openCaseStudy = (e, id) => {
    if (e) e.preventDefault();
    setSelectedProjectId(id);
    window.history.replaceState(null, '', `#case-study/${id}`);
  };

  const closeCaseStudy = () => {
    setSelectedProjectId(null);
    if (window.location.hash.startsWith('#case-study/')) {
      window.history.replaceState(null, '', '#projects');
    }
  };

  useEffect(() => {
    if (modalPanelRef.current) {
      modalPanelRef.current.scrollTop = 0;
    }
  }, [selectedProjectId]);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeCaseStudy();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  // GSAP ScrollTrigger animations for cards & parallax
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sectionRef.current;
    if (!el) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.projects-header-animate', {
          y: 26,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            once: true,
          },
        });

        const cards = gsap.utils.toArray('.project-showcase');
        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { x: index === 0 ? 56 : 0, y: index === 0 ? 0 : 40, opacity: 0.15 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: 'top 54%',
                scrub: 0.8,
              },
            }
          );

          const parallaxEl = card.querySelector('.project-visual-parallax');
          if (parallaxEl) {
            gsap.fromTo(
              parallaxEl,
              { yPercent: -4 },
              {
                yPercent: 4,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            );
          }
        });
      }, el);

      return () => ctx.revert();
    });

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      mm.revert();
    };
  }, [filteredProjects]);

  const prevProject =
    selectedIndex > 0 ? items[selectedIndex - 1] : items[items.length - 1];
  const nextProject =
    selectedIndex >= 0 && selectedIndex < items.length - 1
      ? items[selectedIndex + 1]
      : items[0];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="projects-section"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="section-header projects-header-animate">
          <div className="section-kicker">
            <span className="section-kicker-index">{sectionIndex}</span>
            <span className="section-kicker-rule" />
            <span>{sectionLabel}</span>
          </div>
          <span id="projects-heading" className="section-kicker">
            {heading}
          </span>
        </div>

        {/* Category Filter Bar */}
        <div
          className="project-categories projects-header-animate"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count =
              cat.id === 'ALL'
                ? items.length
                : items.filter((item) => item.categoryGroup === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`project-category-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
                data-cursor="FILTER"
              >
                <span>{cat.label}</span>
                <span className="project-category-count">
                  {String(count).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        <div className="projects-stack">
          {filteredProjects.map((project) => {
            const isFeatured = Boolean(project.featured);
            return (
              <article
                key={project.id}
                className={`project-showcase ${
                  isFeatured ? 'project-showcase--featured' : ''
                }`}
              >
                <a
                  href={`#case-study/${project.id}`}
                  onClick={(e) => openCaseStudy(e, project.id)}
                  className="project-visual-wrap"
                  aria-label={`Open ${project.title} case study`}
                  data-cursor="CASE STUDY"
                >
                  <div className="project-visual-parallax">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className={`project-visual ${
                        isFeatured ? 'project-visual--color-subtle' : ''
                      }`}
                      loading={isFeatured ? 'eager' : 'lazy'}
                    />
                  </div>
                  <span className="project-number-badge">
                    PROJECT {project.number}
                  </span>
                  <span className="project-category-badge">
                    {project.categoryBadge}
                  </span>
                </a>

                <div className="project-meta-col">
                  <div className="project-meta-top">
                    <div className="project-huge-number">{project.number}</div>
                    <span className="project-inline-category">
                      {project.categoryBadge}
                    </span>
                  </div>

                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    {project.tagline && (
                      <p className="project-tagline">{project.tagline}</p>
                    )}
                  </div>

                  <p className="project-overview">{project.overview}</p>

                  {/* DINEEASE Design System & Features Highlight */}
                  {isFeatured && project.designSystem && (
                    <div className="dineease-preview-strip">
                      <div className="dineease-swatches">
                        {project.designSystem.colors.map((c) => (
                          <div key={c.hex} className="dineease-swatch">
                            <span
                              className="dineease-swatch-dot"
                              style={{ backgroundColor: c.hex }}
                              aria-hidden="true"
                            />
                            <span className="dineease-swatch-meta">
                              {c.name} · {c.hex}
                            </span>
                          </div>
                        ))}
                      </div>

                      {project.features && (
                        <ul
                          className="dineease-features-mini"
                          aria-label="DINEEASE core design features"
                        >
                          {project.features.map((feat, i) => (
                            <li key={feat}>
                              <span>{String(i + 1).padStart(2, '0')}</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  <div className="project-stack-group">
                    <span className="project-stack-label">
                      {project.stackLabel}
                    </span>
                    <div className="project-stack-tags">
                      {project.stack.map((tech) => (
                        <span key={tech} className="project-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={`#case-study/${project.id}`}
                    className="editorial-btn"
                    onClick={(e) => openCaseStudy(e, project.id)}
                    data-cursor="OPEN"
                  >
                    <span>{project.ctaLabel}</span>
                    <ArrowUpRight size={15} strokeWidth={1.6} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Reader Modal */}
      {selectedProject && (
        <div
          className="editorial-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          data-lenis-prevent="true"
          onClick={closeCaseStudy}
        >
          <div
            ref={modalPanelRef}
            className="editorial-modal-panel editorial-modal-panel--wide"
            data-lenis-prevent="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="editorial-modal-header">
              <div>
                <p className="section-kicker" style={{ marginBottom: '0.6rem' }}>
                  PROJECT {selectedProject.number} / {selectedProject.categoryBadge}
                </p>
                <h3 id="project-modal-title" className="project-title">
                  {selectedProject.title}
                </h3>
                {selectedProject.tagline && (
                  <p className="project-tagline" style={{ marginTop: '0.35rem' }}>
                    {selectedProject.tagline}
                  </p>
                )}
              </div>
              <button
                type="button"
                className="editorial-modal-close"
                onClick={closeCaseStudy}
                aria-label="Close case study"
              >
                <X size={14} strokeWidth={1.6} />
                <span>Close</span>
              </button>
            </div>

            <div className="case-study-hero-frame">
              <img
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                className="case-study-hero-img"
              />
            </div>

            <div className="case-study-meta-bar">
              <div>
                <span className="case-study-meta-label">Category</span>
                <p className="case-study-meta-value">
                  {selectedProject.categoryBadge}
                </p>
              </div>
              <div>
                <span className="case-study-meta-label">
                  {selectedProject.stackLabel}
                </span>
                <p className="case-study-meta-value">
                  {selectedProject.stack.join(' · ')}
                </p>
              </div>
              <div>
                <span className="case-study-meta-label">Status</span>
                <p className="case-study-meta-value">{selectedProject.status}</p>
              </div>
            </div>

            {/* Structured Case Study Content */}
            <div className="case-study-body">
              <section className="case-study-section">
                <h4 className="case-study-section-title">01 / Project Overview</h4>
                <p className="project-overview">
                  {selectedProject.caseStudy.overview}
                </p>
              </section>

              {selectedProject.caseStudy.problemStatement && (
                <section className="case-study-section">
                  <h4 className="case-study-section-title">
                    02 / Problem Statement
                  </h4>
                  <p className="project-overview">
                    {selectedProject.caseStudy.problemStatement}
                  </p>
                </section>
              )}

              {selectedProject.caseStudy.designGoals && (
                <section className="case-study-section">
                  <h4 className="case-study-section-title">03 / Design Goals</h4>
                  <ul className="case-study-list">
                    {selectedProject.caseStudy.designGoals.map((goal) => (
                      <li key={goal}>{goal}</li>
                    ))}
                  </ul>
                </section>
              )}

              {/* DINEEASE Full UI/UX Case Study Sections */}
              {selectedProject.caseStudy.userFlow && (
                <section className="case-study-section">
                  <h4 className="case-study-section-title">04 / User Flow</h4>
                  <div className="case-study-flow-grid">
                    {selectedProject.caseStudy.userFlow.map((node) => (
                      <div key={node.step} className="case-study-flow-node">
                        <span className="case-study-flow-step">{node.step}</span>
                        <h5>{node.title}</h5>
                        <p>{node.detail}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {selectedProject.designSystem && (
                <section className="case-study-section">
                  <h4 className="case-study-section-title">
                    05 / Design System
                  </h4>
                  <div className="case-study-palette-grid">
                    {selectedProject.designSystem.colors.map((swatch) => (
                      <div key={swatch.hex} className="case-study-palette-card">
                        <div
                          className="case-study-palette-block"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <div className="case-study-palette-info">
                          <strong>{swatch.name}</strong>
                          <span>{swatch.hex}</span>
                          <small>{swatch.role}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="project-overview" style={{ marginTop: '1rem' }}>
                    {selectedProject.designSystem.typographyNote}
                  </p>
                </section>
              )}

              {selectedProject.caseStudy.wireframesPlaceholder && (
                <section className="case-study-section">
                  <h4 className="case-study-section-title">
                    06 / Wireframes Placeholder
                  </h4>
                  <div className="case-study-placeholder-box">
                    <Layers size={18} strokeWidth={1.4} />
                    <div>
                      <strong>Editable Figma Wireframe Container</strong>
                      <p>{selectedProject.caseStudy.wireframesPlaceholder}</p>
                    </div>
                  </div>
                </section>
              )}

              {selectedProject.showcaseItems && (
                <section className="case-study-section">
                  <h4 className="case-study-section-title">
                    07 / Final UI Screens (Figma Slots)
                  </h4>
                  <p
                    className="project-overview"
                    style={{ marginBottom: '1rem' }}
                  >
                    {selectedProject.caseStudy.finalScreensNote}
                  </p>
                  <div className="case-study-screens-grid">
                    {selectedProject.showcaseItems.map((screen, idx) => (
                      <div key={screen.title} className="case-study-screen-slot">
                        <div className="case-study-screen-head">
                          <span>
                            SCREEN {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>FIGMA PLACEHOLDER</span>
                        </div>
                        <h5>{screen.title}</h5>
                        <p>{screen.caption}</p>
                        <code>{screen.slotLabel}</code>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {selectedProject.caseStudy.designDecisions && (
                <section className="case-study-section">
                  <h4 className="case-study-section-title">
                    08 / Design Decisions
                  </h4>
                  <div className="editorial-modal-blocks">
                    {selectedProject.caseStudy.designDecisions.map((item) => (
                      <div key={item.title} className="editorial-modal-block">
                        <h4>{item.title}</h4>
                        <p>{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {selectedProject.caseStudy.editableFields && (
                <div className="editorial-modal-blocks">
                  {selectedProject.caseStudy.editableFields.map((field) => (
                    <div key={field.heading} className="editorial-modal-block">
                      <h4>{field.heading}</h4>
                      <p>{field.body}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Case Study Footer Navigation */}
            <div className="case-study-nav-footer">
              <a
                href={`#case-study/${prevProject.id}`}
                onClick={(e) => openCaseStudy(e, prevProject.id)}
                className="case-study-nav-link"
              >
                <ArrowLeft size={14} strokeWidth={1.6} />
                <span>
                  Prev: {prevProject.number} {prevProject.title}
                </span>
              </a>

              <a
                href={`#case-study/${nextProject.id}`}
                onClick={(e) => openCaseStudy(e, nextProject.id)}
                className="case-study-nav-link"
              >
                <span>
                  Next: {nextProject.number} {nextProject.title}
                </span>
                <ArrowRight size={14} strokeWidth={1.6} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
