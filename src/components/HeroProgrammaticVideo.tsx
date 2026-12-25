'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Pause, RotateCcw } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '01',
    title: 'Capture',
    copy: "A client says 'Can we just add this?' I log it, dig into the real problem with them, and tag the account and the impact.",
  },
  {
    num: '02',
    title: 'Prioritise',
    copy: 'I sort requests into Now / Next / Later by impact versus effort and agree the order with Product and Engineering.',
  },
  {
    num: '03',
    title: 'Build and test',
    copy: 'Developers build; I coordinate UAT and testing on web and Android, tracking critical bugs to sign-off.',
  },
  {
    num: '04',
    title: 'Release',
    copy: 'We ship, tell the client, and I watch adoption, CSAT and retention.',
  },
  {
    num: '05',
    title: 'Learn',
    copy: 'Feedback flows back into the next cycle as Voice of Customer.',
  },
];

const PROOF_STATS = [
  { value: '95%+', label: 'SLA adherence on critical escalations' },
  { value: '50+', label: 'Critical bugs tracked to sign-off' },
  { value: '30%', label: 'Faster onboarding' },
  { value: '18%', label: 'YoY retention improvement' },
];

export function HeroProgrammaticVideo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [scrollScrub, setScrollScrub] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(isReduced);
    const isDesktop = window.innerWidth >= 1024;
    setScrollScrub(isDesktop && !isReduced);
  }, []);

  useEffect(() => {
    if (reducedMotion || !stageRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        repeat: scrollScrub ? 0 : -1,
        repeatDelay: scrollScrub ? 0 : 0.8,
        onUpdate: () => {
          const p = tl.progress();
          if (p < 0.2) setActiveStep(0);
          else if (p < 0.45) setActiveStep(1);
          else if (p < 0.7) setActiveStep(2);
          else if (p < 0.9) setActiveStep(3);
          else setActiveStep(4);
        },
        ...(scrollScrub
          ? {
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 14%',
                end: '+=180%',
                scrub: 0.6,
                pin: true,
                anticipatePin: 1,
              },
            }
          : {}),
      });

      // Scene 1: Speech bubble + avatar
      tl.fromTo(
        '#pv-speech-group',
        { scale: 0.7, opacity: 0, transformOrigin: 'left center' },
        { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.6)' }
      );

      // Scene 2: Backlog cards into Now / Next / Later
      tl.fromTo(
        '.pv-card',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power2.out' }
      );

      // Scene 3: Roadmap ribbon draws + UAT ticks
      tl.fromTo(
        '#pv-ribbon',
        { strokeDashoffset: 520 },
        { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' }
      ).fromTo(
        '.pv-tick',
        { scale: 0, opacity: 0, transformOrigin: 'center center' },
        { scale: 1, opacity: 1, duration: 0.35, stagger: 0.15, ease: 'back.out(2)' },
        '-=0.5'
      );

      // Scene 4: Rocket + Phone UI + Bar chart
      tl.fromTo(
        '#pv-rocket-group',
        { y: 20, opacity: 0 },
        { y: -10, opacity: 1, duration: 0.7, ease: 'power2.out' }
      )
        .fromTo(
          '.pv-phone-row',
          { x: -10, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out' },
          '-=0.4'
        )
        .fromTo(
          '.pv-phone-bar',
          { scaleY: 0, transformOrigin: 'bottom center' },
          { scaleY: 1, duration: 0.45, stagger: 0.08, ease: 'power2.out' },
          '-=0.3'
        )
        .fromTo(
          '#pv-new-badge',
          { scale: 0, opacity: 0, transformOrigin: 'center center' },
          { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)' },
          '-=0.2'
        );

      // Scene 5: Settled caption
      tl.fromTo(
        '#pv-settled',
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      );

      tlRef.current = tl;
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, scrollScrub]);

  function togglePlay() {
    if (!tlRef.current || scrollScrub) return;
    if (playing) {
      tlRef.current.pause();
      setPlaying(false);
    } else {
      tlRef.current.play();
      setPlaying(true);
    }
  }

  function handleReplay() {
    if (!tlRef.current) return;
    tlRef.current.restart();
    setPlaying(true);
  }

  return (
    <div ref={sectionRef} className="mt-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.3fr] lg:items-start">
        {/* Left: 5-step vertical stepper */}
        <ol className="space-y-3" aria-label="Product delivery process steps">
          {STEPS.map((s, idx) => {
            const isActive = idx === activeStep;
            return (
              <li
                key={s.num}
                className={`rounded-2xl border p-4 transition-colors ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--surface)]'
                    : 'border-[var(--line)] bg-[var(--bg)]/60'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isActive ? 'text-[var(--accent)]' : 'text-[var(--muted)]'
                    }`}
                  >
                    {s.num}
                  </span>
                  <h3 className="text-sm font-semibold text-[var(--text)]">{s.title}</h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">{s.copy}</p>
              </li>
            );
          })}
        </ol>

        {/* Right: Responsive SVG stage */}
        <div>
          <div
            ref={stageRef}
            className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                Interactive Lifecycle
              </span>
              {!reducedMotion && (
                <div className="flex flex-wrap items-center gap-2">
                  {!scrollScrub && (
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={playing ? 'Pause animation' : 'Play animation'}
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--text)] hover:border-[var(--accent)]"
                    >
                      {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                      <span>{playing ? 'Pause' : 'Play'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleReplay}
                    aria-label="Replay animation"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--text)] hover:border-[var(--accent)]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Replay</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setScrollScrub(!scrollScrub)}
                    aria-pressed={scrollScrub}
                    className={`hidden rounded-lg border px-2.5 py-1 font-mono text-xs lg:inline-flex ${
                      scrollScrub
                        ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]'
                        : 'border-[var(--line)] bg-[var(--bg)] text-[var(--muted)]'
                    }`}
                  >
                    Scroll to scrub
                  </button>
                </div>
              )}
            </div>

            <svg
              viewBox="0 0 820 340"
              fill="none"
              aria-hidden="true"
              className="w-full"
            >
              {/* Speech bubble + avatar */}
              <g id="pv-speech-group">
                <circle cx="34" cy="36" r="16" fill="#0B0B0C" stroke="#1FD18B" strokeWidth="1.5" />
                <circle cx="34" cy="32" r="5" stroke="#1FD18B" strokeWidth="1.5" />
                <path d="M25 46C25 41 29 39 34 39C39 39 43 41 43 46" stroke="#1FD18B" strokeWidth="1.5" strokeLinecap="round" />
                <rect x="60" y="16" width="228" height="40" rx="10" fill="#0B0B0C" stroke="#1FD18B" strokeWidth="1.5" />
                <text x="174" y="41" textAnchor="middle" fill="#F4F4F2" fontSize="14" fontFamily="monospace">
                  &ldquo;Can we just add this?&rdquo;
                </text>
              </g>

              {/* Kanban Columns */}
              <g id="kanban-columns">
                {/* NOW */}
                <rect x="18" y="76" width="136" height="210" rx="10" fill="#0B0B0C" stroke="#26262A" />
                <text x="86" y="98" textAnchor="middle" fill="#1FD18B" fontSize="14" fontFamily="monospace">NOW (2)</text>
                <g className="pv-card">
                  <rect x="28" y="112" width="116" height="36" rx="6" fill="#141416" stroke="#1FD18B" />
                  <text x="86" y="135" textAnchor="middle" fill="#F4F4F2" fontSize="14" fontFamily="sans-serif">Rewards store</text>
                </g>
                <g className="pv-card">
                  <rect x="28" y="158" width="116" height="36" rx="6" fill="#141416" stroke="#1FD18B" />
                  <text x="86" y="181" textAnchor="middle" fill="#F4F4F2" fontSize="14" fontFamily="sans-serif">Test analysis</text>
                </g>

                {/* NEXT */}
                <rect x="164" y="76" width="136" height="210" rx="10" fill="#0B0B0C" stroke="#26262A" />
                <text x="232" y="98" textAnchor="middle" fill="#9A9AA0" fontSize="14" fontFamily="monospace">NEXT (2)</text>
                <g className="pv-card">
                  <rect x="174" y="112" width="116" height="36" rx="6" fill="#141416" stroke="#26262A" />
                  <text x="232" y="135" textAnchor="middle" fill="#F4F4F2" fontSize="14" fontFamily="sans-serif">Course builder</text>
                </g>
                <g className="pv-card">
                  <rect x="174" y="158" width="116" height="36" rx="6" fill="#141416" stroke="#26262A" />
                  <text x="232" y="181" textAnchor="middle" fill="#F4F4F2" fontSize="14" fontFamily="sans-serif">Telegram poll</text>
                </g>

                {/* LATER */}
                <rect x="310" y="76" width="136" height="210" rx="10" fill="#0B0B0C" stroke="#26262A" />
                <text x="378" y="98" textAnchor="middle" fill="#9A9AA0" fontSize="14" fontFamily="monospace">LATER (2)</text>
                <g className="pv-card">
                  <rect x="320" y="112" width="116" height="36" rx="6" fill="#141416" stroke="#26262A" />
                  <text x="378" y="135" textAnchor="middle" fill="#F4F4F2" fontSize="14" fontFamily="sans-serif">Giveaways</text>
                </g>
                <g className="pv-card">
                  <rect x="320" y="158" width="116" height="36" rx="6" fill="#141416" stroke="#26262A" />
                  <text x="378" y="181" textAnchor="middle" fill="#F4F4F2" fontSize="14" fontFamily="sans-serif">Raise hand</text>
                </g>
              </g>

              {/* Dashed Roadmap Ribbon + 3 Stations */}
              <g id="roadmap-ribbon">
                <path
                  id="pv-ribbon"
                  d="M460 190 C 500 190, 505 110, 550 110 C 595 110, 600 190, 645 190"
                  stroke="#1FD18B"
                  strokeWidth="3"
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                />
                {/* Build station */}
                <circle cx="480" cy="190" r="14" fill="#0B0B0C" stroke="#1FD18B" strokeWidth="1.5" />
                <circle cx="480" cy="190" r="5" stroke="#1FD18B" strokeWidth="1.5" />
                <text x="480" y="222" textAnchor="middle" fill="#9A9AA0" fontSize="14" fontFamily="monospace">Build</text>

                {/* Test / UAT station */}
                <circle cx="550" cy="110" r="14" fill="#0B0B0C" stroke="#1FD18B" strokeWidth="1.5" />
                <path className="pv-tick" d="M544 110 L548 114 L556 105" stroke="#1FD18B" strokeWidth="2" strokeLinecap="round" />
                <text x="550" y="84" textAnchor="middle" fill="#9A9AA0" fontSize="14" fontFamily="monospace">Test / UAT</text>

                {/* Release station */}
                <circle cx="628" cy="190" r="14" fill="#0B0B0C" stroke="#1FD18B" strokeWidth="1.5" />
                <path className="pv-tick" d="M622 190 L626 194 L634 185" stroke="#1FD18B" strokeWidth="2" strokeLinecap="round" />
                <text x="628" y="222" textAnchor="middle" fill="#9A9AA0" fontSize="14" fontFamily="monospace">Release</text>
              </g>

              {/* Rocket Launch */}
              <g id="pv-rocket-group" transform="translate(658, 28)">
                <path d="M22 4C30 12 32 22 30 32H14C12 22 14 12 22 4Z" fill="#0B0B0C" stroke="#1FD18B" strokeWidth="2" />
                <circle cx="22" cy="18" r="3.5" fill="#1FD18B" />
                <path d="M18 34L22 48L26 34H18Z" fill="#1FD18B" />
              </g>

              {/* Phone Mockup */}
              <g id="pv-phone" transform="translate(684, 96)">
                <rect x="0" y="0" width="114" height="190" rx="16" fill="#0B0B0C" stroke="#1FD18B" strokeWidth="2" />
                <g id="pv-new-badge">
                  <rect x="64" y="12" width="38" height="18" rx="9" fill="#1FD18B" />
                  <text x="83" y="25" textAnchor="middle" fill="#0B0B0C" fontSize="11" fontWeight="bold" fontFamily="monospace">New</text>
                </g>
                <rect className="pv-phone-row" x="12" y="40" width="90" height="20" rx="5" fill="#141416" stroke="#26262A" />
                <rect className="pv-phone-row" x="12" y="68" width="90" height="20" rx="5" fill="#141416" stroke="#26262A" />
                <rect className="pv-phone-bar" x="16" y="144" width="16" height="30" rx="2" fill="#26262A" />
                <rect className="pv-phone-bar" x="38" y="130" width="16" height="44" rx="2" fill="#1FD18B" fillOpacity="0.65" />
                <rect className="pv-phone-bar" x="60" y="116" width="16" height="58" rx="2" fill="#1FD18B" />
                <rect className="pv-phone-bar" x="82" y="102" width="16" height="72" rx="2" fill="#1FD18B" />
              </g>

              {/* Settled Caption */}
              <g id="pv-settled">
                <text x="410" y="322" textAnchor="middle" fill="#F4F4F2" fontSize="14" fontFamily="monospace">
                  From request to release.
                </text>
              </g>
            </svg>
          </div>

          <p className="mt-2 font-mono text-xs text-[var(--muted)]">
            Sample requests, illustrative
          </p>

          {/* 4-item Proof Strip */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PROOF_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3"
              >
                <p className="font-display text-2xl tabular-nums text-[var(--accent)]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-[var(--muted)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
