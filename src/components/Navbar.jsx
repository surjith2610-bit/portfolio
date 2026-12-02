import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar({ onNavigate }) {
  const [visible, setVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.42);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`site-nav ${visible ? 'is-visible' : ''}`}
        aria-label="Primary navigation"
      >
        <a
          href="#hero"
          className="nav-brand"
          onClick={(e) => handleLinkClick(e, '#hero')}
          data-cursor="TOP"
        >
          {portfolioData.meta.brand}
        </a>

        <nav className="nav-links" aria-label="Section links">
          {portfolioData.navLinks.slice(1).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={(e) => handleLinkClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="nav-mobile-toggle"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
        >
          <Menu size={14} strokeWidth={1.5} />
          <span>Menu</span>
        </button>
      </header>

      <div
        className={`mobile-menu-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          className="mobile-menu-close"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation menu"
        >
          <X size={14} strokeWidth={1.5} />
          <span>Close</span>
        </button>

        <nav className="mobile-menu-list" aria-label="Mobile section links">
          {portfolioData.navLinks.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-menu-link"
              onClick={(e) => handleLinkClick(e, item.href)}
            >
              <span className="mobile-menu-index">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
