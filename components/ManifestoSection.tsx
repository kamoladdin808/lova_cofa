'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ensureGsapRegistered } from '@/lib/gsap-utils';
import { SplitText } from './SplitText';
import { HanddrawnHeart, HanddrawnUnderline } from './HanddrawnAccents';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Секция-манифест: игра слов «Мы любим кофе, а вы любите нас».
 * Резкий контраст масштаба, скраббинг текста при скролле и рукописные SVG-штрихи.
 */
export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const chars = sectionRef.current?.querySelectorAll('[data-char-index]');
      if (!chars || chars.length === 0) return;

      gsap.fromTo(
        chars,
        { opacity: 0.78, y: 14 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.02,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            end: 'top 30%',
            scrub: 0.7,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="scroll-mt-24 relative mx-auto w-full max-w-[1440px] px-4 py-24 md:px-10 md:py-36"
    >
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="flex flex-col justify-between gap-6 md:col-span-4">
          <div className="max-w-xs space-y-4 text-sm leading-relaxed text-crema/85">
            <p>
              <strong className="text-crema">Lova Cofa</strong> — это когда
              слово «love» случайно пролилось в утренний флэт уайт.
            </p>
            <p>
              Никаких снобских лекций о дескрипторах. Зато есть своя обжарка,
              винил по вечерам и ощущение, что тебя здесь давно&nbsp;ждали.
            </p>
          </div>
        </div>

        <div className="relative md:col-span-8">
          <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-tight text-crema sm:text-5xl lg:text-6xl">
            <SplitText text="Мы любим кофе," />{' '}
            <span className="relative inline-block pb-2 text-caramel">
              <SplitText text="а вы любите нас" />
              <HanddrawnUnderline className="absolute -bottom-3 left-0 w-full" />
            </span>
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-crema/15 pt-8 sm:grid-cols-3">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-berry">
                Настроение
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-crema/85">
                Вечерний свет, запах карамели и пара над чашкой в любую&nbsp;погоду.
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-caramel">
                Подход
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-crema/85">
                Микролоты specialty 85+ баллов и вода с выверенной минерализацией.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <HanddrawnHeart className="mt-1 h-7 w-7 shrink-0" />
              <p className="font-script text-lg text-crema/90">
                «Забежать на эспрессо и остаться до&nbsp;закрытия»
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
