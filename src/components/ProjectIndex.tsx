import { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, Github } from 'lucide-react';
import { DOMAINS, type ProjectItem } from '../data/portfolioData';
import { InlineText } from './InlineText';

interface ProjectIndexProps {
  projects: ProjectItem[];
  onInspect: (project: ProjectItem) => void;
}

/**
 * Luxury editorial Master-Detail project showcase:
 * - Left: calm, scannable hairline index rows (one project focused at a time)
 * - Right: sticky obsidian spotlight preview updating smoothly on hover/focus
 * Clicking any row opens its full Case Study drawer immediately.
 */
export function ProjectIndex({ projects, onInspect }: ProjectIndexProps) {
  const [activeId, setActiveId] = useState<string>(projects[0]?.id ?? '');

  // Keep active preview valid whenever the domain filter changes
  useEffect(() => {
    if (!projects.some((p) => p.id === activeId)) {
      setActiveId(projects[0]?.id ?? '');
    }
  }, [projects, activeId]);

  const activeProject = projects.find((p) => p.id === activeId) ?? projects[0];
  if (!activeProject) return null;

  const isVoltBadge =
    activeProject.badge.includes('LIVE') ||
    activeProject.badge.includes('PUBLISHED') ||
    activeProject.badge.includes('HYBRID');

  const activeIndex = projects.findIndex((p) => p.id === activeProject.id);

  return (
    <div className="proj-showcase">
      {/* LEFT: Sleek hairline ledger index */}
      <div className="proj-list" role="list" aria-label="Projects list">
        {projects.map((project, idx) => {
          const isActive = project.id === activeProject.id;
          const primaryDom = DOMAINS.find((d) => d.id === project.primaryDomain);
          const headlineMetric = project.metrics[0];

          return (
            <button
              key={project.id}
              type="button"
              role="listitem"
              className={`proj-row ${isActive ? 'proj-row--active' : ''}`}
              onMouseEnter={() => setActiveId(project.id)}
              onFocus={() => setActiveId(project.id)}
              onClick={() => onInspect(project)}
            >
              <span className="proj-row__num">{String(idx + 1).padStart(2, '0')}</span>

              <div className="proj-row__main">
                <div className="proj-row__title-line">
                  <span className="proj-row__title">{project.title}</span>
                  <span className="proj-row__year">{project.year}</span>
                </div>
                <p className="proj-row__hook">
                  <InlineText text={project.pitch.recruiter.summary.split(' — ')[0]} />
                </p>
                <div className="proj-row__meta-mobile">
                  {primaryDom && (
                    <span className="proj-row__domain">{primaryDom.shortLabel}</span>
                  )}
                  {headlineMetric && (
                    <span className="proj-row__metric">{headlineMetric.value}</span>
                  )}
                </div>
              </div>

              <div className="proj-row__side">
                {primaryDom && (
                  <span
                    className="domain-pill"
                    style={{
                      background: primaryDom.accentBg,
                      color: primaryDom.accentText,
                      border: `1px solid ${primaryDom.accentText}33`,
                    }}
                  >
                    {primaryDom.shortLabel}
                  </span>
                )}
                {headlineMetric && (
                  <span className="proj-row__metric-pill">{headlineMetric.value}</span>
                )}
              </div>

              <span className="proj-row__arrow" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </button>
          );
        })}
      </div>

      {/* RIGHT: Sticky Obsidian Spotlight Preview */}
      <aside className="proj-spotlight" aria-live="polite" aria-label="Focused project preview">
        <div key={activeProject.id} className="proj-spotlight__inner">
          <div className="proj-spotlight__top">
            <span className="proj-spotlight__idx">
              {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            <span className={`stamp ${isVoltBadge ? 'stamp--volt' : 'stamp--coral'}`}>
              {activeProject.badge}
            </span>
          </div>

          <h3 className="proj-spotlight__title">{activeProject.title}</h3>
          <p className="proj-spotlight__sub">{activeProject.subtitle}</p>

          <p className="proj-spotlight__summary">
            <InlineText text={activeProject.pitch.recruiter.summary} />
          </p>

          <div className="proj-spotlight__metrics">
            {activeProject.metrics.map((m) => (
              <div key={m.label} className="proj-spotlight__metric">
                <div className="proj-spotlight__metric-val">{m.value}</div>
                <div className="proj-spotlight__metric-lbl">{m.label}</div>
              </div>
            ))}
          </div>

          <div className="tech-row" style={{ marginTop: '1.15rem' }}>
            {activeProject.techStack.slice(0, 8).map((t) => (
              <span key={t} className="tech-tag tech-tag--dark">
                {t}
              </span>
            ))}
            {activeProject.techStack.length > 8 && (
              <span className="tech-tag tech-tag--dark">
                +{activeProject.techStack.length - 8}
              </span>
            )}
          </div>

          <div className="proj-spotlight__actions">
            <button
              type="button"
              className="btn btn--volt btn--magnetic"
              onClick={() => onInspect(activeProject)}
            >
              <BookOpen size={15} />
              Open Full Case Study
            </button>

            {activeProject.links.github && (
              <a
                href={activeProject.links.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn--ghost-dark btn--magnetic"
              >
                <Github size={15} />
                {activeProject.links.githubLabel ?? 'GitHub'}
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>

          <p className="proj-spotlight__hint">
            Hover any row on the left to preview · Click to inspect architecture, trade-offs &amp; APIs
          </p>
        </div>
      </aside>
    </div>
  );
}
