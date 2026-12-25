'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Plane } from 'lucide-react';

export function FlightTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 45%'],
  });

  const left = useTransform(scrollYProgress, [0, 1], ['4%', '92%']);
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-18, 0, 14]);

  return (
    <div ref={containerRef} className="my-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
      <div className="flex items-center justify-between font-mono text-xs">
        <div>
          <span className="font-semibold text-[var(--accent)]">DEL</span>
          <span className="ml-2 text-[var(--muted)]">Vivanta Edu Tech</span>
        </div>
        <div className="text-right">
          <span className="mr-2 text-[var(--muted)]">AppX / CreatorX</span>
          <span className="font-semibold text-[var(--accent)]">NOI</span>
        </div>
      </div>

      <div className="relative mt-5 flex h-6 items-center">
        <div className="h-[2px] w-full border-t border-dashed border-[var(--accent)]/40" />
        <motion.div
          style={{ left, rotate }}
          className="absolute -translate-x-1/2 text-[var(--accent)]"
          aria-hidden="true"
        >
          <Plane className="h-5 w-5" />
        </motion.div>
      </div>
    </div>
  );
}
