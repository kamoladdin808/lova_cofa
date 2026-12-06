'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type CursorMode = 'default' | 'link' | 'look' | 'magnetic';

/**
 * Кастомный курсор-«кружка»:
 * - плавно следует за указателем через rAF lerp
 * - увеличивается на ссылках
 * - превращается в пилюлю «LOOK» над иллюстрациями и карточками
 * - примагничивается к кнопкам с data-cursor="magnetic"
 * На мобильных/тач-экранах полностью отключён.
 */
export function CustomCursor() {
  const isTouchOrMobile = useMediaQuery('(pointer: coarse), (max-width: 768px)');
  const reducedMotion = useReducedMotion();
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isTouchOrMobile || reducedMotion || typeof window === 'undefined') {
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    document.body.classList.add('has-custom-cursor');

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const target = { x: pos.x, y: pos.y };
    let magnetEl: HTMLElement | null = null;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      setVisible(true);
      if (magnetEl) {
        const rect = magnetEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        target.x = cx + (e.clientX - cx) * 0.35;
        target.y = cy + (e.clientY - cy) * 0.35;
      } else {
        target.x = e.clientX;
        target.y = e.clientY;
      }

      const rawTarget = e.target as HTMLElement | null;
      if (!rawTarget) return;

      const cursorAttrEl = rawTarget.closest<HTMLElement>('[data-cursor]');
      const cursorType = cursorAttrEl?.dataset.cursor;

      if (cursorType === 'look') {
        magnetEl = null;
        setMode('look');
      } else if (cursorType === 'magnetic') {
        magnetEl = cursorAttrEl;
        setMode('magnetic');
      } else if (rawTarget.closest('a, button, [role="button"]')) {
        magnetEl = null;
        setMode('link');
      } else {
        magnetEl = null;
        setMode('default');
      }
    };

    const handleLeave = () => setVisible(false);

    const render = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, [isTouchOrMobile, reducedMotion]);

  if (isTouchOrMobile || reducedMotion) return null;

  const sizeClass =
    mode === 'look'
      ? 'h-16 w-16 bg-berry text-crema border-berry shadow-lg'
      : mode === 'magnetic'
        ? 'h-12 w-12 bg-caramel/25 border-caramel scale-110'
        : mode === 'link'
          ? 'h-11 w-11 bg-crema/15 border-crema/80'
          : 'h-6 w-6 bg-transparent border-crema/75';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[95] flex items-center justify-center rounded-full border backdrop-blur-[2px] transition-[width,height,background-color,border-color,opacity] duration-300 ease-pour ${sizeClass} ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Мини-ручка «кружки» в обычном состоянии */}
      {mode === 'default' && (
        <span className="absolute -right-2 h-2.5 w-1.5 rounded-r-full border border-l-0 border-crema/75" />
      )}

      {mode === 'look' && (
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
          look
        </span>
      )}

      {mode === 'magnetic' && (
        <span className="h-1.5 w-1.5 rounded-full bg-caramel" />
      )}
    </div>
  );
}

