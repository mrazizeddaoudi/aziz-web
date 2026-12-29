import React from 'react';
import { AzizLogo } from './AzizLogo';

export const MoroccanStarIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 16,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="6" y="6" width="12" height="12" stroke="currentColor" strokeWidth="1.3" />
    <rect
      x="6"
      y="6"
      width="12"
      height="12"
      transform="rotate(45 12 12)"
      stroke="currentColor"
      strokeWidth="1.3"
    />
  </svg>
);

export const SectionDivider: React.FC<{ light?: boolean; className?: string }> = ({
  light = false,
  className = '',
}) => (
  <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
    <div className={`h-px flex-1 ${light ? 'bg-[#B99A62]/30' : 'bg-[#123C32]/15'}`} />
    <MoroccanStarIcon size={14} className={light ? 'text-[#D4BA87]' : 'text-[#B99A62]'} />
    <div className={`h-px flex-1 ${light ? 'bg-[#B99A62]/30' : 'bg-[#123C32]/15'}`} />
  </div>
);

/**
 * Bespoke architectural SVG mockups for projects without generated photographs,
 * ensuring museum-grade visual cohesion and zero broken images or repetition.
 */
export const ProjectMockupVisual: React.FC<{ mockupKey: string; name: string }> = ({
  mockupKey,
  name,
}) => {
  switch (mockupKey) {
    case 'shubuhat':
      return (
        <div className="relative h-full w-full bg-[#123C32] p-6 flex flex-col justify-between overflow-hidden">
          <div className="moroccan-lattice absolute inset-0 opacity-25" />
          <div className="relative z-10 flex items-center justify-between text-[11px] text-[#D4BA87] font-tabular">
            <span>RESEARCH PLATFORM</span>
            <span>15 PILLARS · 17 PATHS</span>
          </div>
          <div className="relative z-10 my-4 space-y-2.5 text-center">
            <p className="font-editorial text-2xl text-[#F5F0E6]">شُبُهات</p>
            <div className="mx-auto max-w-[200px] border border-[#B99A62]/40 bg-[#0B2620]/70 px-3 py-1.5 text-[11px] text-[#D4BA87]">
              بحث دلالي ومقارنة الأديان
            </div>
          </div>
          <div className="relative z-10 flex items-center justify-between border-t border-[#B99A62]/25 pt-3">
            <span className="font-editorial text-lg text-[#F5F0E6]">{name}</span>
            <MoroccanStarIcon size={14} className="text-[#B99A62]" />
          </div>
        </div>
      );

    case 'rihlat-al-khulud':
      return (
        <div className="relative h-full w-full bg-[#0E2B24] p-6 flex flex-col justify-between overflow-hidden">
          <div className="moroccan-lattice absolute inset-0 opacity-20" />
          <div className="relative z-10 flex items-center justify-between text-[11px] text-[#D4BA87] font-tabular">
            <span>AUTHORED BOOK</span>
            <span>2026 EDITION</span>
          </div>
          <div className="relative z-10 my-4 flex flex-col items-center justify-center text-center gap-2">
            <p className="font-editorial text-2xl text-[#F5F0E6]">رحلة الخلود</p>
            <p className="text-xs text-[#D4BA87]">من الدنيا إلى الآخرة</p>
          </div>
          <div className="relative z-10 flex items-center justify-between border-t border-[#B99A62]/25 pt-3">
            <span className="font-editorial text-base text-[#F5F0E6] truncate pe-2">{name}</span>
            <MoroccanStarIcon size={14} className="text-[#B99A62] shrink-0" />
          </div>
        </div>
      );

    case 'proteinplaces':
      return (
        <div className="relative h-full w-full bg-[#123C32] p-6 flex flex-col justify-between overflow-hidden">
          <div className="moroccan-lattice absolute inset-0 opacity-25" />
          <div className="relative z-10 flex items-center justify-between text-[11px] text-[#D4BA87] tracking-wider font-tabular">
            <span>NUTRITION INDEX</span>
            <span>MULTI-LANG</span>
          </div>
          <div className="relative z-10 grid grid-cols-3 gap-2 my-4">
            {[
              { label: 'Lentils', val: '24g' },
              { label: 'Almonds', val: '21g' },
              { label: 'Chickpeas', val: '19g' },
            ].map((item) => (
              <div
                key={item.label}
                className="border border-[#B99A62]/35 bg-[#0B2620]/70 p-3 flex flex-col gap-1"
              >
                <span className="text-[10px] text-[#F5F0E6]/65">{item.label}</span>
                <span className="font-editorial text-xl text-[#D4BA87] tabular-nums">{item.val}</span>
              </div>
            ))}
          </div>
          <div className="relative z-10 flex items-center justify-between border-t border-[#B99A62]/25 pt-3">
            <span className="font-editorial text-lg text-[#F5F0E6]">{name}</span>
            <MoroccanStarIcon size={14} className="text-[#B99A62]" />
          </div>
        </div>
      );

    case 'caloriecalculatorr':
      return (
        <div className="relative h-full w-full bg-[#191D1B] p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[11px] text-[#B99A62] font-tabular">
            <span>DAILY ENERGY MODEL</span>
            <span>ESTIMATE</span>
          </div>
          <div className="my-4 flex items-center gap-5">
            <svg viewBox="0 0 100 100" className="w-24 h-24 shrink-0">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#2D3531" strokeWidth="6" />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#B99A62"
                strokeWidth="6"
                strokeDasharray="175 251"
                transform="rotate(-90 50 50)"
              />
              <circle
                cx="50"
                cy="50"
                r="30"
                fill="none"
                stroke="#1B5245"
                strokeWidth="4"
                strokeDasharray="120 188"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="flex-1 space-y-2">
              <div className="h-2 bg-[#B99A62]/70 w-4/5" />
              <div className="h-2 bg-[#1B5245] w-3/5" />
              <div className="h-2 bg-[#F5F0E6]/35 w-2/3" />
              <p className="text-[11px] text-[#F5F0E6]/60 pt-1">Balanced macros · AI Q&amp;A</p>
            </div>
          </div>
          <div className="border-t border-[#F5F0E6]/10 pt-3 flex items-center justify-between">
            <span className="font-editorial text-lg text-[#F5F0E6]">{name}</span>
            <MoroccanStarIcon size={14} className="text-[#B99A62]" />
          </div>
        </div>
      );

    case 'roadtogaza':
      return (
        <div className="relative h-full w-full bg-[#1C2420] p-6 flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#123C32]/65 via-transparent to-[#0B2620]/90" />
          <div className="relative z-10 flex items-center justify-between text-[11px] text-[#D4BA87]">
            <span>Humanitarian Archive</span>
            <span className="font-tabular">EN · AR</span>
          </div>
          <div className="relative z-10 my-4 flex flex-col items-center justify-center py-4 border border-[#B99A62]/30">
            <svg viewBox="0 0 180 56" className="w-40 h-14" fill="none">
              <path
                d="M10 46 Q55 18 90 28 T170 10"
                stroke="#B99A62"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <circle cx="10" cy="46" r="3" fill="#F5F0E6" />
              <circle cx="90" cy="28" r="3" fill="#B99A62" />
              <circle cx="170" cy="10" r="3" fill="#D4BA87" />
            </svg>
            <span className="text-[11px] text-[#F5F0E6]/75 tracking-wide mt-1">
              Multilingual Interactive Narrative
            </span>
          </div>
          <div className="relative z-10 border-t border-[#F5F0E6]/15 pt-3 flex items-center justify-between">
            <span className="font-editorial text-lg text-[#F5F0E6]">{name}</span>
            <MoroccanStarIcon size={14} className="text-[#D4BA87]" />
          </div>
        </div>
      );

    case 'oaklandservice':
      return (
        <div className="relative h-full w-full bg-[#ECE5D8] p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[11px] text-[#777B78] font-tabular">
            <span>LOCAL DIRECTORY</span>
            <span>CONCEPT</span>
          </div>
          <div className="my-4 space-y-2.5">
            <div className="bg-[#FAF7F1] border border-[#123C32]/15 px-3 py-2 text-xs text-[#777B78] flex justify-between">
              <span>Search local services...</span>
              <span className="text-[#123C32]">Index</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['Contractors', 'Electrical', 'Landscape', 'Transport'].map((cat) => (
                <div
                  key={cat}
                  className="border border-[#123C32]/12 bg-[#FAF7F1]/80 px-3 py-2 text-xs text-[#191D1B]"
                >
                  {cat}
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-[#123C32]/15 pt-3 flex items-center justify-between">
            <span className="font-editorial text-lg text-[#123C32]">{name}</span>
            <MoroccanStarIcon size={14} className="text-[#B99A62]" />
          </div>
        </div>
      );

    case 'semdes':
      return (
        <div className="relative h-full w-full bg-[#222725] p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[11px] text-[#D4BA87] font-tabular">
            <span>DIGITAL PRODUCTS</span>
            <span>CONCEPT</span>
          </div>
          <div className="my-4 flex items-center justify-center gap-3">
            <div className="w-16 h-20 border border-[#B99A62]/40 bg-[#123C32]/60 flex items-center justify-center">
              <div className="w-6 h-6 border border-[#D4BA87]/70 rotate-45" />
            </div>
            <div className="w-16 h-24 border border-[#D4BA87]/60 bg-[#FAF7F1]/10 flex items-center justify-center">
              <div className="w-8 h-px bg-[#D4BA87]" />
            </div>
            <div className="w-16 h-20 border border-[#B99A62]/40 bg-[#123C32]/60 flex items-center justify-center">
              <div className="w-5 h-5 rounded-full border border-[#D4BA87]/70" />
            </div>
          </div>
          <div className="border-t border-[#F5F0E6]/12 pt-3 flex items-center justify-between">
            <span className="font-editorial text-lg text-[#F5F0E6]">{name}</span>
            <MoroccanStarIcon size={14} className="text-[#B99A62]" />
          </div>
        </div>
      );

    case 'almamlakaai':
      return (
        <div className="relative h-full w-full bg-[#0E3128] p-6 flex flex-col justify-between overflow-hidden">
          <div className="moroccan-lattice absolute inset-0 opacity-30" />
          <div className="relative z-10 flex items-center justify-between text-[11px] text-[#D4BA87] font-tabular">
            <span>ARABIC AI LAB</span>
            <span>EXPLORATION</span>
          </div>
          <div className="relative z-10 my-4 flex items-center justify-center">
            <svg viewBox="0 0 120 80" className="w-36 h-24" fill="none">
              <polygon
                points="60,8 92,24 92,56 60,72 28,56 28,24"
                stroke="#B99A62"
                strokeWidth="1.2"
              />
              <polygon
                points="60,20 80,30 80,50 60,60 40,50 40,30"
                stroke="#D4BA87"
                strokeWidth="1"
              />
              <circle cx="60" cy="40" r="4" fill="#F5F0E6" />
              <line x1="60" y1="8" x2="60" y2="36" stroke="#B99A62" strokeWidth="0.9" />
              <line x1="92" y1="56" x2="64" y2="42" stroke="#B99A62" strokeWidth="0.9" />
              <line x1="28" y1="56" x2="56" y2="42" stroke="#B99A62" strokeWidth="0.9" />
            </svg>
          </div>
          <div className="relative z-10 border-t border-[#B99A62]/25 pt-3 flex items-center justify-between">
            <span className="font-editorial text-lg text-[#F5F0E6]">{name}</span>
            <MoroccanStarIcon size={14} className="text-[#D4BA87]" />
          </div>
        </div>
      );

    case 'realestate':
      return (
        <div className="relative h-full w-full bg-[#EDE7DA] p-6 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[11px] text-[#777B78] font-tabular">
            <span>MOROCCO MARKET</span>
            <span>PLATFORM IDEA</span>
          </div>
          <div className="my-4 flex items-end justify-center gap-2 h-24">
            <div className="w-10 h-14 border border-[#123C32]/35 bg-[#FAF7F1] moroccan-arch-top" />
            <div className="w-12 h-24 border border-[#B99A62] bg-[#123C32] moroccan-arch-top" />
            <div className="w-10 h-16 border border-[#123C32]/35 bg-[#FAF7F1] moroccan-arch-top" />
          </div>
          <div className="border-t border-[#123C32]/15 pt-3 flex items-center justify-between">
            <span className="font-editorial text-base text-[#123C32] truncate pr-2">{name}</span>
            <MoroccanStarIcon size={14} className="text-[#B99A62] shrink-0" />
          </div>
        </div>
      );

    case 'heavymarket':
    default:
      return (
        <div className="relative h-full w-full bg-[#191D1B] p-6 flex flex-col justify-between overflow-hidden">
          <div className="moroccan-lattice absolute inset-0 opacity-20" />
          <div className="relative z-10 flex items-center justify-between text-[11px] text-[#D4BA87] font-tabular">
            <span>FIELD ↔ DIGITAL</span>
            <span>CONCEPT</span>
          </div>
          <div className="relative z-10 my-4 flex flex-col items-center justify-center">
            <svg viewBox="0 0 180 70" className="w-44 h-16" fill="none">
              <path
                d="M15 56 H165"
                stroke="#B99A62"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <path
                d="M42 52 L42 36 L74 36 L74 52 Z"
                stroke="#F5F0E6"
                strokeWidth="1.4"
              />
              <path
                d="M66 36 L98 14 L126 32 L134 44"
                stroke="#D4BA87"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="98" cy="14" r="3" fill="#B99A62" />
              <circle cx="134" cy="44" r="4" stroke="#F5F0E6" strokeWidth="1.3" />
            </svg>
            <span className="text-[11px] text-[#F5F0E6]/70 mt-1">
              Operators · Owners · Worksite Requests
            </span>
          </div>
          <div className="relative z-10 border-t border-[#B99A62]/25 pt-3 flex items-center justify-between">
            <span className="font-editorial text-lg text-[#F5F0E6]">{name}</span>
            <MoroccanStarIcon size={14} className="text-[#B99A62]" />
          </div>
        </div>
      );
  }
};

export const StudioVectorStudy: React.FC<{ studyKey: string }> = ({ studyKey }) => {
  if (studyKey === 'monogram-sheet') {
    return (
      <div className="h-72 w-full bg-[#123C32] p-8 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-4 border border-[#B99A62]/25" />
        <div className="absolute inset-0 flex items-center justify-center opacity-15 pointer-events-none">
          <div className="w-44 h-44 border border-[#D4BA87]" />
        </div>
        <AzizLogo size={108} variant="light" />
        <span className="mt-5 font-tabular text-[11px] tracking-[0.2em] text-[#D4BA87]">
          A / Z · 45° CONSTRUCTION
        </span>
      </div>
    );
  }

  return (
    <div className="h-80 w-full bg-[#FAF7F1] p-8 flex flex-col items-center justify-center relative overflow-hidden border border-[#123C32]/12">
      <svg viewBox="0 0 220 220" className="w-52 h-52" fill="none">
        <rect x="45" y="45" width="130" height="130" stroke="#123C32" strokeWidth="1" />
        <rect
          x="45"
          y="45"
          width="130"
          height="130"
          transform="rotate(45 110 110)"
          stroke="#B99A62"
          strokeWidth="1.2"
        />
        <circle cx="110" cy="110" r="65" stroke="#123C32" strokeWidth="0.6" strokeDasharray="3 4" />
        <polygon
          points="110,18 134,86 202,110 134,134 110,202 86,134 18,110 86,86"
          stroke="#B99A62"
          strokeWidth="1"
          fill="#123C32"
          fillOpacity="0.06"
        />
        <circle cx="110" cy="110" r="4" fill="#123C32" />
      </svg>
      <span className="mt-3 font-tabular text-[11px] tracking-[0.18em] text-[#777B78]">
        OCTAGONAL SYMMETRY STUDY
      </span>
    </div>
  );
};
