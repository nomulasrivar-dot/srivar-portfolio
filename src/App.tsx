import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  DOMAINS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type DomainId,
  type ProjectItem,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { WelcomeCurtain } from './components/WelcomeCurtain';
import { DomainMarquee } from './components/DomainMarquee';
import { DomainExplorer } from './components/DomainExplorer';
import { ProjectCard } from './components/ProjectCard';
import { ProjectDrawer } from './components/ProjectDrawer';
import { Reveal } from './components/Reveal';
import { CountUp } from './components/CountUp';

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activeDomain, setActiveDomain] = useState<DomainId>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copied, setCopied] = useState(false);
  const heroLeftRef = useRef<HTMLDivElement>(null);
  const heroDossierRef = useRef<HTMLElement>(null);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  // Subtle GPU-accelerated scroll parallax on the hero columns
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 650);
        if (heroLeftRef.current) {
          heroLeftRef.current.style.transform = `translate3d(0, ${(y * 0.08).toFixed(1)}px, 0)`;
          heroLeftRef.current.style.opacity = `${Math.max(0.28, 1 - y / 780).toFixed(3)}`;
        }
        if (heroDossierRef.current) {
          heroDossierRef.current.style.transform = `translate3d(0, ${(y * -0.055).toFixed(1)}px, 0)`;
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const visibleProjects = useMemo(() => {
    if (activeDomain === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.domains.includes(activeDomain));
  }, [activeDomain]);

  const activeDomainMeta = useMemo(() => {
    if (activeDomain === 'all') return null;
    return DOMAINS.find((d) => d.id === activeDomain) ?? null;
  }, [activeDomain]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const openProjectById = (id?: string) => {
    if (!id) return;
    const found = PROJECTS.find((p) => p.id === id);
    if (found) setSelectedProject(found);
  };

  const handleExpSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div id="top">
      <WelcomeCurtain onComplete={handleIntroComplete} />
      <Navbar />

      <main>
        {/* ============================================================
            HERO — HIGH-CONTRAST EDITORIAL + RECRUITER DOSSIER
            ============================================================ */}
        <section className={`hero ${introDone ? 'hero--ready' : 'hero--waiting'}`}>
          <div className="container hero__grid">
            <div ref={heroLeftRef} className="hero__parallax-col">
              <div className="hero__badges hero-seq hero-seq--1">
                <span className="stamp stamp--volt">
                  <span className="eyebrow-dot pulse-dot" style={{ background: '#0F1115' }} />
                  Open to 2026 Roles
                </span>
                <span className="stamp">B.Tech CSE · Amrita Bengaluru</span>
                <span className="stamp stamp--coral">ICTCon 2025 Author</span>
              </div>

              <h1 className="hero__name hero__name--serif hero__name--single hero-seq hero-seq--2">
                Nomula Srivar Reddy.
              </h1>

              <p className="hero__role hero-seq hero-seq--3">
                Full-Stack · Backend Systems · Native Android · AI / ML &amp; Data Science
              </p>

              <div className="hero__pitch-box hero-seq hero-seq--4">
                <div className="hero__pitch-meta">
                  <span className="eyebrow">
                    <Sparkles size={13} />
                    Engineering Profile
                  </span>
                  <span className="stamp">Impact &amp; Architecture</span>
                </div>
                <p className="hero__pitch-text">{PROFILE.heroPitch.recruiter}</p>
              </div>

              <div className="hero__cta-row hero-seq hero-seq--5">
                <a href="#projects" className="btn btn--primary btn--magnetic">
                  Explore Projects by Domain
                  <ArrowDownRight size={16} />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--secondary btn--magnetic"
                >
                  <Github size={16} />
                  GitHub
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--secondary btn--magnetic"
                >
                  <Linkedin size={16} />
                  LinkedIn
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <aside
              ref={heroDossierRef}
              className="dossier hero__parallax-col hero-seq hero-seq--dossier"
              aria-label="Candidate snapshot dossier"
            >
              <div className="dossier__top">
                <span className="dossier__title">Candidate Snapshot</span>
                <span className="stamp stamp--volt">Verified Profile</span>
              </div>

              <div className="dossier__stats">
                {PROFILE.quickStats.map((stat) => {
                  const num = parseInt(stat.value, 10);
                  const isNumeric = !Number.isNaN(num) && String(num) === stat.value;
                  return (
                    <div key={stat.label} className="dossier__stat">
                      <div className="dossier__stat-val">
                        {isNumeric ? <CountUp target={num} start={introDone} /> : stat.value}
                      </div>
                      <div className="dossier__stat-label">{stat.label}</div>
                      <div className="dossier__stat-sub">{stat.sub}</div>
                    </div>
                  );
                })}
              </div>

              <div className="dossier__edu">
                <div className="dossier__edu-label">Education</div>
                <div className="dossier__edu-main">{PROFILE.education[0].school}</div>
                <div className="dossier__edu-sub">
                  {PROFILE.education[0].degree} · {PROFILE.education[0].period} ·{' '}
                  {PROFILE.education[0].score}
                </div>
              </div>

              <div className="dossier__contact">
                <a href={`mailto:${PROFILE.email}`} className="dossier__contact-item">
                  <Mail size={15} />
                  <span>{PROFILE.email}</span>
                </a>
                <a href={`tel:${PROFILE.phone}`} className="dossier__contact-item">
                  <Phone size={15} />
                  <span>{PROFILE.phone}</span>
                </a>
                <div className="dossier__contact-item">
                  <MapPin size={15} />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ============================================================
            VELOCITY-REACTIVE KINETIC MARQUEE (LANDO NORRIS STYLE)
            ============================================================ */}
        <DomainMarquee />

        {/* ============================================================
            INTERACTIVE DOMAIN EXPLORER (SPENCER HONG INSPIRED)
            ============================================================ */}
        <section id="domains" className="section">
          <div className="container">
            <Reveal className="section__header">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  01 / Engineering Domains Map
                </span>
                <h2 className="section__title">Every domain I build across.</h2>
                <p className="section__subtitle">
                  Click any node on the constellation map — or use the filter pills below — to inspect the stack and jump directly to matching production projects, internships, and published research.
                </p>
              </div>
            </Reveal>

            <Reveal delay={90} variant="scale">
              <DomainExplorer activeDomain={activeDomain} onSelectDomain={setActiveDomain} />
            </Reveal>
          </div>
        </section>

        {/* ============================================================
            PROJECTS SHOWCASE GROUPED BY ENGINEERING DOMAIN
            ============================================================ */}
        <section id="projects" className="section section--bordered">
          <div className="container">
            <Reveal className="section__header">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  02 / Selected Projects &amp; Case Studies
                </span>
                <h2 className="section__title">
                  {activeDomainMeta ? activeDomainMeta.label : 'All Engineering Domains'}
                </h2>
                <p className="section__subtitle">
                  {activeDomainMeta
                    ? activeDomainMeta.description
                    : 'Every project links straight to its GitHub repository or live context. Click “Case Study” on any card for architecture diagrams, tech trade-offs, APIs, and technical deep-dives.'}
                </p>
              </div>
              <span className="stamp">
                Showing {visibleProjects.length} of {PROJECTS.length}
              </span>
            </Reveal>

            <Reveal delay={60}>
              <div className="domain-chips" role="tablist" aria-label="Filter projects by engineering domain">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDomain === 'all'}
                  className={`domain-chip ${activeDomain === 'all' ? 'domain-chip--active' : ''}`}
                  onClick={() => setActiveDomain('all')}
                >
                  All Domains
                  <span className="domain-chip__count">{PROJECTS.length}</span>
                </button>

                {DOMAINS.map((dom) => {
                  const count = PROJECTS.filter((p) => p.domains.includes(dom.id)).length;
                  const active = activeDomain === dom.id;
                  return (
                    <button
                      key={dom.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`domain-chip ${active ? 'domain-chip--active' : ''}`}
                      onClick={() => setActiveDomain(dom.id)}
                    >
                      {dom.shortLabel}
                      <span className="domain-chip__count">{count}</span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <div className="projects-grid">
              {visibleProjects.map((project, idx) => (
                <Reveal key={project.id} delay={(idx % 2) * 85} className="reveal-stretch">
                  <ProjectCard
                    project={project}
                    pitchMode="engineering"
                    onInspect={setSelectedProject}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            OBSIDIAN EXPERIENCE BAND (LANDO NORRIS CONTRAST)
            ============================================================ */}
        <section id="experience" className="section section--obsidian">
          <div className="container">
            <Reveal className="section__header">
              <div>
                <span className="eyebrow eyebrow--light">
                  <span className="eyebrow-dot eyebrow-dot--volt pulse-dot" />
                  03 / Work &amp; Startup Experience
                </span>
                <h2 className="section__title">Shipped in production, not just notebooks.</h2>
                <p className="section__subtitle">
                  Combining hands-on startup co-founding with software engineering and data science internships across Bengaluru.
                </p>
              </div>
            </Reveal>

            <div className="exp-timeline">
              {EXPERIENCES.map((exp, idx) => (
                <Reveal key={exp.id} delay={idx * 95} className="reveal-stretch">
                  <article className="exp-card exp-card--spotlight" onMouseMove={handleExpSpotlight}>
                    <div>
                      <div className="exp-card__head">
                        <span className="exp-card__period">{exp.period}</span>
                        <span className="stamp stamp--volt">{exp.highlightBadge}</span>
                      </div>

                      <h3 className="exp-card__company">{exp.company}</h3>
                      <p className="exp-card__role">
                        {exp.role} · {exp.location}
                      </p>

                      <ul className="exp-card__bullets">
                        {exp.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                      <div className="tech-row">
                        {exp.tech.slice(0, 6).map((t) => (
                          <span key={t} className="tech-tag tech-tag--dark">
                            {t}
                          </span>
                        ))}
                      </div>
                      {exp.relatedProjectId && (
                        <button
                          type="button"
                          className="btn btn--ghost-dark btn--sm"
                          style={{ alignSelf: 'flex-start' }}
                          onClick={() => openProjectById(exp.relatedProjectId)}
                        >
                          <BookOpen size={14} />
                          Open Project Case Study
                        </button>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            TECHNICAL SKILLS MATRIX
            ============================================================ */}
        <section id="skills" className="section">
          <div className="container">
            <Reveal className="section__header">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  04 / Technical Stack &amp; Fundamentals
                </span>
                <h2 className="section__title">Skills organized by layer.</h2>
                <p className="section__subtitle">
                  Spanning strong CS fundamentals (DSA, OOP, DBMS, OS, Networks) through modern web, mobile, backend, cloud, and ML stacks.
                </p>
              </div>
            </Reveal>

            <div className="skills-grid">
              {SKILL_GROUPS.map((group, idx) => (
                <Reveal key={group.title} delay={(idx % 3) * 70} className="reveal-stretch">
                  <div className="skill-group skill-group--animated">
                    <h3 className="skill-group__title">{group.title}</h3>
                    <div className="tech-row">
                      {group.items.map((item) => (
                        <span key={item} className="tech-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            PUBLICATIONS, COMPETITIONS & LEADERSHIP
            ============================================================ */}
        <section id="achievements" className="section section--bordered">
          <div className="container">
            <Reveal className="section__header">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  05 / Publications, Competitions &amp; Leadership
                </span>
                <h2 className="section__title">Research credibility &amp; community impact.</h2>
              </div>
            </Reveal>

            <div className="achievements-grid">
              {ACHIEVEMENTS.map((ach, idx) => (
                <Reveal
                  key={ach.id}
                  delay={(idx % 2) * 85}
                  className={idx === 0 ? 'ach-reveal-wide' : 'reveal-stretch'}
                >
                  <article className={`ach-card ${idx === 0 ? 'ach-card--wide' : ''}`}>
                    <div className="ach-card__top">
                      <span className={`stamp ${ach.category === 'Publication' ? 'stamp--volt' : 'stamp--coral'}`}>
                        <Award size={12} />
                        {ach.stamp}
                      </span>
                      <span className="project-card__year">
                        {ach.category} · {ach.period}
                      </span>
                    </div>
                    <h3 className="ach-card__title">{ach.title}</h3>
                    <div className="ach-card__org">{ach.org}</div>
                    <p className="ach-card__detail">{ach.detail}</p>
                  </article>
                </Reveal>
              ))}
            </div>

            <div
              style={{
                marginTop: '1.5rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '1rem',
              }}
            >
              {PROFILE.education.map((edu, idx) => (
                <Reveal key={edu.school} delay={idx * 80}>
                  <div
                    style={{
                      background: '#FFFFFF',
                      border: '1.5px solid #0F1115',
                      borderRadius: '12px',
                      padding: '1.1rem 1.25rem',
                      height: '100%',
                    }}
                  >
                    <div className="eyebrow">Education · {edu.period}</div>
                    <div style={{ marginTop: '0.35rem', fontWeight: 800, fontSize: '1rem' }}>
                      {edu.school}
                    </div>
                    <div style={{ marginTop: '0.15rem', fontSize: '0.88rem', color: '#343A42' }}>
                      {edu.degree} — <strong>{edu.score}</strong>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ============================================================
          OBSIDIAN CONTACT FOOTER
          ============================================================ */}
      <footer id="contact" className="section section--obsidian" style={{ paddingBottom: '2.5rem' }}>
        <div className="container">
          <Reveal variant="scale">
            <div className="contact-card">
              <div>
                <span className="eyebrow eyebrow--light">
                  <span className="eyebrow-dot eyebrow-dot--volt pulse-dot" />
                  06 / Let&apos;s Connect
                </span>
                <h2
                  style={{
                    marginTop: '0.55rem',
                    fontSize: 'clamp(1.85rem, 3.6vw, 2.85rem)',
                    fontWeight: 800,
                    lineHeight: 1.06,
                    letterSpacing: '-0.035em',
                  }}
                >
                  Hiring for Software Engineering, Full-Stack, or AI/ML?
                </h2>
                <p
                  style={{
                    marginTop: '0.75rem',
                    fontSize: '1rem',
                    color: '#D4D8DF',
                    maxWidth: '52ch',
                  }}
                >
                  I respond quickly to engineering hiring teams, founders, and recruiters. Reach out directly by email or connect on LinkedIn &amp; GitHub.
                </p>

                <a href={`mailto:${PROFILE.email}`} className="contact-email">
                  {PROFILE.email}
                </a>

                <div style={{ marginTop: '1.25rem', display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
                  <button type="button" className="btn btn--volt btn--magnetic" onClick={handleCopyEmail}>
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    {copied ? 'Email Copied!' : 'Copy Email Address'}
                  </button>
                  <a href={`mailto:${PROFILE.email}`} className="btn btn--ghost-dark btn--magnetic">
                    <Mail size={16} />
                    Open Mail App
                  </a>
                </div>
              </div>

              <div className="contact-links">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link-row"
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Linkedin size={18} />
                    LinkedIn Profile
                  </span>
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link-row"
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Github size={18} />
                    github.com/nomulasrivar-dot
                  </span>
                  <ArrowUpRight size={16} />
                </a>

                <a href={`tel:${PROFILE.phone}`} className="contact-link-row">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Phone size={18} />
                    {PROFILE.phone}
                  </span>
                  <ArrowUpRight size={16} />
                </a>

                <div className="contact-link-row" style={{ cursor: 'default' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                    <MapPin size={18} />
                    Bengaluru, Karnataka, India
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="footer-bottom">
            <span>© 2026 {PROFILE.name}. Designed for recruiter clarity &amp; engineering depth.</span>
            <span>Email: {PROFILE.email}</span>
          </div>
        </div>
      </footer>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {copied && (
        <div className="toast" role="status" aria-live="polite">
          Copied {PROFILE.email} to clipboard
        </div>
      )}
    </div>
  );
}

export default App;
