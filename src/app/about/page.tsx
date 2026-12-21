import type { Metadata } from 'next';
import Link from 'next/link';
import { profile } from '@/data/profile';
import { jokes } from '@/data/jokes';

export const metadata: Metadata = {
  title: 'About',
  description:
    'From operations at Vivanta Edu Tech to Customer Success and Product Management across 150+ B2B SaaS accounts.',
};

export default function AboutPage() {
  return (
    <article className="max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-widest text-[#D8B36A]">About</p>
      <h1 className="mt-2 font-display text-4xl tracking-tight text-[var(--text-primary)] sm:text-5xl">
        From operations to customer success to <span className="italic text-[#D8B36A]">shipping product</span>.
      </h1>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-[var(--text-muted)]">
        <p>
          I started in operations at Vivanta Edu Tech in New Delhi, coordinating delivery across academic, operations, IT, and support teams and owning institutional escalations. That role taught me how quickly unclear requirements turn into delivery bottlenecks.
        </p>
        <p>
          In 2021, I joined Creator Economy Tech (AppX &amp; CreatorX) in Noida. Over the last four-plus years, I have grown into leading Customer Success and owning the customer-facing product agenda across 150+ B2B SaaS accounts and a ₹9 Cr+ ARR portfolio.
        </p>
        <p>
          Day to day, I sit between clients, Product, Engineering, and QA: running Voice of Customer loops, scoping custom requirements through POCs, prioritising issues against business impact, and coordinating UAT and releases across web and Android/iOS products.
        </p>
        <p>
          To formalise this product foundation, I am currently pursuing an MBA in IT Management (Product Management) at SVKM&apos;s NMIMS.
        </p>
      </div>

      {/* Release Notes card */}
      <section className="mt-10 rounded-2xl border border-[#D8B36A]/30 bg-[var(--bg-surface)] p-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-xl text-[var(--text-primary)]">
            {jokes.releaseNotes.title}
          </h2>
          <span className="rounded-full border border-[#D8B36A]/40 px-2.5 py-0.5 font-mono text-xs text-[#D8B36A]">
            {jokes.releaseNotes.version}
          </span>
        </div>
        <ul className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
          {jokes.releaseNotes.items.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8B36A]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Won't do this quarter */}
      <section className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#FF6F5B]">
          Won&apos;t do this quarter
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--text-muted)]">
          {jokes.wontDoThisQuarter.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <div className="mt-8">
        <Link
          href={profile.resumePath}
          download
          className="inline-flex items-center justify-center rounded-xl bg-[#5B3FD6] px-5 py-3 text-sm font-semibold text-[#F5F0E6] transition-colors hover:bg-[#9B7BFF]"
        >
          Download resume (PDF)
        </Link>
      </div>

      {/* Education */}
      <section className="mt-16 border-t border-[var(--border-subtle)] pt-10">
        <h2 className="font-display text-2xl text-[var(--text-primary)]">Education</h2>
        <ul className="mt-5 space-y-4">
          {profile.education.map((edu) => (
            <li
              key={edu.degree}
              className="flex flex-col justify-between gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {edu.degree}
                </h3>
                <p className="text-sm text-[var(--text-muted)]">{edu.institution}</p>
              </div>
              <span className="font-mono text-xs text-[#D8B36A]">{edu.period}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Certifications */}
      <section className="mt-12 border-t border-[var(--border-subtle)] pt-10">
        <h2 className="font-display text-2xl text-[var(--text-primary)]">Certifications</h2>
        <ul className="mt-5 space-y-4">
          {profile.certifications.map((cert) => (
            <li
              key={cert.name}
              className="flex flex-col justify-between gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {cert.name}
                </h3>
                <p className="text-sm text-[var(--text-muted)]">{cert.issuer}</p>
              </div>
              <span className="font-mono text-xs text-[var(--text-muted)]">{cert.date}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Languages */}
      <section className="mt-12 border-t border-[var(--border-subtle)] pt-10">
        <h2 className="font-display text-2xl text-[var(--text-primary)]">Languages</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {profile.languages.map((lang) => (
            <li
              key={lang.name}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm text-[var(--text-primary)]"
            >
              <span className="font-medium">{lang.name}</span>{' '}
              <span className="text-[var(--text-muted)]">({lang.level})</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
