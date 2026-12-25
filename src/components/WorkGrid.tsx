'use client';

import { useState } from 'react';
import type { WorkItem } from '@/lib/work';
import { TiltCard } from './TiltCard';

const filters = ['All', 'Android apps', 'Platforms', 'Founder projects'] as const;

export function WorkGrid({
  items,
  showClientNames,
}: {
  items: WorkItem[];
  showClientNames: boolean;
}) {
  const [selected, setSelected] = useState<(typeof filters)[number]>('All');

  const filtered =
    selected === 'All' ? items : items.filter((item) => item.category === selected);

  return (
    <div>
      <div
        className="mt-8 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter projects by category"
      >
        {filters.map((filter) => {
          const active = selected === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setSelected(filter)}
              aria-pressed={active}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                active
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[#0B0B0C] font-semibold'
                  : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)]/60 hover:text-[var(--text)]'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <TiltCard
            key={item.slug}
            href={`/work/${item.slug}`}
            platform={item.platform}
            scale={item.scale}
            title={showClientNames ? item.title : item.genericTitle}
            problem={item.problem}
            role={item.role}
            externalUrl={item.externalUrl}
          />
        ))}
      </div>
    </div>
  );
}
