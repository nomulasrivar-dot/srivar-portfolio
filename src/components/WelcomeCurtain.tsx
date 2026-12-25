import { useEffect, useState } from 'react';
import { SrivarSignature } from './SrivarSignature';

interface WelcomeCurtainProps {
  onComplete: () => void;
}

/**
 * Brief, GPU-accelerated Lando-Norris-inspired opening welcome wipe.
 * Draws the rising-path emblem, greets visitors ("Welcome to Nomula Srivar Reddy."),
 * ticks a fast 0 -> 100 telemetry bar, then lifts smoothly to unveil the Hero.
 */
export function WelcomeCurtain({ onComplete }: WelcomeCurtainProps) {
  const [phase, setPhase] = useState<'enter' | 'exit' | 'done'>('enter');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('done');
      onComplete();
      return;
    }

    const duration = 1450;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(1, elapsed / duration);
      // ease-out cubic for snappy, confident count-up
      const eased = 1 - Math.pow(1 - pct, 3);
      setProgress(Math.round(eased * 100));
      if (pct < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const exitTimer = window.setTimeout(() => setPhase('exit'), 1880);
    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 2620);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setPhase('exit');
    window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 520);
  };

  if (phase === 'done') return null;

  return (
    <div
      className={`curtain ${phase === 'exit' ? 'curtain--exit' : ''}`}
      role="presentation"
      aria-hidden={phase === 'exit'}
    >
      {/* decorative subtle radial glow */}
      <div className="curtain__glow" />

      {/* top minimal telemetry row */}
      <div className="curtain__top">
        <span className="curtain__tag">PORTFOLIO · EDITION 2026</span>
        <button type="button" className="curtain__skip" onClick={handleSkip}>
          Skip Intro ↗
        </button>
      </div>

      {/* center welcome lockup */}
      <div className="curtain__center">
        <div className="curtain__mark-wrap">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" className="curtain__svg">
            <circle
              cx="12"
              cy="12"
              r="9.8"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
              className="curtain__draw-circle"
            />
            <path
              d="M5.5 15.2C8.2 12.2 11.4 10.6 15.2 9.4C16.5 9 17.6 8.4 18.6 7.5"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="curtain__draw-path"
            />
            <path
              d="M12.8 18.2C14.1 15.5 15.7 13.5 18 11.8"
              stroke="#DAC18A"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="curtain__draw-volt"
            />
            <circle cx="18.2" cy="6.8" r="2" fill="#DAC18A" className="curtain__spark" />
          </svg>
        </div>

        <p className="curtain__eyebrow">WELCOME TO THE PORTFOLIO OF</p>
        <h2 className="curtain__name">
          <span className="curtain__name-inner">Nomula Srivar Reddy.</span>
        </h2>
        <div className="curtain__sig-wrap" aria-hidden="true">
          <SrivarSignature
            animated
            color="#DAC18A"
            accentColor="#F5EFE1"
            strokeWidth={2.7}
            className="curtain__sig-svg"
          />
        </div>
        <p className="curtain__roles">
          Full-Stack <span>✦</span> Backend Systems <span>✦</span> Mobile <span>✦</span> AI / ML
        </p>
      </div>

      {/* bottom telemetry loader bar */}
      <div className="curtain__bottom">
        <div className="curtain__bar-track">
          <div className="curtain__bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="curtain__bottom-meta">
          <span>BENGALURU · INDIA</span>
          <span className="curtain__pct">{String(progress).padStart(3, '0')}%</span>
        </div>
      </div>
    </div>
  );
}
