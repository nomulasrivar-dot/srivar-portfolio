import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { href: '#domains', id: 'domains', label: 'Domains' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#achievements', id: 'achievements', label: 'Research & Awards' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
      setScrolled(y > 24);

      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand" aria-label="Nomula Srivar Reddy home">
          <span className="navbar__mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              {/* Calm horizon arc + upward clarity path + spark */}
              <circle cx="12" cy="12" r="9.5" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.28" />
              <path
                d="M5.5 15.2C8.2 12.2 11.4 10.6 15.2 9.4C16.5 9 17.6 8.4 18.6 7.5"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M12.8 18.2C14.1 15.5 15.7 13.5 18 11.8"
                stroke="#C6A15B"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeOpacity="0.92"
              />
              <circle cx="18.2" cy="6.8" r="2" fill="#C6A15B" />
            </svg>
          </span>
          <span className="navbar__brand-text">{PROFILE.name}</span>
        </a>

        <nav className="navbar__links navbar__desktop-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`navbar__link ${activeId === item.id ? 'navbar__link--active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="icon-link"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="icon-link"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="btn btn--primary btn--sm navbar__desktop-nav"
          >
            <Mail size={14} />
            Email Me
          </a>
          <button
            type="button"
            className="navbar__mobile-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Live scroll-telemetry bar */}
      <div className="scroll-progress" aria-hidden="true">
        <div
          className="scroll-progress__bar"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>

      {open && (
        <div className="navbar__mobile-panel">
          <div className="container">
            <nav className="navbar__links" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`navbar__link ${activeId === item.id ? 'navbar__link--active' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={`mailto:${PROFILE.email}`}
                className="btn btn--primary btn--sm"
                onClick={() => setOpen(false)}
              >
                <Mail size={14} />
                {PROFILE.email}
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
