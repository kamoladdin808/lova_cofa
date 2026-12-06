'use client';

import React from 'react';
import { GUEST_REVIEWS } from '@/lib/coffee-data';
import { HanddrawnArrow, HanddrawnHeart } from './HanddrawnAccents';

/**
 * Отзывы гостей в виде записок со стакана и финальный CTA «Зайди на чашку».
 */
export function ReviewsAndCTA() {
  return (
    <section className="relative mx-auto w-full max-w-[1440px] px-4 py-24 md:px-10 md:py-32">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-3xl font-semibold text-crema sm:text-5xl">
          Что говорят гости{' '}
          <span className="text-berry">после первого глотка</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {GUEST_REVIEWS.map((review) => (
          <blockquote
            key={review.id}
            style={{ transform: `rotate(${review.rotation}deg)` }}
            className="glass-card flex flex-col justify-between rounded-[1.75rem] p-6 transition-transform duration-300 ease-pour hover:rotate-0 md:p-8"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.16em] text-caramel">
                <span>{review.drink}</span>
                <span className="text-crema/75">{review.time}</span>
              </div>
              <p className="text-base leading-relaxed text-crema/90">
                «{review.quote}»
              </p>
            </div>

            <footer className="mt-8 flex items-center justify-between border-t border-crema/15 pt-4 text-xs">
              <span className="font-semibold text-crema">{review.author}</span>
              <span className="font-mono text-crema/75">{review.handle}</span>
            </footer>
          </blockquote>
        ))}
      </div>

      {/* Финальный блок призыва «Зайди на чашку» */}
      <div className="relative mt-24 overflow-hidden rounded-[2.5rem] border border-crema/15 bg-gradient-to-b from-[#2B160D] to-[#1A0F0A] px-6 py-16 text-center shadow-[0_24px_56px_-16px_rgba(6,2,1,0.85)] md:px-14 md:py-24">
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
          <HanddrawnHeart className="mb-5 h-7 w-7" />

          <h2 className="font-display text-4xl font-semibold leading-tight text-crema sm:text-6xl">
            Зайди на <span className="text-caramel">чашку</span>
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-crema/85 md:text-base">
            Сварим двойной эспрессо или ягодный раф за три минуты, подпишем
            стакан для тебя и поставим любимую&nbsp;пластинку.
          </p>

          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-5">
            <HanddrawnArrow className="hidden h-8 w-16 sm:block" />
            <a
              href="#footer"
              data-cursor="magnetic"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-berry px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-espresso shadow-[0_14px_32px_-10px_rgba(0,0,0,0.75)] transition-transform duration-300 ease-pour hover:scale-[1.03]"
            >
              Маршрут к бару
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
