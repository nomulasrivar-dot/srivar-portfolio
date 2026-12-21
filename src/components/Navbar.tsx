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
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              {/* Calm horizon arc + upward clarity path + spark — representing purpose, simplicity & growth */}
              <circle cx="12" cy="12" r="9.5" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.28" />
              <path
                d="M5.5 15.2C8.2 12.2 11.4 10.6 15.2 9.4C16.5 9 17.6 8.4 18.6 7.5"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M12.8 18.2C14.1 15.5 15.7 13.5 18 11.8"
                stroke="#C9F200"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeOpacity="0.85"
              />
              <circle cx="18.2" cy="6.8" r="2" fill="#C9F200" />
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
