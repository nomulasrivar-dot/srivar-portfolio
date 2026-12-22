import { useEffect } from 'react';
import { ArrowDown, ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { InlineText } from './InlineText';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} technical case study`}
      onClick={onClose}
    >
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer__header">
          <div>
            <span className="stamp stamp--volt">{project.badge}</span>
            <h2
              style={{
                marginTop: '0.6rem',
                fontSize: '1.45rem',
                fontWeight: 800,
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
              }}
            >
              {project.title}
            </h2>
            <p style={{ marginTop: '0.28rem', color: '#D4D8DF', fontSize: '0.88rem' }}>
              {project.role} · {project.period}
            </p>
          </div>
          <button
            type="button"
            className="drawer__close"
            onClick={onClose}
            aria-label="Close case study drawer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer__body">
          {/* Quick links + metrics */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn--primary btn--sm"
              >
                <Github size={14} />
                {project.links.githubLabel ?? 'Open on GitHub'}
                <ArrowUpRight size={13} />
              </a>
            )}
            {project.links.paperNote && (
              <span className="stamp">{project.links.paperNote}</span>
            )}
          </div>

          <div className="drawer__section">
            <h3 className="drawer__section-title">Executive &amp; Engineering Summary</h3>
            <p style={{ fontSize: '0.96rem', color: '#0F1115', lineHeight: 1.65, fontWeight: 500 }}>
              <InlineText text={project.pitch.engineering.summary} />
            </p>
            <ul
              style={{
                marginTop: '0.75rem',
                paddingLeft: '1.2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem',
                fontSize: '0.9rem',
                color: '#343A42',
              }}
            >
              {project.pitch.deepdive.bullets.map((b, i) => (
                <li key={i}>
                  <InlineText text={b} />
                </li>
              ))}
            </ul>
          </div>

          {project.architecture && (
            <div className="drawer__section">
              <h3 className="drawer__section-title">System Architecture</h3>
              <p style={{ fontSize: '0.88rem', color: '#525963', marginBottom: '0.85rem' }}>
                {project.architecture.caption}
              </p>
              <div className="arch-flow">
                {project.architecture.layers.map((layer, idx) => (
                  <div key={layer.title}>
                    <div className="arch-layer">
                      <div className="arch-layer__title">{layer.title}</div>
                      <div className="arch-layer__items">
                        {layer.items.map((item) => (
                          <span key={item} className="arch-layer__node">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                    {idx < project.architecture!.layers.length - 1 && (
                      <div className="arch-arrow" aria-hidden="true">
                        <ArrowDown size={15} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <p style={{ marginTop: '0.78rem', fontSize: '0.82rem', fontWeight: 600, color: '#343A42' }}>
                Note: <InlineText text={project.architecture.flowNote} />
              </p>
            </div>
          )}

          {project.highlights && (
            <div className="drawer__section">
              <h3 className="drawer__section-title">Key Engineering Highlights</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                {project.highlights.map((h) => (
                  <div
                    key={h.title}
                    style={{
                      padding: '0.72rem 0.9rem',
                      background: '#FAF9F5',
                      border: '1px solid #D7D4CA',
                      borderRadius: '8px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '0.92rem' }}>{h.title}</div>
                    <div style={{ marginTop: '0.2rem', fontSize: '0.86rem', color: '#343A42' }}>
                      <InlineText text={h.detail} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.tradeOffs && (
            <div className="drawer__section">
              <h3 className="drawer__section-title">Technology Trade-Offs (“Why This Tech?”)</h3>
              <div style={{ overflowX: 'auto' }}>
                <table className="tradeoff-table">
                  <thead>
                    <tr>
                      <th>Layer</th>
                      <th>Chosen</th>
                      <th>Considered</th>
                      <th>Engineering Rationale</th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.tradeOffs.map((t) => (
                      <tr key={t.component}>
                        <td style={{ fontWeight: 700 }}>{t.component}</td>
                        <td>
                          <span className="stamp stamp--volt">{t.chosen}</span>
                        </td>
                        <td style={{ color: '#525963' }}>{t.alternative}</td>
                        <td style={{ color: '#343A42' }}>
                          <InlineText text={t.why} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {project.apiEndpoints && (
            <div className="drawer__section">
              <h3 className="drawer__section-title">Representative REST API Contract</h3>
              <div className="api-list">
                {project.apiEndpoints.map((ep) => (
                  <div key={`${ep.method}-${ep.path}`} className="api-row">
                    <span className="api-method">{ep.method}</span>
                    <span className="api-path">{ep.path}</span>
                    <span className="api-note" style={{ color: '#343A42' }}>
                      {ep.note}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.interviewQA && (
            <div className="drawer__section">
              <h3 className="drawer__section-title">Technical Deep-Dive Q&amp;A</h3>
              {project.interviewQA.map((item) => (
                <div key={item.question} className="qa-item">
                  <div className="qa-item__q">
                    <InlineText text={item.question} />
                  </div>
                  <div className="qa-item__a">
                    <InlineText text={item.answer} />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="drawer__section">
            <h3 className="drawer__section-title">Full Technology Stack</h3>
            <div className="tech-row">
              {project.techStack.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
