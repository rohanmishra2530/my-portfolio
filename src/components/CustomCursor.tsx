'use client';

import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isWide = window.innerWidth >= 1024;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isWide || !isFine || reduced) return;

    setEnabled(true);

    function onMove(e: MouseEvent) {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      setHovering(!!target?.closest('a, button, summary, [role="tab"]'));
    }

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        transform: `translate3d(${pos.x - 16}px, ${pos.y - 16}px, 0) scale(${hovering ? 1.45 : 1})`,
      }}
      className="pointer-events-none fixed left-0 top-0 z-[90] h-8 w-8 rounded-full border border-[var(--accent)]/80 bg-[var(--accent)]/5 transition-transform duration-150 ease-out"
    />
  );
}
