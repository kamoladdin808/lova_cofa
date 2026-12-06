'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { DRINKS_MENU, type DrinkItem } from '@/lib/coffee-data';
import { ensureGsapRegistered } from '@/lib/gsap-utils';
import { DrinkArtwork } from './CoffeeArtwork';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';

function DrinkCard({
  drink,
  disableTilt,
}: {
  drink: DrinkItem;
  disableTilt: boolean;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    cardRef.current.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      'perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0px)';
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="look"
      className="glass-card group relative flex h-[500px] w-[84vw] shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] p-6 transition-transform duration-500 ease-pour sm:w-[370px] md:h-[540px] md:w-[400px]"
    >
      <div className="relative h-56 w-full overflow-hidden rounded-[1.5rem] md:h-60">
        <DrinkArtwork
          variant={drink.artVariant}
          surfaceTone={drink.surfaceTone}
          accentColor={drink.accentColor}
        />

        <div className="absolute left-4 top-4">
          <span className="rounded-full border border-crema/20 bg-espresso/85 px-3.5 py-1 text-xs uppercase tracking-[0.16em] text-crema backdrop-blur-md">
            {drink.category}
          </span>
        </div>

        <div className="absolute bottom-4 right-4 translate-y-2 rounded-full bg-crema px-4 py-1.5 text-sm font-semibold text-espresso opacity-0 shadow-md transition-all duration-300 ease-pour group-hover:translate-y-0 group-hover:opacity-100">
          {drink.price}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between pt-5">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-xl font-medium leading-snug text-crema md:text-2xl">
              {drink.name}
            </h3>
            <span className="shrink-0 font-mono text-xs text-caramel tabular-nums">
              {drink.volume}
            </span>
          </div>

          <p className="mt-1.5 text-xs uppercase tracking-[0.14em] text-crema/75">
            {drink.subtitle}
          </p>

          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-crema/85">
            {drink.description}
          </p>
        </div>

        <div className="space-y-3 border-t border-crema/15 pt-3">
          <div className="flex flex-wrap gap-2">
            {drink.notes.map((note) => (
              <span
                key={note}
                className="rounded-full border border-crema/20 px-3 py-0.5 text-xs text-crema/85"
              >
                {note}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="font-script text-base text-caramel">
              {drink.handwrittenNote}
            </span>
            <span className="shrink-0 text-sm font-semibold text-crema tabular-nums">
              {drink.price}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * Горизонтальная секция меню: на десктопе трек проезжает горизонтально через GSAP ScrollTrigger.
 */
export function MenuHorizontalSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isMobile = useMediaQuery('(max-width: 1024px)');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (isMobile || reducedMotion || !sectionRef.current || !trackRef.current) {
      return;
    }
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 80);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile, reducedMotion]);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="scroll-mt-24 relative flex min-h-screen w-full flex-col justify-center overflow-hidden py-20 md:py-24"
    >
      <div className="mx-auto mb-10 flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-6 px-4 md:px-10">
        <h2 className="font-display text-3xl font-semibold leading-tight text-crema sm:text-5xl lg:text-6xl">
          Карта напитков{' '}
          <span className="text-berry">для своего настроения</span>
        </h2>

        <p className="max-w-sm text-sm leading-relaxed text-crema/80">
          Эспрессо на натуральной Эфиопии, карамельный раф, флэт уайт и холодные
          авторские&nbsp;миксы.
        </p>
      </div>

      <div
        ref={trackRef}
        className={`flex gap-6 px-4 md:gap-8 md:px-10 ${
          isMobile ? 'no-scrollbar overflow-x-auto pb-4' : ''
        }`}
      >
        {DRINKS_MENU.map((drink) => (
          <DrinkCard
            key={drink.id}
            drink={drink}
            disableTilt={isMobile || reducedMotion}
          />
        ))}
      </div>
    </section>
  );
}
