import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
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
import { SignatureBanner } from './components/SignatureBanner';
import { ProjectDeck } from './components/ProjectDeck';
import { ExperienceTimeline } from './components/ExperienceTimeline';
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

  const publicationItem = ACHIEVEMENTS[0];
  const honorRollItems = ACHIEVEMENTS.slice(1);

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
            02 / PROJECTS — LANDO-STYLE SIGNATURE ZOOM + STICKY DECK
            ============================================================ */}
        <section id="projects" className="section section--bordered section--relative section--sticky-ok">
          <span className="section-watermark" aria-hidden="true">02</span>
          <div className="container">
            <SignatureBanner />

            <Reveal className="section__header">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  02 / Selected Projects &amp; Case Studies
                </span>
                <h2 className="section__title">
                  {activeDomainMeta ? activeDomainMeta.label : 'One project at a time.'}
                </h2>
                <p className="section__subtitle">
                  Scroll down smoothly — each project glides into full focus with its impact, tech stack, GitHub link, and full Case Study button right in front of you. No hover jumping.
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

            <ProjectDeck projects={visibleProjects} onInspect={setSelectedProject} />
          </div>
        </section>

        {/* ============================================================
            03 / EXPERIENCE — FULL-WIDTH SCROLL-DRAWN TIMELINE
            ============================================================ */}
        <section id="experience" className="section section--obsidian section--relative">
          <span className="section-watermark section-watermark--dark" aria-hidden="true">03</span>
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

            <ExperienceTimeline onOpenProject={openProjectById} />
          </div>
        </section>

        {/* ============================================================
            04 / TECHNICAL STACK — MINIMALIST EDITORIAL LEDGER
            ============================================================ */}
        <section id="skills" className="section section--relative">
          <span className="section-watermark" aria-hidden="true">04</span>
          <div className="container">
            <Reveal className="section__header">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  04 / Technical Stack &amp; Fundamentals
                </span>
                <h2 className="section__title">Skills organized by layer.</h2>
                <p className="section__subtitle">
                  Strong CS fundamentals (DSA, OOP, DBMS, OS, Networks) paired with modern web, mobile, backend, cloud, and ML stacks.
                </p>
              </div>
            </Reveal>

            <div className="skill-ledger">
              {SKILL_GROUPS.map((group, idx) => (
                <Reveal key={group.title} delay={idx * 55}>
                  <div className="skill-ledger__row">
                    <div className="skill-ledger__left">
                      <span className="skill-ledger__idx">{String(idx + 1).padStart(2, '0')}</span>
                      <h3 className="skill-ledger__title">{group.title}</h3>
                    </div>
                    <div className="skill-ledger__items">
                      {group.items.map((item) => (
                        <span key={item} className="skill-ledger__chip">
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
            05 / PUBLICATIONS, COMPETITIONS & LEADERSHIP — HONOR ROLL
            ============================================================ */}
        <section id="achievements" className="section section--bordered section--relative">
          <span className="section-watermark" aria-hidden="true">05</span>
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

            {/* Featured ICTCon 2025 Research Banner */}
            <Reveal variant="scale">
              <article className="pub-banner">
                <div>
                  <span className="stamp stamp--volt">
                    <Award size={12} />
                    {publicationItem.stamp} · {publicationItem.period}
                  </span>
                  <h3 className="pub-banner__title">{publicationItem.title}</h3>
                  <p className="pub-banner__org">{publicationItem.org}</p>
                  <p className="pub-banner__detail">{publicationItem.detail}</p>
                </div>

                <div className="pub-banner__right">
                  <div className="pub-banner__stats">
                    <div>
                      <div className="pub-banner__stat-val">0.9329</div>
                      <div className="pub-banner__stat-lbl">Dice Score</div>
                    </div>
                    <div>
                      <div className="pub-banner__stat-val">0.8492</div>
                      <div className="pub-banner__stat-lbl">IoU Score</div>
                    </div>
                    <div>
                      <div className="pub-banner__stat-val">96.86%</div>
                      <div className="pub-banner__stat-lbl">Accuracy</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '1.1rem' }}>
                    <button
                      type="button"
                      className="btn btn--volt btn--sm btn--magnetic"
                      onClick={() => openProjectById('resdenseatt-unet')}
                    >
                      Read Research Case Study
                      <ArrowUpRight size={14} />
                    </button>
                    <a
                      href="https://github.com/nomulasrivar-dot/ResDenseAtt-UNet-Dental-Segmentation"
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--ghost-dark btn--sm btn--magnetic"
                    >
                      <Github size={14} />
                      View Paper Code
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Editorial Honor Roll */}
            <div className="honor-roll">
              {honorRollItems.map((ach, idx) => (
                <Reveal key={ach.id} delay={idx * 65}>
                  <article className="honor-row">
                    <span className="honor-row__period">{ach.period}</span>
                    <div className="honor-row__main">
                      <h3 className="honor-row__title">{ach.title}</h3>
                      <p className="honor-row__org">
                        {ach.org} — <span className="honor-row__detail">{ach.detail}</span>
                      </p>
                    </div>
                    <span className="stamp stamp--coral">{ach.stamp}</span>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Clean inline education footer strip */}
            <Reveal delay={100}>
              <div className="edu-strip">
                {PROFILE.education.map((edu) => (
                  <div key={edu.school} className="edu-strip__item">
                    <span className="eyebrow">Education · {edu.period}</span>
                    <div className="edu-strip__school">{edu.school}</div>
                    <div className="edu-strip__degree">
                      {edu.degree} — <strong>{edu.score}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ============================================================
          OBSIDIAN CONTACT FOOTER
          ============================================================ */}
      <footer id="contact" className="section section--obsidian" style={{ paddingBottom: '2.5rem' }}>
        <div className="container">
          <Reveal variant="scale">
            <div className="contact-card contact-card--signed">
              {/* subtle low-opacity background watermark signature */}
              <img
                src="./signature-white.png"
                alt=""
                aria-hidden="true"
                className="contact-card__wm-sig"
                draggable={false}
              />

              <div className="contact-card__content">
                <span className="eyebrow eyebrow--light">
                  <span className="eyebrow-dot eyebrow-dot--volt pulse-dot" />
                  06 / The Builder Behind the Code
                </span>
                <h2 className="contact-card__headline">
                  Still learning. Always shipping.
                </h2>
                <p className="contact-card__bio">
                  Co-founded a 10-minute delivery startup live on Google Play &amp; App Store, engineered concurrency-safe Java &amp; Django backends, built offline-first Kotlin apps, shipped hybrid RAG pipelines at Sourcesys, and published deep learning research at ICTCon 2025. Obsessed with harder problems, cleaner systems, and whatever comes next.
                </p>

                <div className="contact-sig-row">
                  <img
                    src="./signature-gold.png"
                    alt="Nomula Srivar Reddy signature"
                    className="contact-sig-img"
                    draggable={false}
                  />
                  <span className="contact-sig-caption">Nomula Srivar Reddy · Bengaluru</span>
                </div>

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

              <div className="contact-links contact-card__content">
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
