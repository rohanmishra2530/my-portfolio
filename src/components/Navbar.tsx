'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '@/data/profile';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/experience', label: 'Experience' },
  { href: '/about', label: 'About' },
  { href: '/connect', label: 'Connect' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  function isActive(href: string) {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  }

  return (
    <header className="sticky top-4 z-50 mx-auto max-w-[1200px] px-4 sm:px-6">
      <div className="flex items-center justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)]/90 px-4 py-2.5 backdrop-blur-md">
        <Link
          href="/"
          className="font-script text-2xl italic tracking-tight text-[var(--accent)] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          aria-label={`${profile.name} — Home`}
        >
          {profile.shortMark}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className={`text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                isActive(link.href)
                  ? 'text-[var(--accent)]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={profile.resumePath}
            download
            className="rounded-lg border border-[var(--accent)]/50 px-3 py-1.5 font-mono text-xs font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[#0B0B0C]"
          >
            Resume
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--line)] px-2.5 text-xs font-medium text-[var(--text)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="mt-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/95 p-4 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive(link.href)
                      ? 'bg-[var(--accent)]/15 text-[var(--accent)]'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href={profile.resumePath}
                download
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg border border-[var(--accent)]/50 px-3 py-2 text-center font-mono text-xs font-medium text-[var(--accent)]"
              >
                Download Resume
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
