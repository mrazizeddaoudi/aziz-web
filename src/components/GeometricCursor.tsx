import React, { useEffect, useState } from 'react';

interface Point {
  x: number;
  y: number;
  id: number;
}

/**
 * Subtle Moroccan geometry cursor trail for desktop only.
 * Respects prefers-reduced-motion and hides on touch/mobile pointers.
 */
export const GeometricCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState<Point[]>([]);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    let counter = 0;
    let lastTime = 0;

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const now = performance.now();
      if (now - lastTime > 48) {
        lastTime = now;
        counter += 1;
        const id = counter;
        setTrail((prev) => [...prev.slice(-5), { x: e.clientX, y: e.clientY, id }]);
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] no-print hidden lg:block" aria-hidden="true">
      {trail.map((pt, idx) => (
        <span
          key={pt.id}
          style={{
            transform: `translate3d(${pt.x - 4}px, ${pt.y - 4}px, 0) rotate(45deg)`,
            opacity: ((idx + 1) / (trail.length + 1)) * 0.28,
          }}
          className="fixed left-0 top-0 h-2 w-2 border border-[#B99A62] transition-opacity duration-300"
        />
      ))}
      <span
        style={{
          transform: `translate3d(${pos.x - 10}px, ${pos.y - 10}px, 0) rotate(45deg)`,
        }}
        className="fixed left-0 top-0 h-5 w-5 border border-[#B99A62]/55 transition-transform duration-75 ease-out"
      />
    </div>
  );
};
