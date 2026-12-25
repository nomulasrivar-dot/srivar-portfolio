import { useEffect, useRef } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ExperienceTimelineProps {
  onOpenProject: (projectId?: string) => void;
}

/**
 * Full-width editorial vertical timeline with a scroll-linked volt spine
 * that draws downward smoothly as you scroll through Section 03.
 */
export function ExperienceTimeline({ onOpenProject }: ExperienceTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced && spineRef.current) {
      spineRef.current.style.transform = 'scaleY(1)';
      return;
    }

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = containerRef.current;
        const spine = spineRef.current;
        if (!el || !spine) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        // Start drawing when top enters 78% of viewport, finish when bottom reaches 55%
        const total = rect.height + vh * 0.25;
        const progressed = vh * 0.78 - rect.top;
        const pct = Math.max(0, Math.min(1, progressed / total));
        spine.style.transform = `scaleY(${pct.toFixed(4)})`;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="exp-ledger" ref={containerRef}>
      {/* vertical timeline track + live scroll-driven volt fill */}
      <div className="exp-spine" aria-hidden="true">
        <div className="exp-spine__fill" ref={spineRef} />
      </div>

      {EXPERIENCES.map((exp, idx) => (
        <Reveal key={exp.id} delay={idx * 90}>
          <article className="exp-entry">
            <span className="exp-entry__dot" aria-hidden="true" />

            <div className="exp-entry__left">
              <span className="exp-entry__period">{exp.period}</span>
              <span className="exp-entry__loc">{exp.location}</span>
              <div style={{ marginTop: '0.65rem' }}>
                <span className="stamp stamp--volt">{exp.highlightBadge}</span>
              </div>
            </div>

            <div className="exp-entry__right">
              <div className="exp-entry__heading">
                <h3 className="exp-entry__company">{exp.company}</h3>
                <span className="exp-entry__role">{exp.role}</span>
              </div>

              <ul className="exp-entry__bullets">
                {exp.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="exp-entry__bottom">
                <div className="tech-row">
                  {exp.tech.slice(0, 7).map((t) => (
                    <span key={t} className="tech-tag tech-tag--dark">
                      {t}
                    </span>
                  ))}
                </div>

                {exp.relatedProjectId && (
                  <button
                    type="button"
                    className="btn btn--ghost-dark btn--sm btn--magnetic"
                    onClick={() => onOpenProject(exp.relatedProjectId)}
                  >
                    <BookOpen size={14} />
                    View Case Study
                    <ArrowUpRight size={13} />
                  </button>
                )}
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
