'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FileText, ArrowRight } from 'lucide-react';

type PipelineMode = 'scrum' | 'kanban' | 'client' | 'startup';

const PIPELINES: { id: PipelineMode; label: string; badge: string }[] = [
  { id: 'scrum', label: 'Scrum sprints', badge: 'Sprint planning · Review · Retro' },
  { id: 'kanban', label: 'Kanban flow', badge: 'WIP limits · Continuous board' },
  { id: 'client', label: 'Client-led delivery', badge: 'Requirement sign-off · Milestone UAT' },
  { id: 'startup', label: 'Startup-lean', badge: 'Weekly ship cycles' },
];

const CONSTANT_PRINCIPLES = [
  'Understand the real problem',
  'Decide with evidence',
  'Deliver with clear ownership',
  'Measure and learn',
];

const PHASES = [
  {
    num: '01',
    title: 'Explore',
    whatIDo:
      'Capture a client request, ask "why" until the real problem shows, log it with the account and impact (Voice of Customer across 150+ B2B SaaS accounts).',
    whereHard:
      'Clients ask for solutions, not problems, and similar requests arrive from many accounts at once.',
    howHandle:
      'Root-cause questions, tag and cluster requests into themes, and bring the themes (not single asks) to Product.',
    artefact: 'voc-themes.md',
    nodesByMode: {
      scrum: ['Request', 'Root cause (why?)', 'Backlog themes', 'Impact tag'],
      kanban: ['Incoming ask', 'Root cause (why?)', 'Triage column', 'Impact tag'],
      client: ['Client ask', 'Discovery call', 'Cluster themes', 'Account impact'],
      startup: ['User signal', 'Root cause (why?)', 'Problem note', 'Priority tag'],
    },
  },
  {
    num: '02',
    title: 'Define and decide',
    whatIDo:
      'Write user stories and acceptance criteria, run a POC where needed, rank work by impact vs effort into Now / Next / Later with Product and Engineering.',
    whereHard: 'Urgent asks, custom client requirements, unclear scope.',
    howHandle:
      'Validate cheaply with a POC before building, agree acceptance criteria in writing, keep a visible Now/Next/Later order.',
    artefact: 'acceptance-criteria.md',
    hasDiamond: true,
    nodesByMode: {
      scrum: ['Sprint backlog', 'Does it hold up?', 'POC / Spec', 'Sprint sign-off'],
      kanban: ['Impact vs effort', 'Does it hold up?', 'WIP ready', 'Pull to build'],
      client: ['Custom scope', 'Does it hold up?', 'Client POC', 'Written sign-off'],
      startup: ['MVP cut', 'Does it hold up?', 'Quick POC', 'Ship list'],
    },
  },
  {
    num: '03',
    title: 'Build and verify',
    whatIDo:
      'Sprint syncs with developers, UAT and testing on web and Android, tracking critical bugs (50+) to sign-off, owning escalations (95%+ SLA adherence).',
    whereHard:
      'Late bugs, dependencies between teams, clients and developers expecting different things.',
    howHandle:
      'A shared dependency tracker, a UAT checklist, daily bug triage, one owner per escalation.',
    artefact: 'uat-checklist.md',
    nodesByMode: {
      scrum: ['Sprint build', 'Test (UAT)', 'Bug triage', 'Fix & Sign-off'],
      kanban: ['In progress', 'Test (UAT)', 'Bug triage', 'Done & Sign-off'],
      client: ['Dev build', 'Milestone UAT', 'Bug triage', 'Client sign-off'],
      startup: ['Weekly build', 'Test (UAT)', 'Fix blockers', 'Ship ready'],
    },
  },
  {
    num: '04',
    title: 'Release and learn',
    whatIDo: 'Release comms, onboarding, adoption tracking, CSAT and retention.',
    whereHard: 'Shipped features that nobody uses, feedback scattered across calls.',
    howHandle:
      'Onboarding playbooks and SOPs (30% faster onboarding), a single Voice of Customer log feeding the next cycle, retention plans (18% YoY improvement).',
    artefact: 'release-notes.md',
    hasLoop: true,
    nodesByMode: {
      scrum: ['Sprint review', 'Adoption', 'CSAT / Retro', 'Back to Explore'],
      kanban: ['Release', 'Adoption', 'CSAT / Flow', 'Back to Explore'],
      client: ['Go-live & SOPs', 'Adoption', 'CSAT / Retention', 'Back to Explore'],
      startup: ['Weekly ship', 'Adoption', 'Retention', 'Back to Explore'],
    },
  },
];

const PLAYBOOK_CASES = [
  {
    slug: 'rojgar-with-ankit',
    title: 'Rojgar with Ankit',
    challenge: 'Launch fast in early COVID',
    move: 'Shipped a limited v1, then added test series, e-books, notes',
    result: '10M+ downloads',
  },
  {
    slug: 'bada-business-community',
    title: 'Bada Business Community',
    challenge: 'Owners needed safe employee access',
    move: 'Separate role-based data for owners vs employees',
    result: '5M+ downloads',
  },
  {
    slug: 'vidyagram',
    title: 'Vidyagram',
    challenge: 'Needed differentiation in edtech',
    move: 'Studied existing edtech apps, built the course builder',
    result: '5M+ downloads',
  },
];

