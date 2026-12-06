'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LOVA_EASE_ARRAY } from '@/lib/gsap-utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Прелоадер: SVG-чашка с анимированной волной эспрессо заполняется 0–100% за 900мс,
 * после чего поднимается шторка и открывает первый экран.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const reducedMotion = useReducedMotion();

  const finishPreloader = useCallback(() => {
    setProgress(100);
    setIsExiting(true);
    onComplete();
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('lova-preloader-seen', '1');
    }
    setTimeout(() => {
      setIsDone(true);
    }, 680);
  }, [onComplete]);

  useEffect(() => {
    const alreadySeen =
      typeof window !== 'undefined' &&
      sessionStorage.getItem('lova-preloader-seen') === '1';

    if (reducedMotion || alreadySeen) {
      setProgress(100);
      setIsDone(true);
      onComplete();
      return;
    }

    let frameId = 0;
    const start = performance.now();
    const duration = 900;

    const tick = (now: number) => {
      const elapsed = now - start;
      const raw = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - raw, 3);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (raw < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          finishPreloader();
        }, 120);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [finishPreloader, onComplete, reducedMotion]);

  if (isDone) return null;

  const liquidY = 102 - (progress / 100) * 80;

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="preloader-curtain"
          initial={{ y: '0%' }}
          animate={{ y: isExiting ? '-100%' : '0%' }}
          transition={{ duration: 0.72, ease: LOVA_EASE_ARRAY }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-espresso px-6 py-8 text-crema"
          aria-live="polite"
          aria-label={`Загрузка кофейни Lova Cofa: ${progress}%`}
        >
          <div className="flex w-full max-w-6xl items-center justify-between text-xs uppercase tracking-[0.22em] text-crema/75">
            <span>Lova Cofa</span>
            <button
              type="button"
              onClick={finishPreloader}
              className="min-h-[44px] px-3 text-xs uppercase tracking-[0.2em] text-crema/80 underline transition-colors duration-150 hover:text-caramel"
            >
              Пропустить
            </button>
          </div>

          <div className="relative flex flex-col items-center gap-6">
            <div className="relative h-32 w-32">
              <svg viewBox="0 0 140 130" className="h-full w-full overflow-visible" aria-hidden="true">
                <defs>
                  <clipPath id="cup-liquid-clip">
                    <path d="M26 26 H102 L93 96 C91 108 81 114 64 114 C47 114 37 108 35 96 Z" />
                  </clipPath>
                  <linearGradient id="espresso-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F3E6D3" />
                    <stop offset="18%" stopColor="#D98E32" />
                    <stop offset="56%" stopColor="#5C2A14" />
                    <stop offset="100%" stopColor="#1A0F0A" />
                  </linearGradient>
                </defs>

                <g clipPath="url(#cup-liquid-clip)">
                  <rect
                    x="18"
                    y={liquidY}
                    width="96"
                    height="110"
                    fill="url(#espresso-fill)"
                  />
                  <path
                    d={`M18 ${liquidY} Q 42 ${liquidY - 5} 64 ${liquidY} T 112 ${liquidY} L112 125 L18 125 Z`}
                    fill="#D98E32"
                    opacity="0.45"
                  />
                </g>

                <path
                  d="M26 26 H102 L93 96 C91 108 81 114 64 114 C47 114 37 108 35 96 Z"
                  fill="none"
                  stroke="#F3E6D3"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M101 38 C117 38 122 50 119 63 C116 74 106 79 95 79"
                  fill="none"
                  stroke="#F3E6D3"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M18 121 H110"
                  stroke="#D98E32"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.8"
                />
              </svg>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="font-display text-5xl font-medium tracking-tight text-crema tabular-nums md:text-6xl">
                {String(progress).padStart(2, '0')}
              </span>
              <span className="text-lg font-medium text-caramel">%</span>
            </div>
          </div>

          <div className="h-[2px] w-full max-w-md overflow-hidden bg-crema/15">
            <div
              className="h-full bg-caramel transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
