import { useState } from 'react';
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { href: '#domains', label: 'Domains' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#achievements', label: 'Research & Awards' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand" aria-label="Nomula Srivar Reddy home">
          <span className="navbar__mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z"
                stroke="#C9F200"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="12" r="3" fill="#C9F200" />
              <path
                d="M12 2.5V9M20 7.1L14.6 10.5M20 16.9L14.6 13.5M12 21.5V15M4 16.9L9.4 13.5M4 7.1L9.4 10.5"
                stroke="#C9F200"
                strokeWidth="1.2"
                strokeOpacity="0.55"
              />
            </svg>
          </span>
          <span className="navbar__brand-text">{PROFILE.name}</span>
        </a>

        <nav className="navbar__links navbar__desktop-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="navbar__link">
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

      {open && (
        <div className="navbar__mobile-panel">
          <div className="container">
            <nav className="navbar__links" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="navbar__link"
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
