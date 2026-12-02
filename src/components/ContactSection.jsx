import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ContactSection({ onNavigate }) {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sectionRef.current;
    if (!el) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.contact-animate', {
          y: 36,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 74%',
            once: true,
          },
        });
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const { sectionIndex, sectionLabel, heading, subtext, email, socials } =
    portfolioData.contact;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; fallback to mailto
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="section-header contact-animate">
          <div className="section-kicker">
            <span className="section-kicker-index">{sectionIndex}</span>
            <span className="section-kicker-rule" />
            <span>{sectionLabel}</span>
          </div>
          <span className="section-kicker">{portfolioData.meta.availability}</span>
        </div>

        <div className="contact-main">
          <h2 id="contact-heading" className="contact-heading contact-animate">
            {heading}
          </h2>
          <p className="contact-subtext contact-animate">{subtext}</p>

          <div className="contact-actions contact-animate">
            <a
              href={`mailto:${email}`}
              className="editorial-btn"
              data-cursor="EMAIL"
            >
              <Mail size={15} strokeWidth={1.6} />
              <span>Email Me</span>
            </a>

            <button
              type="button"
              className="contact-copy-btn"
              onClick={handleCopyEmail}
              data-cursor="COPY"
            >
              {copied ? (
                <>
                  <Check size={14} strokeWidth={1.6} />
                  <span>Copied {email}</span>
                </>
              ) : (
                <>
                  <Copy size={14} strokeWidth={1.6} />
                  <span>{email}</span>
                </>
              )}
            </button>
          </div>

          <div className="contact-socials contact-animate">
            <a
              href={`mailto:${email}`}
              className="contact-social-link"
              data-cursor="MAIL"
            >
              <div>
                <p className="contact-social-label">Direct Email</p>
                <p className="contact-social-handle">{email}</p>
              </div>
              <ArrowUpRight size={18} strokeWidth={1.4} />
            </a>

            {socials.map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
                data-cursor="OPEN"
              >
                <div>
                  <p className="contact-social-label">{item.label}</p>
                  <p className="contact-social-handle">{item.handle}</p>
                </div>
                <ArrowUpRight size={18} strokeWidth={1.4} />
              </a>
            ))}
          </div>
        </div>

        <div className="contact-footer">
          <span>© 2026 {portfolioData.meta.brand} — ALL RIGHTS RESERVED</span>
          <button
            type="button"
            className="back-to-top-btn"
            onClick={() => onNavigate('#hero')}
            data-cursor="TOP"
          >
            <span>Back to Top</span>
            <ArrowUp size={13} strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </footer>
  );
}
