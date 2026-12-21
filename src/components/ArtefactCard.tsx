'use client';

import { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import type { ArtefactItem, ArtefactVisual } from '@/data/artefacts';

function renderVisual(visual: ArtefactVisual) {
  switch (visual.type) {
    case 'journey':
      return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visual.stages.map((s, i) => (
            <div
              key={s.stage}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5"
            >
              <p className="font-mono text-[11px] text-[#D8B36A]">
                0{i + 1} · {s.stage}
              </p>
              <p className="mt-1.5 text-xs text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--text-primary)]">Need:</span> {s.need}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                <span className="font-semibold text-[#9B7BFF]">Move:</span> {s.move}
              </p>
            </div>
          ))}
        </div>
      );

    case 'wireframe':
      return (
        <div className="grid gap-4 sm:grid-cols-3">
          {visual.screens.map((screen) => (
            <div
              key={screen.name}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
                <span className="font-mono text-xs font-semibold text-[#D8B36A]">
                  {screen.name}
                </span>
                <span className="flex gap-1" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-muted)]/40" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-muted)]/40" />
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {screen.blocks.map((block) => (
                  <li
                    key={block}
                    className="rounded-lg border border-dashed border-[#D8B36A]/30 bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-primary)]"
                  >
                    {block}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case 'matrix2x2':
      return (
        <div>
          <p className="mb-2 font-mono text-[11px] text-[var(--text-muted)]">
            Axes: {visual.yLabel} (vertical) vs {visual.xLabel} (horizontal)
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {visual.quadrants.map((q) => (
              <div
                key={q.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5"
              >
                <p className="font-mono text-xs font-semibold text-[#D8B36A]">{q.title}</p>
                <ul className="mt-2 space-y-1 text-xs text-[var(--text-muted)]">
                  {q.items.map((it) => (
                    <li key={it}>• {it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      );

    case 'checklist':
      return (
        <ul className="space-y-2">
          {visual.items.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D8B36A]" aria-hidden="true" />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      );

    case 'hub':
      return (
        <div className="space-y-4">
          <div className="mx-auto w-fit rounded-full border border-[#D8B36A] bg-[#5B3FD6]/20 px-5 py-2 font-display text-lg text-[#D8B36A]">
            {visual.center}
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {visual.spokes.map((s) => (
              <div
                key={s.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5"
              >
                <p className="font-mono text-xs font-semibold text-[#D8B36A]">{s.title}</p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'flow':
      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {visual.steps.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-lg border border-[#D8B36A]/40 bg-[var(--bg-base)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)]">
                  {step}
                </span>
                {i < visual.steps.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-[#D8B36A]" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
          {visual.branches && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {visual.branches.map((b) => (
                <div
                  key={b.label}
                  className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 py-2 text-xs"
                >
                  <span className="font-semibold text-[var(--text-primary)]">{b.label}</span>
                  <span className="font-mono text-[#D8B36A]">&rarr; {b.target}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      );

    case 'timeline':
      return (
        <ol className="space-y-2.5">
          {visual.phases.map((p, i) => (
            <li
              key={p.phase}
              className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3"
            >
              <span className="rounded-md bg-[#5B3FD6]/20 px-2 py-0.5 font-mono text-xs text-[#D8B36A]">
                0{i + 1}
              </span>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">{p.phase}</p>
                <p className="text-xs text-[var(--text-muted)]">{p.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      );

    case 'table':
      return (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left font-mono text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-[#D8B36A]">
                {visual.headers.map((h) => (
                  <th key={h} className="px-3 py-2 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visual.rows.map((row, idx) => (
                <tr
                  key={idx}
                  className={`border-b border-[var(--border-subtle)]/60 ${
                    visual.highlightRowIndex === idx ? 'bg-[#5B3FD6]/15' : ''
                  }`}
                >
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2 text-[var(--text-primary)]">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'ia':
      return (
        <div className="space-y-3">
          {visual.levels.map((lvl, i) => (
            <div
              key={lvl.label}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5"
            >
              <p className="font-mono text-xs font-semibold text-[#D8B36A]">
                Level {i + 1}: {lvl.label}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {lvl.items.map((it) => (
                  <span
                    key={it}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      );

    case 'rhythm':
      return (
        <div className="grid gap-3 sm:grid-cols-3">
          {visual.cadence.map((c) => (
            <div
              key={c.day}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5"
            >
              <p className="font-mono text-xs font-semibold text-[#D8B36A]">{c.day}</p>
              <p className="mt-1 text-xs text-[var(--text-primary)]">{c.focus}</p>
              <p className="mt-2 font-mono text-[11px] text-[var(--text-muted)]">{c.owners}</p>
            </div>
          ))}
        </div>
      );
  }
}

export function ArtefactCard({ items }: { items: ArtefactItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  if (!items || items.length === 0) return null;

  const active = items[activeIndex];

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
      <div
        role="tablist"
        aria-label="Project artefacts"
        className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-4"
      >
        {items.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B36A] ${
                isSelected
                  ? 'bg-[#5B3FD6] text-[#F5F0E6]'
                  : 'border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[#D8B36A]/60 hover:text-[var(--text-primary)]'
              }`}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="mt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-[var(--text-primary)]">{active.title}</h3>
          <span className="rounded-full border border-[#D8B36A]/40 bg-[#D8B36A]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#D8B36A]">
            Illustrative recreation, redacted
          </span>
        </div>
        <p className="mt-1 text-sm text-[var(--text-muted)]">{active.whatThisShows}</p>
        <div className="mt-4">{renderVisual(active.visual)}</div>
      </div>
    </div>
  );
}
