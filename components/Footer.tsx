'use client';

import React, { useState } from 'react';
import { MapPin, Clock, Navigation, Coffee } from 'lucide-react';

interface FallingBeanDot {
  id: number;
  x: number;
}

/**
 * Футер с крупной надписью LOVA COFA, интерактивной чашкой
 * (наполняется при наведении и роняет зёрна с экспоненциальным замедлением),
 * адресом, часами работы и кнопкой построения маршрута.
 */
export function Footer() {
  const [fillLevel, setFillLevel] = useState(28);
  const [beans, setBeans] = useState<FallingBeanDot[]>([]);
  const [routeOpened, setRouteOpened] = useState(false);

  const handleCupHover = (e: React.MouseEvent<HTMLDivElement>) => {
    setFillLevel(94);
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));

    setBeans((prev) => [
      ...prev.slice(-8),
      { id: Date.now() + Math.random(), x: relX },
    ]);
  };

  const handleCupLeave = () => {
    setFillLevel(28);
  };

  const handleBuildRoute = () => {
    const mapsUrl =
      'https://yandex.ru/maps/?text=Москва%2C%20улица%20Покровка%2C%2027';
    window.open(mapsUrl, '_blank', 'noopener,noreferrer');
    setRouteOpened(true);
    setTimeout(() => setRouteOpened(false), 3000);
  };

  return (
    <footer
      id="footer"
      className="scroll-mt-24 relative overflow-hidden border-t border-crema/15 bg-[#120906] px-4 pb-8 pt-20 md:px-10 md:pt-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-6">
            <h2 className="font-display text-3xl font-semibold leading-tight text-crema sm:text-5xl">
              Сверни в арку за запахом{' '}
              <span className="text-caramel">карамели</span>
            </h2>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-caramel">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Адрес бара</span>
                </div>
                <p className="mt-3 text-base font-medium text-crema">
                  ул. Покровка, 27
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-crema/80">
                  Москва • вход через тихий кирпичный двор с неоновым&nbsp;сердцем
                </p>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-berry">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Часы работы</span>
                </div>
                <p className="mt-3 text-base font-medium text-crema">
                  Пн–Пт: 08:00 — 23:00
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-crema/80">
                  Сб–Вс: 09:00 — 00:00 (вечерний винил с&nbsp;19:00)
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleBuildRoute}
                data-cursor="magnetic"
                className="inline-flex min-h-[44px] items-center gap-3 rounded-full bg-crema px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-espresso transition-transform duration-300 ease-pour hover:scale-[1.03] hover:bg-caramel"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>
                  {routeOpened ? 'Карта открыта' : 'Построить маршрут'}
                </span>
              </button>

              <a
                href="#hero"
                className="inline-flex min-h-[44px] items-center rounded-full border border-crema/25 px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-crema/85 transition-colors duration-150 hover:border-crema/60 hover:text-crema"
              >
                К началу страницы
              </a>
            </div>
          </div>

          {/* Интерактивная чашка: наполняется при наведении и сыпет зёрна под курсор */}
          <div className="lg:col-span-6">
            <div
              onMouseMove={handleCupHover}
              onMouseLeave={handleCupLeave}
              onClick={handleCupHover}
              role="button"
              tabIndex={0}
              aria-label="Интерактивная чашка эспрессо: нажмите или наведите, чтобы налить кофе"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFillLevel((prev) => (prev > 50 ? 28 : 94));
                }
              }}
              data-cursor="look"
              className="glass-card relative flex h-80 w-full flex-col items-center justify-center overflow-hidden rounded-[2.25rem] p-8 transition-colors duration-300 hover:border-caramel/50"
            >
              {beans.map((b) => (
                <span
                  key={b.id}
                  style={{ left: `${b.x}%` }}
                  className="animate-bean-drop pointer-events-none absolute top-4 h-3.5 w-2.5 rounded-full bg-[#4A2511] ring-1 ring-caramel/60"
                />
              ))}

              <div className="relative h-40 w-40">
                <svg viewBox="0 0 140 130" className="h-full w-full" aria-hidden="true">
                  <defs>
                    <clipPath id="footer-cup-clip">
                      <path d="M26 26 H102 L93 96 C91 108 81 114 64 114 C47 114 37 108 35 96 Z" />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#footer-cup-clip)">
                    <rect
                      x="18"
                      y={108 - (fillLevel / 100) * 82}
                      width="96"
                      height="110"
                      fill="#D98E32"
                      className="transition-all duration-700 ease-pour"
                    />
                    <rect
                      x="18"
                      y={114 - (fillLevel / 100) * 82}
                      width="96"
                      height="110"
                      fill="#3B1A0E"
                      className="transition-all duration-700 ease-pour"
                    />
                  </g>
                  <path
                    d="M26 26 H102 L93 96 C91 108 81 114 64 114 C47 114 37 108 35 96 Z"
                    fill="none"
                    stroke="#F3E6D3"
                    strokeWidth="2.4"
                  />
                  <path
                    d="M101 38 C117 38 122 50 119 63 C116 74 106 79 95 79"
                    fill="none"
                    stroke="#F3E6D3"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-crema/85">
                <Coffee className="h-4 w-4 text-caramel" aria-hidden="true" />
                <span>
                  {fillLevel > 50
                    ? 'Крема налита до краёв — заходи'
                    : 'Налей эспрессо в чашку'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-crema/15 pt-8 text-center">
          <p className="font-display text-[clamp(3rem,14vw,13rem)] font-semibold uppercase leading-[0.84] tracking-[-0.04em] text-crema select-none">
            LOVA COFA
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] text-crema/75">
          <span>© {new Date().getFullYear()} Lova Cofa Roastery</span>
          <span>Made with love &amp; specialty beans</span>
        </div>
      </div>
    </footer>
  );
}
