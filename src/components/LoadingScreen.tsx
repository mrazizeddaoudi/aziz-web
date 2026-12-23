import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AzizLogo } from './AzizLogo';
import { Language } from '../types/portfolio';
import { getTranslations } from '../data/translations';

interface LoadingScreenProps {
  lang: Language;
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ lang, onComplete }) => {
  const t = getTranslations(lang);
  const [phase, setPhase] = useState<'draw' | 'track' | 'exit'>('draw');

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase('track'), 1200);
    const t2 = window.setTimeout(() => setPhase('exit'), 2150);
    const t3 = window.setTimeout(() => onComplete(), 2750);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'exit' && (
        <motion.div
          key="loader-overlay"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#123C32] text-[#F5F0E6] overflow-hidden"
          role="dialog"
          aria-label="Opening animation"
        >
          {/* Subtle animated geometric lattice */}
          <div className="pointer-events-none absolute inset-0 moroccan-lattice opacity-35 animate-lattice-drift" />

          {/* Corner arch hairlines */}
          <div className="pointer-events-none absolute inset-6 border border-[#B99A62]/20" />
          <div className="pointer-events-none absolute inset-8 border border-[#B99A62]/10" />

          {/* Center unified logo & morphing path */}
          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-6"
            >
              <AzizLogo size={116} variant="light" animated />
            </motion.div>

            {/* Earth excavator track morphing into crisp digital line */}
            <div className="relative h-6 w-64 sm:w-80 mb-5 overflow-hidden">
              <svg
                viewBox="0 0 320 24"
                className="w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Ground tread marks transitioning to digital precision line */}
                <motion.path
                  d="M0 12 L15 12 M22 12 L37 12 M44 12 L59 12 M66 12 L81 12 M88 12 L103 12 M110 12 L125 12 M132 12 L320 12"
                  stroke={phase === 'track' ? '#D4BA87' : '#B99A62'}
                  strokeWidth={phase === 'track' ? '1.5' : '2.2'}
                  strokeLinecap="square"
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.25, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
                {/* Crisp digital node dot along axis */}
                <motion.circle
                  cx="316"
                  cy="12"
                  r="2.5"
                  fill="#F5F0E6"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: phase === 'track' ? 1 : 0, scale: phase === 'track' ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
                {/* Subtle tread vertical ticks on left half */}
                {[10, 26, 42, 58, 74, 90, 106].map((x, idx) => (
                  <motion.line
                    key={x}
                    x1={x}
                    y1={7}
                    x2={x}
                    y2={17}
                    stroke="#B99A62"
                    strokeWidth="1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: phase === 'track' ? 0.25 : 0.7 }}
                    transition={{ delay: 0.3 + idx * 0.05, duration: 0.35 }}
                  />
                ))}
              </svg>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-editorial text-2xl sm:text-3xl tracking-[0.18em] text-[#F5F0E6] uppercase"
            >
              Aziz Eddaoudi
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2.5 text-sm sm:text-base text-[#D4BA87] tracking-wide"
            >
              {t.loaderTagline}
            </motion.p>
          </div>

          <button
            type="button"
            onClick={onComplete}
            className="absolute bottom-8 z-20 px-4 py-2 text-xs tracking-wider text-[#F5F0E6]/75 hover:text-[#F5F0E6] border border-[#B99A62]/35 hover:border-[#B99A62] transition-colors cursor-pointer"
          >
            {t.loaderSkip}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
