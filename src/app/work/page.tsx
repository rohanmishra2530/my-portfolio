import type { Metadata } from 'next';
import { getAllWork } from '@/lib/work';
import { siteConfig } from '@/data/profile';
import { WorkGrid } from '@/components/WorkGrid';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Case studies and shipped products across Android apps, SaaS/EdTech platforms, and founder projects.',
};

export default function WorkPage() {
  const items = getAllWork();

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">Work</p>
      <h1 className="mt-2 font-display text-4xl uppercase tracking-tight text-[var(--text)] sm:text-5xl">
        Products &amp; case studies
      </h1>
      <p className="mt-4 max-w-2xl text-base text-[var(--muted)]">
        Android apps, live-streaming and EdTech platforms, and founder projects I have owned from requirements to release.
      </p>

      <WorkGrid items={items} showClientNames={siteConfig.showClientNames} />
    </div>
  );
}
