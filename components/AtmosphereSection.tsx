'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ATMOSPHERE_ITEMS } from '@/lib/coffee-data';
import { ensureGsapRegistered } from '@/lib/gsap-utils';
import { AtmosphereArtwork } from './CoffeeArtwork';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Коллаж-галерея «Атмосфера»: перекрывающиеся слои
 * с разным темпом вертикального параллакса на GSAP ScrollTrigger.
 */
export function AtmosphereSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (isMobile || reducedMotion || !sectionRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const layers =
        sectionRef.current?.querySelectorAll<HTMLElement>('[data-parallax-speed]');
      layers?.forEach((layer) => {
        const speed = Number(layer.dataset.parallaxSpeed || '0');
        gsap.to(layer, {
          yPercent: speed * 110,
          ease: 'none',
          scrollTrigger: {
            trigger: layer,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile, reducedMotion]);

  return (
    <section
      id="atmosphere"
      ref={sectionRef}
      className="scroll-mt-24 relative mx-auto w-full max-w-[1440px] px-4 py-24 md:px-10 md:py-36"
    >
      <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <h2 className="font-display text-3xl font-semibold leading-[1.02] text-crema sm:text-5xl lg:text-6xl">
            Вечерний свет,{' '}
            <span className="text-caramel">тёплый неон</span> и свой&nbsp;ритм
          </h2>
        </div>

        <p className="text-sm leading-relaxed text-crema/80 md:col-span-5">
          Когда на улице темнеет, Lova Cofa переключается в режим уютного
          эспрессо-бара: винил, мягкие тени и аромат кардамона из&nbsp;печи.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-y-16">
        {ATMOSPHERE_ITEMS.map((item) => (
          <article
            key={item.id}
            data-parallax-speed={item.speed}
            data-cursor="look"
            className={`group relative ${item.colSpan} ${item.offsetClass}`}
          >
            <div className="relative h-72 w-full overflow-hidden rounded-[1.75rem] shadow-[0_24px_56px_-16px_rgba(6,2,1,0.85)] sm:h-80 md:h-96">
              <div className="h-full w-full transition-transform duration-500 ease-pour group-hover:scale-[1.03]">
                <AtmosphereArtwork
                  variant={item.variant}
                  surfaceTone={item.surfaceTone}
                />
              </div>

              <span className="absolute left-5 top-5 rounded-full border border-crema/20 bg-espresso/85 px-3.5 py-1 text-xs uppercase tracking-[0.18em] text-crema backdrop-blur-md">
                {item.tag}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-2 px-1">
              <h3 className="font-display text-xl font-medium text-crema md:text-2xl">
                {item.title}
              </h3>
              <p className="max-w-md text-sm leading-relaxed text-crema/80">
                {item.caption}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
