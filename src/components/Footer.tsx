import Link from 'next/link';
import { profile } from '@/data/profile';
import { jokes } from '@/data/jokes';

export function Footer() {
  return (
    <footer className="mt-28 border-t border-[var(--border-subtle)] py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-display text-xl italic text-[#D8B36A]">{profile.shortMark}</p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">{jokes.footerLine}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm">
          <a
            href={`mailto:${profile.email}`}
            className="text-[var(--text-muted)] transition-colors hover:text-[#D8B36A]"
          >
            Email
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-muted)] transition-colors hover:text-[#D8B36A]"
          >
            LinkedIn
          </a>
          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-muted)] transition-colors hover:text-[#D8B36A]"
            >
              GitHub
            </a>
          )}
          <Link
            href={profile.resumePath}
            download
            className="text-[var(--text-muted)] transition-colors hover:text-[#D8B36A]"
          >
            Resume
          </Link>
        </div>
      </div>
    </footer>
  );
}
