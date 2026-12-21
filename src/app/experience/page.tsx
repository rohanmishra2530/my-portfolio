import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import { FlightTimeline } from '@/components/FlightTimeline';

export const metadata: Metadata = {
  title: 'Experience',
  description:
    '6+ years of experience across Product Management, Customer Success, and Operations in SaaS and EdTech.',
};

export default function ExperiencePage() {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-widest text-[#D8B36A]">
        Release Notes
      </p>
      <h1 className="mt-2 font-display text-4xl tracking-tight text-[var(--text-primary)] sm:text-5xl">
        Where I have <span className="italic text-[#D8B36A]">shipped</span>.
      </h1>
      <p className="mt-4 text-base text-[var(--text-muted)]">
        Expand each role to see responsibilities grouped by Product, Delivery, and Customer outcomes.
      </p>

      <FlightTimeline />

      <div className="mt-10 space-y-6">
        {profile.experience.map((exp, index) => (
          <details
            key={exp.company}
            open={index === 0}
            className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors open:border-[#D8B36A]/50"
          >
            <summary className="flex cursor-pointer list-none flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                  {exp.role}
                </h2>
                <p className="text-sm text-[var(--text-muted)]">
                  {exp.company} · {exp.location}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-[#D8B36A]/30 bg-[#D8B36A]/10 px-3 py-1 font-mono text-xs text-[#D8B36A]">
                  {exp.period}
                </span>
                <span
                  className="text-xs text-[var(--text-muted)] transition-transform group-open:rotate-180"
                  aria-hidden="true"
                >
                  &#9662;
                </span>
              </div>
            </summary>

            <div className="mt-6 space-y-6 border-t border-[var(--border-subtle)] pt-6">
              {exp.groups.map((group) => (
                <div key={group.heading}>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#D8B36A]">
                    {group.heading}
                  </h3>
                  <ul className="mt-2.5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {group.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
