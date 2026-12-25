import { useEffect, useRef } from 'react';

const ITEMS = [
  'FULL-STACK SYSTEMS',
  'JAVA 21 · SPRING BOOT',
  'DJANGO REST & POSTGRESQL',
  'HYBRID RAG · QDRANT',
  'NATIVE ANDROID · KOTLIN',
  'ICTCON 2025 PUBLISHED',
  'TENLLY CO-FOUNDER',
  'INFOSYS INSTEP INTERN',
  'SOURCESYS DS INTERN',
  'TOP 3% CODECHEF',
];

/**
 * Kinetic obsidian marquee strip inspired by landonorris.com.
 * Translates smoothly horizontally with velocity-reactive skew driven by scroll delta.
 */
export function DomainMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let lastY = window.scrollY;
    let velocity = 0;
    let offset = 0;
    let raf = 0;

    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      velocity = Math.max(-28, Math.min(28, velocity + dy * 0.18));
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    const loop = () => {
      velocity *= 0.92;
      const baseSpeed = 0.045;
      offset -= baseSpeed + velocity * 0.035;
      if (offset <= -50) offset += 50;
      if (offset > 0) offset -= 50;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${offset}%, 0, 0)`;
      }
      if (outerRef.current) {
        const skew = Math.max(-4, Math.min(4, velocity * 0.16));
        outerRef.current.style.transform = `skewX(${skew}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__skew" ref={outerRef}>
        <div className="marquee__track" ref={trackRef}>
          {repeated.map((item, idx) => (
            <span key={`${item}-${idx}`} className="marquee__item">
              <span>{item}</span>
              <span className="marquee__dot">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
