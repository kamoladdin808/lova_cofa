'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_STAGES, type JourneyStage } from '@/lib/coffee-data';
import { ensureGsapRegistered } from '@/lib/gsap-utils';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';

function StageIllustration({ type }: { type: JourneyStage['visualType'] }) {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-[2rem] border border-crema/15 bg-gradient-to-b from-[#2B170E] to-[#1A0F0A] p-8 md:h-96">
      <svg
        viewBox="0 0 240 240"
        className="relative z-10 h-44 w-44 md:h-56 md:w-56"
        aria-hidden="true"
      >
        <circle
          cx="120"
          cy="120"
          r="94"
          fill="none"
          stroke="#F3E6D3"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        {type === 'bean' && (
          <g>
            <ellipse
              cx="120"
              cy="120"
              rx="54"
              ry="74"
              transform="rotate(-18 120 120)"
              fill="#5C3D28"
              stroke="#F3E6D3"
              strokeWidth="2.5"
            />
            <path
              d="M104 54 C126 92 114 146 136 186"
              stroke="#1A0F0A"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="62" cy="70" r="6" fill="#E4572E" />
            <circle cx="176" cy="168" r="8" fill="#D98E32" />
          </g>
        )}
        {type === 'roast' && (
          <g>
            <circle
              cx="120"
              cy="120"
              r="78"
              fill="none"
              stroke="#E4572E"
              strokeWidth="2"
              strokeDasharray="8 6"
            />
            <ellipse
              cx="120"
              cy="120"
              rx="48"
              ry="66"
              transform="rotate(14 120 120)"
              fill="#3B1A0E"
              stroke="#D98E32"
              strokeWidth="3"
            />
            <path
              d="M126 60 C112 96 132 144 114 180"
              stroke="#D98E32"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <path d="M74 176 Q120 150 166 176" stroke="#E4572E" strokeWidth="3" fill="none" />
          </g>
        )}
        {type === 'grind' && (
          <g>
            <circle cx="120" cy="120" r="72" fill="none" stroke="#F3E6D3" strokeWidth="2" opacity="0.5" />
            <circle cx="120" cy="120" r="46" fill="#2A160D" stroke="#D98E32" strokeWidth="3" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="120"
                y1="120"
                x2={120 + Math.cos((deg * Math.PI) / 180) * 66}
                y2={120 + Math.sin((deg * Math.PI) / 180) * 66}
                stroke="#D98E32"
                strokeWidth="2"
                opacity="0.7"
              />
            ))}
          </g>
        )}
        {type === 'espresso' && (
          <g>
            <rect
              x="74"
              y="42"
              width="92"
              height="36"
              rx="8"
              fill="#F3E6D3"
              opacity="0.2"
              stroke="#F3E6D3"
              strokeWidth="2"
            />
            <path d="M108 78 V136 M132 78 V136" stroke="#D98E32" strokeWidth="6" strokeLinecap="round" />
            <path d="M78 138 H162 L150 198 H90 Z" fill="#F3E6D3" />
            <ellipse cx="120" cy="138" rx="42" ry="8" fill="#D98E32" />
          </g>
        )}
        {type === 'latte' && (
          <g>
            <circle cx="120" cy="120" r="80" fill="#D98E32" stroke="#F3E6D3" strokeWidth="4" />
            <path
              d="M120 158 C120 158 76 128 76 99 C76 83 89 72 103 72 C112 72 117 78 120 84 C123 78 128 72 137 72 C151 72 164 83 164 99 C164 128 120 158 120 158 Z"
              fill="#F3E6D3"
            />
          </g>
        )}
      </svg>

      <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-crema/75">
        <span>Путь зерна</span>
        <span className="font-mono tabular-nums">
          Шаг {type === 'bean' ? '1' : type === 'roast' ? '2' : type === 'grind' ? '3' : type === 'espresso' ? '4' : '5'} из 5
        </span>
      </div>
    </div>
  );
}

/**
 * Скролл-сторителлинг: путь зерна от плантации до латте-арта.
 * На десктопе секция фиксируется (pinned ScrollTrigger) и меняет сцены по мере скролла.
 */
export function BeanJourneySection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isMobile = useMediaQuery('(max-width: 1024px)');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (isMobile || reducedMotion || !containerRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: () => `+=${JOURNEY_STAGES.length * 460}`,
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            JOURNEY_STAGES.length - 1,
            Math.floor(self.progress * JOURNEY_STAGES.length),
          );
          setActiveIndex(idx);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isMobile, reducedMotion]);

  const currentStage = JOURNEY_STAGES[activeIndex];

  return (
    <section
      id="journey"
      ref={containerRef}
      className="scroll-mt-24 relative flex min-h-screen w-full items-center border-y border-crema/15 bg-[#140B07] px-4 py-20 md:px-10"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-6">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Этапы приготовления кофе">
            {JOURNEY_STAGES.map((stage, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`min-h-[44px] rounded-full border px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors duration-200 ${
                    active
                      ? 'border-caramel bg-caramel text-espresso font-semibold'
                      : 'border-crema/20 bg-transparent text-crema/80 hover:border-crema/50 hover:text-crema'
                  }`}
                >
                  {stage.step} {stage.title}
                </button>
              );
            })}
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-3xl font-semibold leading-tight text-crema sm:text-5xl">
              {currentStage.title}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-crema/85 md:text-lg">
              {currentStage.description}
            </p>
            <p className="font-script text-xl text-caramel">
              {currentStage.moodNote}
            </p>
          </div>

          <div className="glass-card inline-flex items-baseline gap-4 rounded-2xl px-6 py-4">
            <span className="font-display text-3xl font-semibold text-crema tabular-nums md:text-4xl">
              {currentStage.metricValue}
              <span className="ml-1 text-xl text-caramel">
                {currentStage.metricUnit}
              </span>
            </span>
            <span className="text-xs uppercase tracking-[0.16em] text-crema/80">
              {currentStage.metricLabel}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6" data-cursor="look">
          <StageIllustration type={currentStage.visualType} />

          <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-crema/15">
            <div
              className="h-full bg-caramel transition-[width] duration-500 ease-pour"
              style={{
                width: `${((activeIndex + 1) / JOURNEY_STAGES.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
