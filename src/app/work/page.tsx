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
      <h1 className="font-display text-4xl uppercase tracking-tight text-[var(--text)] sm:text-5xl">
        Products &amp; case studies
      </h1>

      <WorkGrid items={items} showClientNames={siteConfig.showClientNames} />
    </div>
  );
}