export function HowIWorkSection() {
  const [mode, setMode] = useState<PipelineMode>('scrum');
  const activePipeline = PIPELINES.find((p) => p.id === mode)!;

  return (
    <section id="process" className="mt-24">
      <h2 className="font-display text-3xl uppercase tracking-tight text-[var(--text)] sm:text-4xl">
        How I work
      </h2>

      {/* Pipeline Adapter Toggle */}
      <div className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <p className="text-sm font-semibold text-[var(--text)]">
              Your pipeline, my outcomes: I plug into how your team already works and still deliver.
            </p>
            <p className="mt-1 font-mono text-xs text-[var(--muted)]">
              I have shipped inside client-led app projects, in-house SaaS products, and as a solo founder.
            </p>
          </div>

          <div
            role="group"
            aria-label="Select delivery pipeline"
            className="flex flex-wrap gap-2"
          >
            {PIPELINES.map((p) => {
              const selected = p.id === mode;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setMode(p.id)}
                  aria-pressed={selected}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    selected
                      ? 'border-[var(--accent)] bg-[var(--accent)] font-semibold text-[#0B0B0C]'
                      : 'border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:border-[var(--accent)]/60 hover:text-[var(--text)]'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pinned "What stays constant" row */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--line)] pt-4">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            What stays constant:
          </span>
          {CONSTANT_PRINCIPLES.map((c) => (
            <span
              key={c}
              className="rounded-md border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 text-xs text-[var(--text)]"
            >
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* 4 Numbered Phases */}
      <div className="mt-8 space-y-6">
        {PHASES.map((phase, idx) => {
          const nodes = phase.nodesByMode[mode];
          return (
            <div
              key={phase.num}
              className="grid gap-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"
            >
              {/* Left: Node-flow SVG diagram */}
              <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
                <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-[var(--muted)]">
                  <span className="text-[var(--accent)]">
                    Phase {phase.num} · {phase.title}
                  </span>
                  <span>{activePipeline.badge}</span>
                </div>

                <svg
                  viewBox="0 0 520 120"
                  fill="none"
                  aria-hidden="true"
                  className="w-full"
                >
                  {nodes.map((node, nIdx) => {
                    const x = 10 + nIdx * 130;
                    const isDiamond = phase.hasDiamond && nIdx === 1;
                    return (
                      <g key={node}>
                        {isDiamond ? (
                          <polygon
                            points={`${x + 52},14 ${x + 104},50 ${x + 52},86 ${x},50`}
                            fill="#141416"
                            stroke="#1FD18B"
                            strokeWidth="1.5"
                          />
                        ) : (
                          <rect
                            x={x}
                            y="26"
                            width="104"
                            height="48"
                            rx="8"
                            fill="#141416"
                            stroke={nIdx === 0 || nIdx === 3 ? '#1FD18B' : '#26262A'}
                            strokeWidth="1.5"
                          />
                        )}
                        <text
                          x={x + 52}
                          y="54"
                          textAnchor="middle"
                          fill="#F4F4F2"
                          fontSize="11"
                          fontFamily="monospace"
                        >
                          {node}
                        </text>
                        {nIdx < nodes.length - 1 && (
                          <path
                            d={`M${x + 106} 50 H${x + 128}`}
                            stroke="#1FD18B"
                            strokeWidth="1.5"
                            strokeDasharray="3 3"
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* Progress segments */}
                <div className="mt-3 grid grid-cols-4 gap-1.5" aria-hidden="true">
                  {[0, 1, 2, 3].map((seg) => (
                    <div
                      key={seg}
                      className={`h-1 rounded-full ${
                        seg <= idx ? 'bg-[var(--accent)]' : 'bg-[var(--line)]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Right: Structured text */}
              <div className="space-y-3 text-sm">
                <h3 className="font-display text-2xl uppercase text-[var(--text)]">
                  {phase.num}. {phase.title}
                </h3>
                <p className="text-[var(--muted)]">
                  <span className="font-semibold text-[var(--text)]">What I do: </span>
                  {phase.whatIDo}
                </p>
                <p className="text-[var(--muted)]">
                  <span className="font-semibold text-[var(--text)]">Where it gets hard: </span>
                  {phase.whereHard}
                </p>
                <p className="text-[var(--muted)]">
                  <span className="font-semibold text-[var(--text)]">How I handle it: </span>
                  {phase.howHandle}
                </p>
                <div className="pt-1">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/40 bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--accent)]">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{phase.artefact}</span>
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Playbook in action */}
      <div className="mt-10">
        <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
          Playbook in action
        </h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {PLAYBOOK_CASES.map((c) => (
            <Link
              key={c.slug}
              href={`/work/${c.slug}`}
              className="group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[var(--text)] group-hover:text-[var(--accent)]">
                  {c.title}
                </span>
                <ArrowRight className="h-4 w-4 text-[var(--muted)] group-hover:text-[var(--accent)]" />
              </div>
              <p className="mt-2 text-xs text-[var(--muted)]">
                <span className="text-[var(--text)]">Challenge:</span> {c.challenge}
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                <span className="text-[var(--text)]">Move:</span> {c.move}
              </p>
              <p className="mt-2 font-mono text-xs text-[var(--accent)]">{c.result}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
