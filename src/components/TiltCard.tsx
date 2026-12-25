'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

interface TiltCardProps {
  href: string;
  platform: string;
  scale: string;
  title: string;
  problem: string;
  role: string;
  externalUrl?: string;
}

export function TiltCard({
  href,
  platform,
  scale,
  title,
  problem,
  role,
  externalUrl,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - y) * 8;
    const rotateY = (x - 0.5) * 8;

    setStyle({
      transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`,
      backgroundImage: `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(31, 209, 139, 0.12), transparent 55%)`,
    });
  }

  function handleMouseLeave() {
    setStyle({
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      backgroundImage: 'none',
    });
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className="group relative flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 transition-all duration-200 hover:border-[var(--accent)]/60"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-[var(--muted)]">{platform}</span>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-2.5 py-0.5 font-mono text-xs text-[var(--accent)]">
              {scale}
            </span>
            {externalUrl && (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${title} live product`}
                className="relative z-10 inline-flex h-6 w-6 items-center justify-center rounded-md border border-[var(--line)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <Link
          href={href}
          className="mt-4 block after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <h3 className="font-display text-2xl tracking-wide text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
            {title}
          </h3>
        </Link>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{problem}</p>
      </div>
      <p className="mt-6 border-t border-[var(--line)] pt-3 font-mono text-xs text-[var(--text)]">
        {role}
      </p>
    </div>
  );
}
