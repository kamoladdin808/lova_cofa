'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS } from '@/lib/coffee-data';
import { LOVA_EASE_ARRAY } from '@/lib/gsap-utils';

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Полноэкранное меню: открывается плавной шторкой,
 * пункты крупные, при наведении остальные приглушаются,
 * справа появляется карточка-превью выбранной секции.
 */
export function FullscreenMenu({ isOpen, onClose }: FullscreenMenuProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const activePreview =
    NAV_ITEMS.find((item) => item.id === hoveredId) ?? NAV_ITEMS[0];

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleLinkClick = (href: string) => {
    onClose();
    const target = document.querySelector(href);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth' });
      }, 280);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="fullscreen-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Навигация по сайту"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.72, ease: LOVA_EASE_ARRAY }}
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#140B07]/98 px-6 pb-8 pt-24 text-crema backdrop-blur-2xl md:px-14"
        >
          <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <nav
              aria-label="Основная навигация"
              className="flex flex-col gap-2 lg:col-span-7"
            >
              {NAV_ITEMS.map((item, idx) => {
                const isDimmed = hoveredId !== null && hoveredId !== item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{
                      opacity: isDimmed ? 0.28 : 1,
                      y: 0,
                      x: hoveredId === item.id ? 14 : 0,
                    }}
                    transition={{
                      duration: 0.45,
                      delay: 0.05 + idx * 0.04,
                      ease: LOVA_EASE_ARRAY,
                    }}
                    className="group flex min-h-[56px] items-baseline justify-between border-b border-crema/15 py-4 transition-colors"
                  >
                    <span className="font-display text-3xl font-medium tracking-tight sm:text-5xl lg:text-6xl">
                      {item.label}
                    </span>
                    <span className="text-sm text-caramel opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      Перейти
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
              <motion.div
                key={activePreview.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: LOVA_EASE_ARRAY }}
                style={{ background: activePreview.surfaceTone }}
                className="relative flex h-[400px] w-full max-w-[380px] flex-col justify-between overflow-hidden rounded-[2rem] border border-crema/15 p-8 shadow-[0_24px_56px_-16px_rgba(6,2,1,0.85)]"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-crema/25 px-3.5 py-1 text-xs uppercase tracking-[0.18em] text-crema">
                    {activePreview.previewTag}
                  </span>
                </div>

                <div className="relative my-auto flex items-center justify-center">
                  <div className="h-40 w-40 rounded-full border border-crema/20 bg-espresso/60" />
                  <div className="absolute h-24 w-24 rounded-full border border-caramel/50" />
                  <span className="absolute font-display text-2xl font-medium text-crema">
                    Lova
                  </span>
                </div>

                <p className="text-base leading-relaxed text-crema/90">
                  {activePreview.previewCaption}
                </p>
              </motion.div>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-crema/15 pt-6 text-xs uppercase tracking-[0.2em] text-crema/75">
            <span>Lova Cofa — Love &amp; Specialty Coffee</span>
            <span>Ежедневно на Покровке, 27</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
