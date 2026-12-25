import { useRef } from 'react';
import { ArrowUpRight, BookOpen, Github } from 'lucide-react';
import { DOMAINS, type PitchMode, type ProjectItem } from '../data/portfolioData';
import { InlineText } from './InlineText';

interface ProjectCardProps {
  project: ProjectItem;
  pitchMode: PitchMode;
  onInspect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, pitchMode, onInspect }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const activePitch = project.pitch[pitchMode];
  const isVoltBadge =
    project.badge.includes('LIVE') ||
    project.badge.includes('PUBLISHED') ||
    project.badge.includes('HYBRID');

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    const rx = ((y - rect.height / 2) / (rect.height / 2)) * -1.8;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 1.8;
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <article
      ref={cardRef}
      className="project-card spotlight-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="project-card__content">
        <div className="project-card__top">
          <span className={`stamp ${isVoltBadge ? 'stamp--volt' : 'stamp--coral'}`}>
            {project.badge}
          </span>
          <span className="project-card__year">
            {project.type} · {project.year}
          </span>
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__subtitle">{project.subtitle}</p>

        <p className="project-card__summary">
          <InlineText text={activePitch.summary} />
        </p>

        <ul className="project-card__bullets">
          {activePitch.bullets.map((bullet, idx) => (
            <li key={idx}>
              <InlineText text={bullet} />
            </li>
          ))}
        </ul>
      </div>

      <div className="project-card__content" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div className="project-card__metrics">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <div className="metric__val">{metric.value}</div>
              <div className="metric__label">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="tech-row">
          {project.techStack.slice(0, 7).map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
          {project.techStack.length > 7 && (
            <span className="tech-tag">+{project.techStack.length - 7} more</span>
          )}
        </div>

        <div className="project-card__footer">
          <div className="project-card__domains">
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

          <div className="project-card__actions">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary btn--sm"
              >
                <Github size={14} />
                {project.links.githubLabel ?? 'GitHub'}
                <ArrowUpRight size={13} />
              </a>
            )}
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => onInspect(project)}
            >
              <BookOpen size={14} />
              Case Study
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
