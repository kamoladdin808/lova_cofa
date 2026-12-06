import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Единый «тягучий» easing сайта, вдохновлённый льющимся эспрессо */
export const LOVA_EASE_ARRAY: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const LOVA_EASE_CSS = 'cubic-bezier(0.16, 1, 0.3, 1)';
export const LOVA_GSAP_EASE = 'expo.out';

let isGsapRegistered = false;

/** Безопасная однократная регистрация ScrollTrigger на клиенте */
export function ensureGsapRegistered(): void {
  if (typeof window === 'undefined' || isGsapRegistered) return;
  gsap.registerPlugin(ScrollTrigger);
  isGsapRegistered = true;
}

/** Разбивка строки на слова и символы без платного плагина SplitText */
export interface SplitWord {
  word: string;
  chars: string[];
}

export function splitTextToWords(text: string): SplitWord[] {
  return text.split(' ').map((word) => ({
    word,
    chars: Array.from(word),
  }));
}

