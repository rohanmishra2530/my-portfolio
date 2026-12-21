'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { profile } from '@/data/profile';

function AnimatedNumber({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!isInView) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(target);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let rafId: number;

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return <span ref={ref}>{display}</span>;
}

export function StatStrip() {
  return (
    <section
      aria-label="Key metrics"
      className="mt-20 border-y border-[var(--border-subtle)] py-10"
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
        {profile.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col">
            <div className="font-display text-3xl tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {stat.prefix && <span>{stat.prefix}</span>}
              <AnimatedNumber target={stat.value} />
              {stat.suffix && <span className="text-[#D8B36A]">{stat.suffix}</span>}
            </div>
            <p className="mt-1.5 text-sm leading-snug text-[var(--text-muted)]">
              {stat.label}
            </p>
            {stat.footnote && (
              <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]/80">
                {stat.footnote}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
