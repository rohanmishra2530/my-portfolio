import type { Metadata } from 'next';
import Link from 'next/link';
import { profile, siteConfig } from '@/data/profile';

export const metadata: Metadata = {
  title: 'Connect',
  description: `Get in touch with ${profile.name} — ${profile.availability} in ${profile.location}.`,
};

export default function ConnectPage() {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-widest text-[#D8B36A]">Connect</p>
      <h1 className="mt-2 font-display text-4xl tracking-tight text-[var(--text-primary)] sm:text-5xl">
        Let&apos;s talk <span className="italic text-[#D8B36A]">product</span>.
      </h1>
      <p className="mt-4 text-base text-[var(--text-muted)]">
        {profile.availability}. Based in {profile.location}.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[#D8B36A]"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-[#D8B36A]">Email</p>
          <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
            {profile.email}
          </p>
        </a>

        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[#D8B36A]"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-[#D8B36A]">LinkedIn</p>
          <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
            linkedin.com/in/rohan-mishra-288080202
          </p>
        </a>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-[#D8B36A]">GitHub</p>
          {profile.github ? (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 block text-sm font-medium text-[var(--text-primary)] hover:text-[#D8B36A]"
            >
              {profile.github}
            </a>
          ) : (
            <p className="mt-1.5 font-mono text-xs text-[var(--text-muted)]">[ADD: GitHub URL]</p>
          )}
        </div>

        <Link
          href={profile.resumePath}
          download
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[#D8B36A]"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-[#D8B36A]">Resume</p>
          <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
            Download PDF &darr;
          </p>
        </Link>
      </div>

      {siteConfig.enableContactForm && siteConfig.formspreeEndpoint && (
        <form
          action={siteConfig.formspreeEndpoint}
          method="POST"
          className="mt-12 space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
        >
          <h2 className="font-display text-2xl text-[var(--text-primary)]">Send a message</h2>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-[var(--text-primary)]">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[var(--text-primary)]">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-[var(--text-primary)]"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              className="mt-1 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[#5B3FD6] px-5 py-2.5 text-sm font-semibold text-[#F5F0E6] transition-colors hover:bg-[#9B7BFF]"
          >
            Send message
          </button>
        </form>
      )}
    </div>
  );
}
