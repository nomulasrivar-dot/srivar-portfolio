import { useEffect, useRef } from 'react';

/**
 * Scroll-driven editorial zoom-out statement right above the Sticky Stacked Project Deck.
 * Clean typographic presentation with a refined champagne-gold hairline accent (no signature repeat).
 */
export function SignatureBanner() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const t = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.72)));
      const eased = 1 - Math.pow(1 - t, 3);

      if (titleRef.current) {
        const scale = 1.24 - eased * 0.24;
        const opacity = 0.25 + eased * 0.75;
        titleRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        titleRef.current.style.opacity = opacity.toFixed(3);
      }
      if (lineRef.current) {
        lineRef.current.style.transform = `scaleX(${eased.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="sig-banner" ref={wrapRef} aria-hidden="true">
      <div className="sig-banner__inner" ref={titleRef}>
        <span className="sig-banner__eyebrow">SIGNATURE ARCHIVE · 2024 — 2026</span>
        <div className="sig-banner__text">Selected Works.</div>
        <div className="sig-banner__rule" ref={lineRef} />
      </div>
    </div>
  );
}
