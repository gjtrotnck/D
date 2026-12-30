import React from 'react';
import { ASSETS, EdelhafenDistrict } from '../data/loreData';

export function ImperialSeal({
  label,
  tone = 'imperial',
  className = '',
}: {
  label: string;
  tone?: 'imperial' | 'official';
  className?: string;
}) {
  const stroke = tone === 'imperial' ? '#7A1E24' : '#5A5148';
  const fill = tone === 'imperial' ? 'rgba(122, 30, 36, 0.06)' : 'rgba(90, 81, 72, 0.05)';

  return (
    <div
      className={`inline-flex items-center justify-center rounded-full border select-none ${className}`}
      style={{
        borderColor: stroke,
        backgroundColor: fill,
        color: stroke,
        width: 72,
        height: 72,
      }}
      aria-label={label}
    >
      <div
        className="flex flex-col items-center justify-center rounded-full border border-dashed text-center px-1"
        style={{
          borderColor: stroke,
          width: 60,
          height: 60,
        }}
      >
        <span className="font-display-latin text-[10px] tracking-[0.18em] leading-none">
          VALESIA
        </span>
        <span className="mt-1 font-editorial text-[9px] font-semibold leading-tight">
          {label}
        </span>
      </div>
    </div>
  );
}

export function RoseWaxSeal({
  size = 78,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <img
      src={ASSETS.waxSealValesia}
      alt="황실 인준 장미 실링 왁스"
      referrerPolicy="no-referrer"
      width={size}
      height={size}
      className={`shrink-0 select-none object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

export function HairlineRule({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-[#D7CEBE]" />
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path d="M5 0.5L9.5 5L5 9.5L0.5 5L5 0.5Z" stroke="#B5A892" strokeWidth="1" />
      </svg>
      <div className="h-px flex-1 bg-[#D7CEBE]" />
    </div>
  );
}

export function DistrictEmblem({
  emblem,
  color = '#5A5148',
  className = 'w-14 h-14',
}: {
  emblem: EdelhafenDistrict['emblem'];
  color?: string;
  className?: string;
}) {
  switch (emblem) {
    case 'palace':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M8 50H56M14 50V28H24V50M40 50V28H50V50M24 50V20H40V50" stroke={color} strokeWidth="1.4" />
          <path d="M32 10L36 20H28L32 10ZM12 28L19 22L26 28M38 28L45 22L52 28" stroke={color} strokeWidth="1.4" />
          <path d="M29 50V40A3 3 0 0 1 35 40V50" stroke={color} strokeWidth="1.4" />
          <circle cx="32" cy="30" r="2.2" stroke={color} strokeWidth="1.4" />
        </svg>
      );
    case 'tower':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M18 54H46M24 54L26 26H38L40 54" stroke={color} strokeWidth="1.4" />
          <path d="M24 26C24 17 27.5 12 32 12C36.5 12 40 17 40 26" stroke={color} strokeWidth="1.4" />
          <path d="M32 12V6M29 36H35M32 33V43" stroke={color} strokeWidth="1.4" />
          <circle cx="48" cy="18" r="5" stroke={color} strokeWidth="1.2" />
          <path d="M46 14.5C47.5 16.5 47.5 19.5 46 21.5" stroke={color} strokeWidth="1.2" />
        </svg>
      );
    case 'monastery':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M12 52H52M18 52V28L32 18L46 28V52" stroke={color} strokeWidth="1.4" />
          <path d="M32 10V18M28.5 13H35.5" stroke={color} strokeWidth="1.4" />
          <path d="M26 52V38C26 34.7 28.7 32 32 32C35.3 32 38 34.7 38 38V52" stroke={color} strokeWidth="1.4" />
          <circle cx="32" cy="25" r="2.5" stroke={color} strokeWidth="1.2" />
        </svg>
      );
    case 'lighthouse':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M10 48C18 46 24 44 54 52" stroke={color} strokeWidth="1.4" />
          <path d="M26 46L29 18H35L38 46" stroke={color} strokeWidth="1.4" />
          <path d="M27 18H37M28 12H36L32 8L28 12Z" stroke={color} strokeWidth="1.4" />
          <path d="M28 18V12M36 18V12M42 14L52 10M42 16L54 16M22 14L12 10" stroke={color} strokeWidth="1.2" />
        </svg>
      );
    case 'villa':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M10 52H54M14 52V34H30V52M30 52V24H50V52" stroke={color} strokeWidth="1.4" />
          <path d="M11 34L22 25L33 34M27 24L40 14L53 24" stroke={color} strokeWidth="1.4" />
          <rect x="37" y="30" width="6" height="8" stroke={color} strokeWidth="1.2" />
          <path d="M20 52V42H24V52" stroke={color} strokeWidth="1.2" />
        </svg>
      );
    case 'harbor':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M8 46C14 49 20 49 26 46C32 49 38 49 44 46C50 49 54 48 58 46" stroke={color} strokeWidth="1.4" />
          <path d="M16 40H48L44 46H20L16 40Z" stroke={color} strokeWidth="1.4" />
          <path d="M32 40V14M32 16L45 33H32M32 20L21 34H32" stroke={color} strokeWidth="1.4" />
        </svg>
      );
    case 'slum':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M8 52H56M12 52V34L24 26L30 34V52M32 52V38L44 30L52 38V52" stroke={color} strokeWidth="1.4" />
          <path d="M20 52V42H24V52M38 52V44H42V52" stroke={color} strokeWidth="1.2" />
          <path d="M20 18H28M16 22H24M40 16H48" stroke={color} strokeWidth="1.2" />
        </svg>
      );
  }
}

export function PortraitPlaceholderArt({
  monogram,
  nameKo,
  accent,
  ink,
  bg,
}: {
  monogram: string;
  nameKo: string;
  accent: string;
  ink: string;
  bg: string;
}) {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center"
      style={{
        background: `linear-gradient(160deg, ${bg} 0%, #F7F3EC 55%, ${bg} 100%)`,
        color: ink,
      }}
    >
      <div
        className="pointer-events-none absolute inset-3 border opacity-60"
        style={{ borderColor: accent }}
      />
      <div
        className="pointer-events-none absolute inset-[18px] border border-dashed opacity-35"
        style={{ borderColor: ink }}
      />
      <svg
        width="56"
        height="56"
        viewBox="0 0 64 64"
        fill="none"
        className="mb-3 opacity-75"
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="26" stroke={accent} strokeWidth="1" />
        <path
          d="M32 6V12M32 52V58M6 32H12M52 32H58"
          stroke={accent}
          strokeWidth="1"
        />
        <circle cx="32" cy="24" r="7" stroke={ink} strokeWidth="1.2" />
        <path
          d="M19 46C21 38.5 26 35 32 35C38 35 43 38.5 45 46"
          stroke={ink}
          strokeWidth="1.2"
        />
      </svg>
      <div
        className="font-display-latin text-3xl font-semibold tracking-[0.14em]"
        style={{ color: accent }}
      >
        {monogram}
      </div>
      <div className="mt-1 font-editorial text-xs tracking-wide opacity-75">
        {nameKo}
      </div>
      <div className="mt-3 text-[11px] opacity-60">
        외형 이미지 미등록
      </div>
    </div>
  );
}
