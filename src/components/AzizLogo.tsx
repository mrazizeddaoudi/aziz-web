import React from 'react';
import { motion } from 'framer-motion';

interface AzizLogoProps {
  size?: number;
  variant?: 'light' | 'dark' | 'gold';
  animated?: boolean;
  className?: string;
}

/**
 * Unified monogram combining:
 * - Letterforms A and Z interlocked
 * - Abstracted Moroccan 8-point geometric star (Rub el Hizb inspired)
 * - Continuous base line evoking ground excavation transitioning to a digital axis
 */
export const AzizLogo: React.FC<AzizLogoProps> = ({
  size = 40,
  variant = 'dark',
  animated = false,
  className = '',
}) => {
  const starStroke = variant === 'light' ? '#D4BA87' : '#B99A62';
  const letterStroke =
    variant === 'light'
      ? '#F5F0E6'
      : variant === 'gold'
      ? '#B99A62'
      : '#123C32';

  const drawTransition = (delay: number, duration = 0.75) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration, delay, ease: [0.16, 1, 0.3, 1] as const },
      opacity: { duration: 0.25, delay },
    },
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Aziz Eddaoudi monogram"
      role="img"
    >
      {/* Outer octagonal Moroccan star square 1 */}
      <motion.rect
        x="19"
        y="19"
        width="42"
        height="42"
        stroke={starStroke}
        strokeWidth="1.6"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? drawTransition(0.05, 0.85) : undefined}
      />
      {/* Rotated square 2 forming the 8-point Rub el Hizb frame */}
      <motion.rect
        x="19"
        y="19"
        width="42"
        height="42"
        transform="rotate(45 40 40)"
        stroke={starStroke}
        strokeWidth="1.6"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? drawTransition(0.25, 0.85) : undefined}
      />
      {/* Inner geometric compass diamond */}
      <motion.circle
        cx="40"
        cy="40"
        r="2.2"
        fill={starStroke}
        initial={animated ? { scale: 0, opacity: 0 } : false}
        animate={animated ? { scale: 1, opacity: 1, transition: { delay: 0.9, duration: 0.3 } } : undefined}
      />
      {/* Monogram A + Z architectural paths */}
      <motion.path
        d="M27 51 L40 25 L53 51"
        stroke={letterStroke}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? drawTransition(0.55, 0.7) : undefined}
      />
      {/* Crossbar of A morphing seamlessly into Z diagonal and ground-to-digital axis */}
      <motion.path
        d="M31.5 41.5 H48.5 L31.5 51 H56"
        stroke={letterStroke}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? drawTransition(0.75, 0.7) : undefined}
      />
    </svg>
  );
};
