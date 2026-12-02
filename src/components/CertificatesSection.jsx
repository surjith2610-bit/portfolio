import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function CertificatesSection() {
  const sectionRef = useRef(null);
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sectionRef.current;
    if (!el) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.cert-animate', {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            once: true,
          },
        });
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!previewCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewCert]);

  const { sectionIndex, sectionLabel, heading, items } =
    portfolioData.certificates;

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="certificates-section"
      aria-labelledby="certificates-heading"
    >
      <div className="container">
        <div className="section-header cert-animate">
          <div className="section-kicker">
            <span className="section-kicker-index">{sectionIndex}</span>
            <span className="section-kicker-rule" />
            <span>{sectionLabel}</span>
          </div>
          <span id="certificates-heading" className="section-kicker">
            {heading}
          </span>
        </div>

        {items.map((cert) => (
          <div key={cert.id} className="certificate-row cert-animate">
            <div>
              <p className="certificate-provider">
                {cert.index} / {cert.provider}
              </p>
              <h3 className="certificate-title">{cert.courseTitle}</h3>
              <p className="certificate-note">{cert.note}</p>
              <button
                type="button"
                className="editorial-btn"
                onClick={() => setPreviewCert(cert)}
                data-cursor="VIEW"
              >
                <Award size={15} strokeWidth={1.5} />
                <span>Inspect Certificate Frame</span>
              </button>
            </div>

            <button
              type="button"
              className="certificate-preview-btn"
              onClick={() => setPreviewCert(cert)}
              aria-label={`Inspect ${cert.provider} certificate placeholder`}
              data-cursor="ZOOM"
            >
              <img
                src={cert.image}
                alt={cert.imageAlt}
                className="certificate-preview-img"
                loading="lazy"
              />
            </button>
          </div>
        ))}
      </div>

      {previewCert && (
        <div
          className="editorial-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="editorial-modal-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="editorial-modal-header">
              <div>
                <p className="section-kicker" style={{ marginBottom: '0.5rem' }}>
                  {previewCert.provider} — {previewCert.status}
                </p>
                <h3
                  id="cert-modal-title"
                  className="certificate-title"
                  style={{ marginBottom: 0 }}
                >
                  {previewCert.courseTitle}
                </h3>
              </div>
              <button
                type="button"
                className="editorial-modal-close"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
              >
                <X size={14} strokeWidth={1.6} />
                <span>Close</span>
              </button>
            </div>

            <img
              src={previewCert.image}
              alt={previewCert.imageAlt}
              style={{
                width: '100%',
                border: '1px solid var(--border-hairline)',
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
