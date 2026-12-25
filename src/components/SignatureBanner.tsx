import { useEffect, useRef } from 'react';

/**
 * Scroll-driven official signature sweep & Lando-Norris-style zoom-out banner
 * right above the Sticky Stacked Project Deck.
 * Draws the user's real signature left -> right as you scroll down,
 * gently zooming out into crisp poise above "Selected Works.".
 */
export function SignatureBanner() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const sigRef = useRef<HTMLImageElement>(null);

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
        const scale = 1.24 - eased * 0.24; // zooms smoothly out into place
        const opacity = 0.25 + eased * 0.75;
        titleRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        titleRef.current.style.opacity = opacity.toFixed(3);
      }
      if (sigRef.current) {
        // Left-to-right pen sweep reveal
        const st = Math.max(0, Math.min(1, (t - 0.12) / 0.75));
        const seased = 1 - Math.pow(1 - st, 3);
        const clipRight = ((1 - seased) * 100).toFixed(2);
        sigRef.current.style.clipPath = `inset(0 ${clipRight}% 0 0)`;
        sigRef.current.style.opacity = (0.3 + seased * 0.7).toFixed(3);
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
        <div className="sig-banner__sig-box">
          <img
            ref={sigRef}
            src="./signature-dark.png"
            alt=""
            className="sig-banner__sig-img"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
