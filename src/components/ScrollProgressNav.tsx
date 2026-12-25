'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const SECTIONS = [
  { id: 'hero', label: 'Hero' },
  { id: 'what-i-do', label: 'What I do' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'skills', label: 'Skills' },
  { id: 'flight-plan', label: 'Experience' },
  { id: 'kind-words', label: 'Kind words' },
  { id: 'contact', label: 'Contact' },
];

export function ScrollProgressNav() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    function onScroll() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0);

      if (pathname !== '/') return;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          setActiveId(SECTIONS[i].id);
          break;
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <>
      {/* Top scroll progress bar */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[60] h-[2px] w-full bg-transparent"
      >
        <div
          className="h-full bg-[var(--accent)] transition-[width] duration-75"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Right-edge dot navigator on Home desktop */}
      {pathname === '/' && (
        <nav
          aria-label="Section navigator"
          className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 xl:flex"
        >
          {SECTIONS.map((s) => {
            const isActive = activeId === s.id;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-label={`Jump to ${s.label}`}
                title={s.label}
                className={`h-2.5 w-2.5 rounded-full border transition-all ${
                  isActive
                    ? 'scale-125 border-[var(--accent)] bg-[var(--accent)]'
                    : 'border-[var(--muted)]/50 bg-transparent hover:border-[var(--accent)]'
                }`}
              />
            );
          })}
        </nav>
      )}
    </>
  );
}
