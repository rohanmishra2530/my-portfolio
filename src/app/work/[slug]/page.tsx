import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink } from 'lucide-react';
import { getAllWork, getWorkBySlug } from '@/lib/work';
import { siteConfig } from '@/data/profile';

const COMPANY_PRODUCTS = [
  {
    name: 'StreamOS',
    scale: '50K+ users',
    description: 'Live streaming and webinar platform.',
    url: 'https://streamos.in/',
  },
  {
    name: 'TeachX',
    scale: '10K+ users',
    description: 'EdTech and virtual learning platform.',
    url: 'https://teachx.in/',
  },
  {
    name: 'Webinar.gg',
    scale: '100K+ web users',
    description: 'Webinar and live broadcasting platform.',
    url: 'https://webinar.gg/',
  },
];

export async function generateStaticParams() {
  return getAllWork().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getWorkBySlug(slug);
  if (!item) return { title: 'Not Found' };
  const title = siteConfig.showClientNames ? item.title : item.genericTitle;
  return {
    title,
    description: item.problem,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = getAllWork();
  const index = all.findIndex((i) => i.slug === slug);
  if (index === -1) notFound();

  const item = all[index];
  const prev = index > 0 ? all[index - 1] : null;
  const next = index < all.length - 1 ? all[index + 1] : null;
  const displayTitle = siteConfig.showClientNames ? item.title : item.genericTitle;
  const isCompanyPlatform = ['streamos', 'teachx', 'webinar-gg'].includes(item.slug);

  return (
    <article className="max-w-3xl">
      <Link
        href="/work"
        className="font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[#D8B36A]"
      >
        &larr; Back to all work
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="uppercase tracking-wider text-[#D8B36A]">{item.category}</span>
          <span className="text-[var(--text-muted)]">&middot;</span>
          <span className="text-[var(--text-muted)]">{item.platform}</span>
          <span className="rounded-full border border-[#D8B36A]/30 bg-[#D8B36A]/10 px-2.5 py-0.5 text-[#D8B36A]">
            {item.scale}
          </span>
        </div>

        <h1 className="mt-3 font-display text-4xl tracking-tight text-[var(--text-primary)] sm:text-5xl">
          {displayTitle}
        </h1>

        {item.externalUrl && (
          <div className="mt-5">
            <a
              href={item.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#5B3FD6] px-5 py-2.5 text-sm font-semibold text-[#F5F0E6] transition-colors hover:bg-[#9B7BFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B36A]"
            >
              <span>View live product</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}
      </header>

      <div className="mt-10 space-y-8 border-t border-[var(--border-subtle)] pt-8">
        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#D8B36A]">
            1. Problem statement
          </h2>
          <p className="mt-2 text-lg font-medium leading-relaxed text-[var(--text-primary)]">
            {item.problem}
          </p>
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#D8B36A]">
            2. Context and scale
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[var(--text-muted)]">
            {item.context}
          </p>
          {isCompanyPlatform && (
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {COMPANY_PRODUCTS.map((prod) => (
                <a
                  key={prod.name}
                  href={prod.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[#D8B36A]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[var(--text-primary)] group-hover:text-[#D8B36A]">
                      {prod.name}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-[#D8B36A]" />
                  </div>
                  <p className="mt-1 font-mono text-xs text-[#D8B36A]">{prod.scale}</p>
                  <p className="mt-2 text-xs text-[var(--text-muted)]">{prod.description}</p>
                </a>
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#D8B36A]">
            3. My role
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[var(--text-muted)]">{item.role}</p>
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#D8B36A]">
            4. What I did
          </h2>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-base leading-relaxed text-[var(--text-muted)]">
            {item.whatIDid.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#D8B36A]">
            5. Trade-offs and decisions
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[var(--text-muted)]">
            {item.tradeOffs}
          </p>
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#D8B36A]">
            6. Outcome
          </h2>
          <p className="mt-2 text-base font-medium leading-relaxed text-[var(--text-primary)]">
            {item.outcome}
          </p>
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#D8B36A]">
            7. What I&apos;d do differently
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[var(--text-muted)]">
            {item.differently}
          </p>
        </section>

        <section className="rounded-2xl border border-dashed border-[#D8B36A]/40 bg-[var(--bg-surface)] p-6">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#D8B36A]">
            8. Artefacts
          </h2>
          <p className="mt-2 font-mono text-sm text-[var(--text-muted)]">
            {item.artefactLabel}
          </p>
        </section>

        <section>
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#D8B36A]">
            9. Tags
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-[var(--text-muted)]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Prev / Next navigation */}
      <nav
        aria-label="Project navigation"
        className="mt-14 grid gap-4 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/work/${prev.slug}`}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[#D8B36A]"
          >
            <span className="font-mono text-xs text-[var(--text-muted)]">&larr; Previous</span>
            <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
              {siteConfig.showClientNames ? prev.title : prev.genericTitle}
            </p>
          </Link>
        ) : (
          <div />
        )}
        {next && (
          <Link
            href={`/work/${next.slug}`}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-right transition-colors hover:border-[#D8B36A]"
          >
            <span className="font-mono text-xs text-[var(--text-muted)]">Next &rarr;</span>
            <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
              {siteConfig.showClientNames ? next.title : next.genericTitle}
            </p>
          </Link>
        )}
      </nav>
    </article>
  );
}
