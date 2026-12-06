'use client';

import React from 'react';
import { STATS_DATA } from '@/lib/coffee-data';
import { HanddrawnCircle } from './HanddrawnAccents';

/**
 * Секция с цифрами: асимметричная иерархия (главная метрика и три опорных)
 * с мгновенно читаемыми значениями без стартового сброса в ноль.
 */
export function StatsSection() {
  const primaryStat = STATS_DATA.find((s) => s.primary) ?? STATS_DATA[0];
  const secondaryStats = STATS_DATA.filter((s) => s.id !== primaryStat.id);

  return (
    <section className="relative mx-auto w-full max-w-[1440px] px-4 py-24 md:px-10 md:py-32">
      <div className="grid grid-cols-1 gap-12 border-t border-crema/15 pt-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <div className="relative inline-flex items-baseline">
            <HanddrawnCircle className="pointer-events-none absolute -left-6 -top-5 h-32 w-56 opacity-80" />
            <span className="font-display text-6xl font-semibold leading-none tracking-tight text-crema tabular-nums sm:text-7xl lg:text-8xl">
              {primaryStat.value}
            </span>
            {primaryStat.suffix && (
              <span className="ml-2 font-display text-4xl font-medium text-caramel md:text-5xl">
                {primaryStat.suffix}
              </span>
            )}
          </div>

          <h2 className="mt-6 text-base font-semibold uppercase tracking-[0.16em] text-crema">
            {primaryStat.label}
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-crema/80">
            {primaryStat.sublabel}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7">
          {secondaryStats.map((stat) => (
            <div key={stat.id} className="border-t border-crema/15 pt-6">
              <div className="inline-flex items-baseline">
                <span className="font-display text-4xl font-medium leading-none tracking-tight text-crema tabular-nums md:text-5xl">
                  {stat.value}
                </span>
                {stat.suffix && (
                  <span className="ml-1 font-display text-2xl font-medium text-caramel">
                    {stat.suffix}
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm font-semibold text-crema">
                {stat.label}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-crema/75">
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
