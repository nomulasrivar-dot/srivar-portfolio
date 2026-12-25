import { useEffect, useRef } from 'react';

/**
 * Lando-Norris-style scroll-zoom editorial signature statement right above the Projects deck.
 * Smoothly zooms out from bold scale into poised editorial framing as you scroll through it,
 * drawing the rising-path signature flourish alongside "Selected Works."
 */
export function SignatureBanner() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const voltRef = useRef<SVGPathElement>(null);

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
      // Progress 0 as top enters bottom of viewport, 1 when element centers near 35% of viewport
      const t = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.72)));
      const eased = 1 - Math.pow(1 - t, 3);

      if (titleRef.current) {
        const scale = 1.24 - eased * 0.24; // zooms smoothly out into place
        const opacity = 0.22 + eased * 0.78;
        titleRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        titleRef.current.style.opacity = opacity.toFixed(3);
      }
      if (pathRef.current) {
        const len = 260;
        pathRef.current.style.strokeDasharray = `${len}`;
        pathRef.current.style.strokeDashoffset = `${(len * (1 - eased)).toFixed(1)}`;
      }
      if (voltRef.current) {
        const len = 140;
        const vt = Math.max(0, Math.min(1, (eased - 0.25) / 0.75));
        voltRef.current.style.strokeDasharray = `${len}`;
        voltRef.current.style.strokeDashoffset = `${(len * (1 - vt)).toFixed(1)}`;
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
        <svg className="sig-banner__svg" viewBox="0 0 280 48" fill="none">
          <path
            ref={pathRef}
            d="M10 38C62 18 118 36 174 18C208 7 238 9 266 12"
            stroke="#0F1115"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            ref={voltRef}
            d="M142 36C182 26 218 22 268 18"
            stroke="#B4DA00"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
