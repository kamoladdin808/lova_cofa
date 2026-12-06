'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ensureGsapRegistered } from '@/lib/gsap-utils';

/**
 * Инициализирует плавный скролл Lenis и синхронизирует его с GSAP ScrollTrigger.
 * Возвращает ref со скоростью скролла для управления скоростью бегущей строки.
 */
export function useLenisScroll(disabled: boolean) {
  const velocityRef = useRef<number>(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (disabled || typeof window === 'undefined') {
      velocityRef.current = 0;
      return;
    }

    ensureGsapRegistered();

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    const onLenisScroll = ({ velocity }: { velocity: number }) => {
      velocityRef.current = velocity;
      ScrollTrigger.update();
    };

    lenis.on('scroll', onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [disabled]);

  return { velocityRef, lenisRef };
}

