import Link from 'next/link';
import { jokes } from '@/data/jokes';

export default function NotFound() {
  return (
    <section className="py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
        {jokes.notFound.code}
      </p>
      <h1 className="mt-2 font-display text-4xl uppercase tracking-tight text-[var(--text)] sm:text-5xl">
        {jokes.notFound.title}
      </h1>
      <p className="mt-4 max-w-md text-base text-[var(--muted)]">
        {jokes.notFound.subtitle}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[#0B0B0C] transition-opacity hover:opacity-90"
        >
          Go home
        </Link>
        <Link
          href="/work"
          className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
        >
          View work
        </Link>
      </div>
    </section>
  );
}
