'use client';

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ScrollMarqueeProps {
  velocityRef: React.MutableRefObject<number>;
}

const PHRASES = [
  'FALL IN LOVE WITH COFFEE',
  'LOVA COFA',
  'ONE MORE CUP',
  'ESPRESSO & CRUSH',
];

function MarqueeHeart() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6 shrink-0 text-berry md:h-8 md:w-8"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 20.5C12 20.5 3.5 14.5 3.5 8.5C3.5 5.4 6 3 9 3C10.8 3 12 4.1 12 4.1C12 4.1 13.2 3 15 3C18 3 20.5 5.4 20.5 8.5C20.5 14.5 12 20.5 12 20.5Z" />
    </svg>
  );
}

/**
 * Двухслойная бегущая строка, чья скорость и направление
 * динамически реагируют на скорость скролла пользователя.
 */
export function ScrollMarquee({ velocityRef }: ScrollMarqueeProps) {
  const trackOneRef = useRef<HTMLDivElement | null>(null);
  const trackTwoRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;
    let offsetOne = 0;
    let offsetTwo = -50;
    let direction = -1;

    const animate = () => {
      const v = velocityRef.current || 0;
      if (Math.abs(v) > 0.4) {
        direction = v > 0 ? -1 : 1;
      }

      const speedBoost = Math.min(Math.abs(v) * 0.025, 0.45);
      const step = (0.04 + speedBoost) * direction;

      offsetOne += step;
      offsetTwo -= step * 0.85;

      if (offsetOne <= -50) offsetOne = 0;
      if (offsetOne > 0) offsetOne = -50;

      if (offsetTwo <= -50) offsetTwo = 0;
      if (offsetTwo > 0) offsetTwo = -50;

      if (trackOneRef.current) {
        trackOneRef.current.style.transform = `translate3d(${offsetOne}%, 0, 0)`;
      }
      if (trackTwoRef.current) {
        trackTwoRef.current.style.transform = `translate3d(${offsetTwo}%, 0, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [velocityRef, reducedMotion]);

  const items = [...PHRASES, ...PHRASES, ...PHRASES, ...PHRASES];

  return (
    <section
      aria-label="Бегущая строка Lova Cofa"
      className="relative overflow-hidden border-y border-crema/15 bg-espresso py-10 md:py-14"
    >
      <div className="flex whitespace-nowrap">
        <div
          ref={trackOneRef}
          className="flex shrink-0 items-center gap-10 pr-10"
        >
          {items.map((phrase, idx) => (
            <span
              key={`t1-${idx}`}
              className="flex items-center gap-10 font-display text-3xl font-semibold uppercase tracking-tight text-crema md:text-5xl"
            >
              <span>{phrase}</span>
              <MarqueeHeart />
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex whitespace-nowrap">
        <div
          ref={trackTwoRef}
          className="flex shrink-0 items-center gap-10 pr-10"
        >
          {items.map((phrase, idx) => (
            <span
              key={`t2-${idx}`}
              className="flex items-center gap-10 font-display text-2xl font-medium uppercase tracking-wide text-caramel md:text-4xl"
            >
              <span>{phrase}</span>
              <span className="h-2 w-2 rounded-full bg-crema/60" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
