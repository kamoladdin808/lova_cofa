'use client';

import React from 'react';
import { splitTextToWords } from '@/lib/gsap-utils';

interface SplitTextProps {
  text: string;
  className?: string;
  charClassName?: string;
  wordClassName?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  onCharHover?: (index: number, e: React.MouseEvent<HTMLSpanElement>) => void;
}

/**
 * Компонент разбивки текста на слова и буквы без платных GSAP-плагинов.
 * Сохраняет доступность через aria-label и не держит will-change в покое.
 */
export function SplitText({
  text,
  className = '',
  charClassName = '',
  wordClassName = '',
  as: Component = 'span',
  onCharHover,
}: SplitTextProps) {
  const words = splitTextToWords(text);
  let globalIndex = 0;

  return (
    <Component className={className} aria-label={text}>
      {words.map((wordObj, wIdx) => (
        <span
          key={`${wordObj.word}-${wIdx}`}
          className={`inline-block whitespace-nowrap ${wordClassName}`}
          aria-hidden="true"
        >
          {wordObj.chars.map((char, cIdx) => {
            const currentIdx = globalIndex++;
            return (
              <span
                key={`${char}-${cIdx}`}
                data-char-index={currentIdx}
                onMouseEnter={
                  onCharHover ? (e) => onCharHover(currentIdx, e) : undefined
                }
                className={`inline-block ${charClassName}`}
              >
                {char}
              </span>
            );
          })}
          {wIdx < words.length - 1 && (
            <span className="inline-block w-[0.26em]" aria-hidden="true">
              &nbsp;
            </span>
          )}
        </span>
      ))}
    </Component>
  );
}
