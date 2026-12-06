'use client';

import React, { Suspense, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { SplitText } from './SplitText';
import { HanddrawnArrow, HanddrawnHeart } from './HanddrawnAccents';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const HeroCoffeeCanvas = dynamic(() => import('./three/HeroCoffeeCanvas'), {
  ssr: false,
  loading: () => <HeroCanvasFallback />,
});

function HeroCanvasFallback() {
  return (
    <div
      className="h-full w-full"
      style={{
        background:
          'linear-gradient(180deg, #24130B 0%, #1A0F0A 65%, #140B07 100%)',
      }}
    />
  );
}

interface HeroSectionProps {
  readyToAnimate: boolean;
}

/**
 * Первый экран: гигантский заголовок LOVA COFA (15–22vw),
 * буквы откликаются на указатель, на фоне — 3D-сцена чашки, пара, жидкого кофе и зёрен.
 */
export function HeroSection({ readyToAnimate }: HeroSectionProps) {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const reducedMotion = useReducedMotion();
  const titleWrapRef = useRef<HTMLDivElement | null>(null);
  const metaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!readyToAnimate || reducedMotion) return;

    const chars = titleWrapRef.current?.querySelectorAll('[data-char-index]');
    if (chars && chars.length > 0) {
      gsap.from(chars, {
        yPercent: 45,
        duration: 0.9,
        stagger: 0.035,
        ease: 'expo.out',
        clearProps: 'transform',
      });
    }

    if (metaRef.current) {
      gsap.from(metaRef.current, {
        y: 18,
        duration: 0.8,
        delay: 0.2,
        ease: 'expo.out',
        clearProps: 'transform',
      });
    }
  }, [readyToAnimate, reducedMotion]);

  const handleCharHover = (_idx: number, e: React.MouseEvent<HTMLSpanElement>) => {
    if (reducedMotion || isMobile) return;
    const el = e.currentTarget;
    gsap.killTweensOf(el);
    gsap.to(el, {
      y: -14,
      color: '#E4572E',
      duration: 0.28,
      ease: 'expo.out',
      onComplete: () => {
        gsap.to(el, {
          y: 0,
          color: '#F3E6D3',
          duration: 0.55,
          ease: 'expo.out',
        });
      },
    });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden px-4 pb-8 pt-28 md:px-10 md:pb-12 md:pt-32"
    >
      <div className="pointer-events-auto absolute inset-0 z-0">
        <Suspense fallback={<HeroCanvasFallback />}>
          <HeroCoffeeCanvas isMobile={isMobile} reducedMotion={reducedMotion} />
        </Suspense>
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-espresso/50 via-transparent to-espresso/92" />

      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.22em] text-crema/85">
        <div className="flex items-center gap-3">
          <HanddrawnHeart className="h-5 w-5" triggerOnScroll={false} />
          <span>Читается как «Love Coffee»</span>
        </div>
        <span className="rounded-full border border-crema/25 bg-espresso/65 px-4 py-1.5 backdrop-blur-md">
          Вечерний эспрессо-бар • Москва
        </span>
      </div>

      <div
        ref={titleWrapRef}
        className="relative z-20 mx-auto my-auto w-full max-w-[1440px] py-6 text-center"
      >
        <h1 className="overflow-hidden font-display font-semibold uppercase leading-[0.86] tracking-[-0.04em] text-crema select-none text-[clamp(3.2rem,14.5vw,15rem)]">
          <SplitText
            text="LOVA COFA"
            onCharHover={handleCharHover}
            charClassName="transition-colors duration-200"
          />
        </h1>

        <div className="mt-5 flex items-center justify-center gap-3 text-sm text-caramel md:text-lg">
          <span className="font-script text-xl text-crema/90 md:text-2xl">
            свежеобжаренный краш в каждой чашке
          </span>
          <HanddrawnArrow className="hidden h-7 w-14 sm:block" triggerOnScroll={false} />
        </div>
      </div>

      <div
        ref={metaRef}
        className="relative z-20 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-6 md:grid-cols-12"
      >
        <p className="text-sm leading-relaxed text-crema/85 md:col-span-5 md:text-base">
          Specialty-зерно своей обжарки, тёплый неон после заката и бумажные
          стаканы, на которых мы пишем вам признания от&nbsp;руки.
        </p>

        <div className="flex flex-wrap items-center gap-4 md:col-span-7 md:justify-end">
          <a
            href="#menu"
            data-cursor="magnetic"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-caramel px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-espresso shadow-[0_14px_32px_-10px_rgba(0,0,0,0.75)] transition-transform duration-300 ease-pour hover:scale-[1.03]"
          >
            Выбрать напиток
          </a>

          <a
            href="#journey"
            data-cursor="magnetic"
            className="glass-nav inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-crema transition-colors duration-150 hover:border-caramel/70 hover:text-caramel"
          >
            Путь зерна
          </a>
        </div>
      </div>
    </section>
  );
}
