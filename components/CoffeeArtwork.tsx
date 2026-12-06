'use client';

import React from 'react';
import type { AtmosphereItem, DrinkItem } from '@/lib/coffee-data';

interface DrinkArtworkProps {
  variant: DrinkItem['artVariant'];
  surfaceTone: string;
  accentColor: string;
}

/**
 * Процедурный SVG-арт напитков на чистых поверхностях без размытых цветовых пятен.
 */
export function DrinkArtwork({
  variant,
  surfaceTone,
  accentColor,
}: DrinkArtworkProps) {
  return (
    <div
      style={{ background: surfaceTone }}
      className="relative h-full w-full overflow-hidden rounded-[1.5rem] border border-crema/10 transition-transform duration-500 ease-pour group-hover:scale-[1.04]"
    >
      <svg
        viewBox="0 0 260 280"
        className="relative z-10 h-full w-full p-6 transition-transform duration-500 ease-pour group-hover:-rotate-1 group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        {/* Графические дуги на заднем плане */}
        <circle
          cx="130"
          cy="140"
          r="96"
          fill="none"
          stroke={accentColor}
          strokeOpacity="0.14"
          strokeWidth="1"
        />

        {variant === 'espresso' && (
          <g>
            <ellipse cx="130" cy="212" rx="68" ry="14" fill="#0E0704" opacity="0.65" />
            <path
              d="M74 108 H186 L172 192 C169 205 153 210 130 210 C107 210 91 205 88 192 Z"
              fill="#F3E6D3"
            />
            <path
              d="M184 122 C205 122 212 138 206 154 C202 166 189 172 175 172"
              fill="none"
              stroke="#F3E6D3"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <ellipse cx="130" cy="108" rx="56" ry="12" fill="#D98E32" />
            <ellipse cx="130" cy="108" rx="44" ry="8" fill="#3D1C0E" />
            <path
              d="M110 72 Q122 52 112 34 M142 78 Q154 56 144 38"
              stroke="#F3E6D3"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.65"
              fill="none"
            />
          </g>
        )}

        {variant === 'raf' && (
          <g>
            <ellipse cx="130" cy="228" rx="64" ry="12" fill="#0E0704" opacity="0.65" />
            <path
              d="M82 86 H178 L164 218 C162 225 148 228 130 228 C112 228 98 225 96 218 Z"
              fill="#F3E6D3"
            />
            <path d="M87 128 H173 L167 182 H93 Z" fill="#D98E32" />
            <path
              d="M104 156 C116 146 144 166 156 152"
              stroke="#1A0F0A"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <ellipse cx="130" cy="86" rx="48" ry="10" fill="#E8C69A" />
            <path d="M105 84 C115 68 145 68 155 84" fill="#F3E6D3" />
          </g>
        )}

        {variant === 'flat' && (
          <g>
            <ellipse cx="130" cy="214" rx="76" ry="16" fill="#0E0704" opacity="0.65" />
            <path
              d="M68 102 H192 L176 190 C172 204 154 210 130 210 C106 210 88 204 84 190 Z"
              fill="#26140D"
              stroke="#F3E6D3"
              strokeWidth="3"
            />
            <ellipse cx="130" cy="102" rx="62" ry="14" fill="#D98E32" />
            <path
              d="M130 109 C130 109 114 102 114 96 C114 92 118 90 122 90 C126 90 129 93 130 95 C131 93 134 90 138 90 C142 90 146 92 146 96 C146 102 130 109 130 109 Z"
              fill="#F3E6D3"
            />
          </g>
        )}

        {variant === 'iced' && (
          <g>
            <ellipse cx="130" cy="232" rx="56" ry="10" fill="#0E0704" opacity="0.65" />
            <path
              d="M84 72 H176 L164 222 C163 227 148 230 130 230 C112 230 97 227 96 222 Z"
              fill="#F3E6D3"
              opacity="0.18"
              stroke="#F3E6D3"
              strokeWidth="2.5"
            />
            <path
              d="M93 160 H167 L164 222 C163 227 148 230 130 230 C112 230 97 227 96 222 Z"
              fill="#E4572E"
              opacity="0.9"
            />
            <rect
              x="104"
              y="96"
              width="24"
              height="24"
              rx="4"
              transform="rotate(14 116 108)"
              fill="#F3E6D3"
              opacity="0.55"
            />
            <rect
              x="134"
              y="116"
              width="22"
              height="22"
              rx="4"
              transform="rotate(-12 145 127)"
              fill="#F3E6D3"
              opacity="0.45"
            />
            <line
              x1="156"
              y1="32"
              x2="132"
              y2="205"
              stroke="#F3E6D3"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>
        )}

        {variant === 'signature' && (
          <g>
            <circle cx="130" cy="145" r="76" fill="#E4572E" opacity="0.16" />
            <path
              d="M86 84 H174 L162 222 C160 227 148 230 130 230 C112 230 100 227 98 222 Z"
              fill="#D98E32"
              opacity="0.9"
            />
            <circle cx="154" cy="108" r="24" fill="#E4572E" />
            <path
              d="M154 84 V132 M130 108 H178"
              stroke="#F3E6D3"
              strokeWidth="1.5"
              opacity="0.75"
            />
            <path
              d="M88 128 H172"
              stroke="#1A0F0A"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
          </g>
        )}

        {variant === 'filter' && (
          <g>
            <path
              d="M74 68 H186 L142 142 H118 Z"
              fill="#F3E6D3"
              opacity="0.16"
              stroke="#F3E6D3"
              strokeWidth="2.5"
            />
            <path
              d="M94 148 H166 L176 220 C176 226 155 230 130 230 C105 230 84 226 84 220 Z"
              fill="#3B1B0F"
              stroke="#D98E32"
              strokeWidth="2.5"
            />
            <circle cx="130" cy="156" r="3" fill="#D98E32" />
            <circle cx="130" cy="172" r="4" fill="#D98E32" />
          </g>
        )}
      </svg>
    </div>
  );
}

