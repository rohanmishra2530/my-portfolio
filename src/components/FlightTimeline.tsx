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
    <div ref={containerRef} className="my-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
      <div className="flex items-center justify-between font-mono text-xs">
        <div>
          <span className="text-[#D8B36A] font-semibold">DEL</span>
          <span className="ml-2 text-[var(--text-muted)]">Vivanta Edu Tech</span>
        </div>
        <div className="text-right">
          <span className="text-[var(--text-muted)] mr-2">AppX / CreatorX</span>
          <span className="text-[#D8B36A] font-semibold">NOI</span>
        </div>
      </div>

      <div className="relative mt-5 h-6 flex items-center">
        <div className="h-[2px] w-full border-t border-dashed border-[#D8B36A]/40" />
        <motion.div
          style={{ left, rotate }}
          className="absolute -translate-x-1/2 text-[#D8B36A]"
          aria-hidden="true"
        >
          <Plane className="h-5 w-5" />
        </motion.div>
      </div>
    </div>
  );
}
