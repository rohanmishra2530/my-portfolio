'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, Pause } from 'lucide-react';

export function HeroProgrammaticVideo({ compact = false }: { compact?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(isReduced);
    if (isReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });

      // Scene 1 (0-2s): Speech bubble pops in, request card flies into backlog
      tl.fromTo(
        '#pv-speech-bubble',
        { scale: 0.6, opacity: 0, transformOrigin: 'center center' },
        { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' }
      ).fromTo(
        '#pv-card-1',
        { x: -90, y: -30, opacity: 0 },
        { x: 0, y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.2'
      );

      // Scene 2 (2-4.5s): Six cards slide into Now / Next / Later columns
      tl.fromTo(
        '.pv-backlog-card',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.1, ease: 'power2.out' }
      );

      // Scene 3 (4.5-7s): Roadmap ribbon draws & UAT ticks appear
      tl.fromTo(
        '#pv-roadmap-path',
        { strokeDashoffset: 420 },
        { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' }
      ).fromTo(
        '.pv-uat-tick',
        { scale: 0, opacity: 0, transformOrigin: 'center center' },
        { scale: 1, opacity: 1, duration: 0.35, stagger: 0.15, ease: 'back.out(2)' },
        '-=0.4'
      );

      // Scene 4 (7-9s): Rocket launches, phone lights up, charts rise
      tl.fromTo(
        '#pv-rocket',
        { y: 20, opacity: 0 },
        { y: -12, opacity: 1, duration: 0.7, ease: 'power2.out' }
      )
        .fromTo(
          '#pv-phone',
          { scale: 0.9, opacity: 0.4, transformOrigin: 'center center' },
          { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' },
          '-=0.5'
        )
        .fromTo(
          '.pv-chart-bar',
          { scaleY: 0, transformOrigin: 'bottom center' },
          { scaleY: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
          '-=0.4'
        );

      // Scene 5 (9-10s): Settle with caption
      tl.fromTo(
        '#pv-caption',
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      ).to({}, { duration: 1.0 });

      tlRef.current = tl;
    }, containerRef);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!tlRef.current) return;
        if (entry.isIntersecting && playing) {
          tlRef.current.play();
        } else {
          tlRef.current.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, [playing]);

  function togglePlay() {
    if (!tlRef.current) return;
    if (playing) {
      tlRef.current.pause();
      setPlaying(false);
    } else {
      tlRef.current.play();
      setPlaying(true);
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-6"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
          From request to release
        </span>
        {!reducedMotion && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause animation' : 'Play animation'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--accent)]"
          >
            {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
        )}
      </div>

      <svg
        viewBox="0 0 760 260"
        fill="none"
        aria-hidden="true"
        className={`w-full ${compact ? 'max-h-[210px]' : 'max-h-[280px]'}`}
      >
        {/* Speech bubble */}
        <g id="pv-speech-bubble">
          <rect x="16" y="18" width="168" height="42" rx="10" fill="#0B0B0C" stroke="#1FD18B" strokeWidth="1.5" />
          <text x="100" y="43" textAnchor="middle" fill="#F4F4F2" fontSize="11" fontFamily="monospace">
            &ldquo;Can we just add this?&rdquo;
          </text>
        </g>

        {/* Kanban Columns: Now / Next / Later */}
        <g id="kanban-columns">
          <rect x="16" y="82" width="102" height="150" rx="8" fill="#0B0B0C" stroke="#26262A" />
          <text x="67" y="102" textAnchor="middle" fill="#1FD18B" fontSize="10" fontFamily="monospace">NOW</text>
          <rect id="pv-card-1" className="pv-backlog-card" x="26" y="114" width="82" height="26" rx="5" fill="#141416" stroke="#1FD18B" />
          <rect className="pv-backlog-card" x="26" y="148" width="82" height="26" rx="5" fill="#141416" stroke="#26262A" />

          <rect x="130" y="82" width="102" height="150" rx="8" fill="#0B0B0C" stroke="#26262A" />
          <text x="181" y="102" textAnchor="middle" fill="#9A9AA0" fontSize="10" fontFamily="monospace">NEXT</text>
          <rect className="pv-backlog-card" x="140" y="114" width="82" height="26" rx="5" fill="#141416" stroke="#26262A" />
          <rect className="pv-backlog-card" x="140" y="148" width="82" height="26" rx="5" fill="#141416" stroke="#26262A" />

          <rect x="244" y="82" width="102" height="150" rx="8" fill="#0B0B0C" stroke="#26262A" />
          <text x="295" y="102" textAnchor="middle" fill="#9A9AA0" fontSize="10" fontFamily="monospace">LATER</text>
          <rect className="pv-backlog-card" x="254" y="114" width="82" height="26" rx="5" fill="#141416" stroke="#26262A" />
          <rect className="pv-backlog-card" x="254" y="148" width="82" height="26" rx="5" fill="#141416" stroke="#26262A" />
        </g>

        {/* Roadmap Ribbon */}
        <g id="roadmap-ribbon">
          <path
            id="pv-roadmap-path"
            d="M366 156 C 410 156, 420 96, 470 96 C 520 96, 530 156, 580 156"
            stroke="#1FD18B"
            strokeWidth="3"
            strokeDasharray="420"
            strokeLinecap="round"
          />
          <text x="395" y="180" fill="#9A9AA0" fontSize="10" fontFamily="monospace">Build</text>
          <text x="462" y="80" fill="#9A9AA0" fontSize="10" fontFamily="monospace">Test (UAT)</text>
          <text x="546" y="180" fill="#9A9AA0" fontSize="10" fontFamily="monospace">Release</text>
          <path className="pv-uat-tick" d="M466 108 L472 114 L482 102" stroke="#1FD18B" strokeWidth="2.5" strokeLinecap="round" />
          <path className="pv-uat-tick" d="M554 146 L560 152 L570 140" stroke="#1FD18B" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Rocket + Phone + Charts */}
        <g id="pv-rocket" transform="translate(598, 30)">
          <path d="M22 4C30 12 32 22 30 32H14C12 22 14 12 22 4Z" fill="#0B0B0C" stroke="#1FD18B" strokeWidth="2" />
          <circle cx="22" cy="18" r="3.5" fill="#1FD18B" />
          <path d="M18 34L22 44L26 34H18Z" fill="#1FD18B" />
        </g>

        <g id="pv-phone" transform="translate(604, 102)">
          <rect x="0" y="0" width="54" height="96" rx="10" fill="#0B0B0C" stroke="#1FD18B" strokeWidth="1.5" />
          <rect x="8" y="14" width="38" height="16" rx="4" fill="#1FD18B" fillOpacity="0.2" />
          <rect x="8" y="38" width="38" height="10" rx="3" fill="#26262A" />
          <rect x="8" y="54" width="28" height="10" rx="3" fill="#26262A" />
        </g>

        <g id="pv-charts" transform="translate(676, 118)">
          <rect className="pv-chart-bar" x="0" y="48" width="12" height="32" rx="2" fill="#26262A" />
          <rect className="pv-chart-bar" x="18" y="32" width="12" height="48" rx="2" fill="#1FD18B" fillOpacity="0.65" />
          <rect className="pv-chart-bar" x="36" y="18" width="12" height="62" rx="2" fill="#1FD18B" />
          <rect className="pv-chart-bar" x="54" y="6" width="12" height="74" rx="2" fill="#1FD18B" />
        </g>

        {/* Settled Caption */}
        <g id="pv-caption">
          <text x="560" y="236" textAnchor="middle" fill="#F4F4F2" fontSize="12" fontFamily="monospace">
            From request to release.
          </text>
        </g>
      </svg>

      <p className="sr-only">
        Animated product lifecycle: a customer request enters the backlog, gets prioritised into Now, Next, and Later, moves through Build, UAT, and Release on the roadmap, and launches to users.
      </p>
    </div>
  );
}