interface AtmosphereArtworkProps {
  variant: AtmosphereItem['variant'];
  surfaceTone: string;
}

/** Иллюстрация для коллажа «Атмосфера» без размытых пятен */
export function AtmosphereArtwork({
  variant,
  surfaceTone,
}: AtmosphereArtworkProps) {
  return (
    <div
      style={{ background: surfaceTone }}
      className="relative h-full w-full overflow-hidden rounded-[1.75rem] border border-crema/15"
    >
      <svg viewBox="0 0 400 320" className="h-full w-full p-6" aria-hidden="true">
        {variant === 'neon' && (
          <g>
            <rect
              x="44"
              y="44"
              width="312"
              height="232"
              rx="22"
              fill="#140A06"
              stroke="#E4572E"
              strokeWidth="2.5"
            />
            <text
              x="200"
              y="150"
              textAnchor="middle"
              fill="#E4572E"
              fontSize="44"
              fontWeight="700"
              letterSpacing="6"
            >
              LOVA
            </text>
            <text
              x="200"
              y="196"
              textAnchor="middle"
              fill="#F3E6D3"
              fontSize="24"
              letterSpacing="10"
            >
              OPEN LATE
            </text>
          </g>
        )}

        {variant === 'cup' && (
          <g>
            <path
              d="M140 62 H260 L242 252 C240 264 222 270 200 270 C178 270 160 264 158 252 Z"
              fill="#F3E6D3"
            />
            <path d="M148 124 H252 L245 204 H155 Z" fill="#D98E32" />
            <text
              x="200"
              y="162"
              textAnchor="middle"
              fill="#1A0F0A"
              fontSize="16"
              fontStyle="italic"
            >
              love you a latte
            </text>
            <ellipse cx="200" cy="62" rx="64" ry="12" fill="#2A160D" />
          </g>
        )}

        {variant === 'bar' && (
          <g>
            <rect x="34" y="210" width="332" height="60" rx="8" fill="#522D18" />
            <circle cx="135" cy="150" r="36" fill="none" stroke="#F3E6D3" strokeWidth="3" />
            <path d="M105 110 H165 L135 162 Z" fill="#D98E32" opacity="0.9" />
            <rect
              x="235"
              y="130"
              width="64"
              height="80"
              rx="10"
              fill="#28150D"
              stroke="#F3E6D3"
              strokeWidth="2"
            />
          </g>
        )}

        {variant === 'vinyl' && (
          <g>
            <circle cx="200" cy="160" r="108" fill="#0F0805" stroke="#F3E6D3" strokeOpacity="0.25" />
            <circle cx="200" cy="160" r="82" fill="none" stroke="#F3E6D3" strokeOpacity="0.16" />
            <circle cx="200" cy="160" r="56" fill="none" stroke="#F3E6D3" strokeOpacity="0.16" />
            <circle cx="200" cy="160" r="34" fill="#E4572E" />
            <circle cx="200" cy="160" r="8" fill="#1A0F0A" />
          </g>
        )}

        {variant === 'pastry' && (
          <g>
            <ellipse cx="200" cy="182" rx="116" ry="56" fill="#F3E6D3" opacity="0.14" />
            <path
              d="M126 176 C126 122 274 122 274 176 C274 206 238 220 200 220 C162 220 126 206 126 176 Z"
              fill="#D98E32"
            />
            <path
              d="M150 156 Q200 132 250 156 M160 182 Q200 160 240 182"
              stroke="#1A0F0A"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              opacity="0.5"
            />
          </g>
        )}
      </svg>
    </div>
  );
}
