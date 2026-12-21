import Link from 'next/link';
import { jokes } from '@/data/jokes';

export default function NotFound() {
  return (
    <section className="py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-[#D8B36A]">
        {jokes.notFound.code}
      </p>
      <h1 className="mt-2 font-display text-4xl tracking-tight text-[var(--text-primary)] sm:text-5xl">
        {jokes.notFound.title}
      </h1>
      <p className="mt-4 max-w-md text-base text-[var(--text-muted)]">
        {jokes.notFound.subtitle}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-xl bg-[#5B3FD6] px-5 py-2.5 text-sm font-semibold text-[#F5F0E6] transition-colors hover:bg-[#9B7BFF]"
        >
          Go home
        </Link>
        <Link
          href="/work"
          className="rounded-xl border border-[#D8B36A]/40 px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[#D8B36A]"
        >
          View work
        </Link>
      </div>
    </section>
  );
}
