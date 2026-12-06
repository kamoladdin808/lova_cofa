'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ensureGsapRegistered } from '@/lib/gsap-utils';

interface AccentProps {
  className?: string;
  color?: string;
  triggerOnScroll?: boolean;
}

/** Рукописное подчёркивание с анимацией stroke-dashoffset при скролле */
export function HanddrawnUnderline({
  className = '',
  color = '#E4572E',
  triggerOnScroll = true,
}: AccentProps) {
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path || !triggerOnScroll) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    ensureGsapRegistered();
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const tween = gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.3,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: path,
        start: 'top 85%',
        once: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [triggerOnScroll]);

  return (
    <svg
      viewBox="0 0 280 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        d="M6 19.5C64 9.5 162 4.5 274 14.5C216 17.5 118 19.5 48 23.5"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Рукописное сердечко — визуальная метафора пары «love + coffee» */
export function HanddrawnHeart({
  className = '',
  color = '#E4572E',
  triggerOnScroll = true,
}: AccentProps) {
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path || !triggerOnScroll) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    ensureGsapRegistered();
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const tween = gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.4,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: path,
        start: 'top 88%',
        once: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [triggerOnScroll]);

  return (
    <svg viewBox="0 0 64 58" fill="none" className={className} aria-hidden="true">
      <path
        ref={pathRef}
        d="M32 51C32 51 7 35.5 7 18.5C7 10.5 13.5 5 20.5 5C25.5 5 29.8 7.8 32 12C34.2 7.8 38.5 5 43.5 5C50.5 5 57 10.5 57 18.5C57 35.5 32 51 32 51Z"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Рукописная стрелка с петлёй для акцентов и призывов к действию */
export function HanddrawnArrow({
  className = '',
  color = '#D98E32',
  triggerOnScroll = true,
}: AccentProps) {
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path || !triggerOnScroll) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    ensureGsapRegistered();
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const tween = gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.2,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: path,
        start: 'top 88%',
        once: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [triggerOnScroll]);

  return (
    <svg viewBox="0 0 110 64" fill="none" className={className} aria-hidden="true">
      <path
        ref={pathRef}
        d="M8 12C36 8 56 26 42 36C31 44 20 30 33 22C49 12 79 25 98 48M98 48L82 46M98 48L95 32"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Рукописный овал вокруг ключевой цифры */
export function HanddrawnCircle({
  className = '',
  color = '#E4572E',
  triggerOnScroll = true,
}: AccentProps) {
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path || !triggerOnScroll) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    ensureGsapRegistered();
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const tween = gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.5,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: path,
        start: 'top 84%',
        once: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [triggerOnScroll]);

  return (
    <svg
      viewBox="0 0 220 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        d="M192 28C152 10 64 12 24 44C-4 66 16 102 88 106C166 110 212 78 206 48C201 24 148 16 96 22"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

