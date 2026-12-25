import { useEffect, useRef } from 'react';
import { ArrowUpRight, BookOpen, Github } from 'lucide-react';
import { DOMAINS, type ProjectItem } from '../data/portfolioData';
import { InlineText } from './InlineText';

interface ProjectDeckProps {
  projects: ProjectItem[];
  onInspect: (project: ProjectItem) => void;
}

/**
 * Lando-Norris-inspired Sticky Stacked Project Deck:
 * - One wide, focused project card visible at a time — never hijacked by mouse hover.
 * - As you scroll slowly down, each card stays cleanly framed while scaling gently back
 *   as the next card glides smoothly up over it.
 * - Alternating Obsidian / Crisp Paper editorial themes for dramatic rhythm.
 * - Both "Open Full Case Study" and "GitHub" buttons are always fully visible inside the card.
 */
export function ProjectDeck({ projects, onInspect }: ProjectDeckProps) {
  const deckRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const jumpRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let raf = 0;
    const updateDeck = () => {
      raf = 0;
      const vh = window.innerHeight;
      const stickyTop = Math.max(88, Math.min(116, vh * 0.12));

      cardRefs.current.forEach((slot, i) => {
        if (!slot) return;
        const inner = slot.firstElementChild as HTMLElement | null;
        if (!inner) return;
        const nextSlot = cardRefs.current[i + 1];
        if (!nextSlot) {
          inner.style.transform = 'scale(1) translate3d(0, 0, 0)';
          inner.style.filter = 'brightness(1)';
          return;
        }
        const nextTop = nextSlot.getBoundingClientRect().top;
        // As next card approaches from bottom of viewport up to stickyTop, recede current card smoothly
        const range = Math.max(260, vh * 0.72);
        const raw = 1 - (nextTop - stickyTop) / range;
        const t = Math.max(0, Math.min(1, raw));
        const eased = t * t * (3 - 2 * t);
        const scale = 1 - eased * 0.068; // subtle depth zoom-out
        const lift = -eased * 10;
        const dim = 1 - eased * 0.18;

        inner.style.transform = `scale(${scale.toFixed(4)}) translate3d(0, ${lift.toFixed(1)}px, 0)`;
        inner.style.filter = `brightness(${dim.toFixed(3)})`;
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateDeck);
    };

    updateDeck();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [projects]);

  const scrollToProject = (idx: number) => {
    const slot = cardRefs.current[idx];
    if (!slot) return;
    const y = slot.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <div className="deck-wrapper" ref={deckRef}>
      {/* Clean quick-jump number bar — click only, zero hover hijacking */}
      <div className="deck-jump" ref={jumpRef} aria-label="Jump to project number">
        <span className="deck-jump__label">JUMP</span>
        <div className="deck-jump__nums">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              className="deck-jump__btn"
              title={p.title}
              onClick={() => scrollToProject(idx)}
            >
              {String(idx + 1).padStart(2, '0')}
            </button>
          ))}
        </div>
        <span className="deck-jump__hint">Scroll gently through each work</span>
      </div>

      {/* Stacked sticky scroll cards */}
      <div className="deck-stack">
        {projects.map((project, idx) => {
          const isDark = idx % 2 === 0;
          const isVoltBadge =
            project.badge.includes('LIVE') ||
            project.badge.includes('PUBLISHED') ||
            project.badge.includes('HYBRID');

          return (
            <div
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="deck-slot"
              style={{ zIndex: idx + 1 }}
            >
              <article className={`deck-card ${isDark ? 'deck-card--dark' : 'deck-card--light'}`}>
                {/* Giant subtle decorative index watermark inside card */}
                <span className="deck-card__wm" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <div className="deck-card__top">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                    <span className="deck-card__counter">
                      {String(idx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                    </span>
                    <span className={`stamp ${isVoltBadge ? 'stamp--volt' : isDark ? 'stamp--dark-coral' : 'stamp--coral'}`}>
                      {project.badge}
                    </span>
                  </div>

                  <span className="deck-card__year">
                    {project.type} · {project.year}
                  </span>
                </div>

                <div className="deck-card__body">
                  {/* Left: Editorial headline + concise summary + visible CTAs */}
                  <div className="deck-card__left">
                    <h3 className="deck-card__title">{project.title}</h3>
                    <p className="deck-card__sub">{project.subtitle}</p>
                    <p className="deck-card__summary">
                      <InlineText text={project.pitch.recruiter.summary} />
                    </p>

                    <div className="deck-card__actions">
                      <button
                        type="button"
                        className={`btn btn--magnetic ${isDark ? 'btn--volt' : 'btn--primary'}`}
                        onClick={() => onInspect(project)}
                      >
                        <BookOpen size={15} />
                        Open Full Case Study
                        <ArrowUpRight size={14} />
                      </button>

                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className={`btn btn--magnetic ${isDark ? 'btn--ghost-dark' : 'btn--secondary'}`}
                        >
                          <Github size={15} />
                          {project.links.githubLabel ?? 'GitHub'}
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right: Clean domain pills, 3 standout metrics & core stack */}
                  <div className="deck-card__right">
                    <div className="deck-card__metrics">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="deck-card__metric">
                          <div className="deck-card__metric-val">{m.value}</div>
                          <div className="deck-card__metric-lbl">{m.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="deck-card__domains">
                      {project.domains.map((domId) => {
                        const dom = DOMAINS.find((d) => d.id === domId);
                        if (!dom) return null;
                        return (
                          <span
                            key={domId}
                            className="domain-pill"
                            style={{
                              background: dom.accentBg,
                              color: dom.accentText,
                              border: `1px solid ${dom.accentText}33`,
                            }}
                          >
                            {dom.shortLabel}
                          </span>
                        );
                      })}
                    </div>

                    <div className="tech-row">
                      {project.techStack.slice(0, 8).map((t) => (
                        <span
                          key={t}
                          className={`tech-tag ${isDark ? 'tech-tag--dark' : ''}`}
                        >
                          {t}
                        </span>
                      ))}
                      {project.techStack.length > 8 && (
                        <span className={`tech-tag ${isDark ? 'tech-tag--dark' : ''}`}>
                          +{project.techStack.length - 8} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
