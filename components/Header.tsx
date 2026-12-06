'use client';

import React from 'react';

interface HeaderProps {
  isMenuOpen: boolean;
  onToggleMenu: () => void;
}

/** Фиксированная стеклянная навигация с векторной монограммой сердца-зерна */
export function Header({ isMenuOpen, onToggleMenu }: HeaderProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-6">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
        <a
          href="#hero"
          className="glass-nav pointer-events-auto flex min-h-[44px] items-center gap-3 rounded-full px-4 py-2 text-crema transition-transform duration-300 ease-pour hover:scale-[1.02]"
          data-cursor="magnetic"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 shrink-0 text-berry"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 20.5C12 20.5 3.5 14.5 3.5 8.5C3.5 5.4 6 3 9 3C10.8 3 12 4.1 12 4.1C12 4.1 13.2 3 15 3C18 3 20.5 5.4 20.5 8.5C20.5 14.5 12 20.5 12 20.5Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M12 5.5C10.6 9.5 13.4 13.5 12 18"
              stroke="#D98E32"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-display text-sm font-semibold tracking-tight md:text-base">
            LOVA COFA
          </span>
        </a>

        <nav
          aria-label="Быстрая навигация"
          className="glass-nav pointer-events-auto hidden min-h-[44px] items-center gap-6 rounded-full px-6 py-2 text-xs uppercase tracking-[0.2em] text-crema/85 md:flex"
        >
          <a
            href="#footer"
            className="transition-colors duration-150 hover:text-caramel"
          >
            Покровка, 27
          </a>
          <span className="h-3 w-[1px] bg-crema/20" aria-hidden="true" />
          <a
            href="#menu"
            className="transition-colors duration-150 hover:text-caramel"
          >
            Напитки
          </a>
          <a
            href="#journey"
            className="transition-colors duration-150 hover:text-caramel"
          >
            Обжарка
          </a>
          <a
            href="#atmosphere"
            className="transition-colors duration-150 hover:text-caramel"
          >
            Атмосфера
          </a>
        </nav>

        <button
          type="button"
          onClick={onToggleMenu}
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          data-cursor="magnetic"
          className="glass-nav pointer-events-auto flex min-h-[44px] items-center gap-3 rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.22em] text-crema transition-colors duration-150 hover:border-caramel/70"
        >
          <span>{isMenuOpen ? 'Закрыть' : 'Меню'}</span>
          <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
            <span
              className={`h-[1.5px] w-full bg-crema transition-transform duration-300 ease-pour ${
                isMenuOpen ? 'translate-y-[3.75px] rotate-45' : ''
              }`}
            />
            <span
              className={`h-[1.5px] w-full bg-caramel transition-transform duration-300 ease-pour ${
                isMenuOpen ? '-translate-y-[3.75px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>
    </header>
  );
}
