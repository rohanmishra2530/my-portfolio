import Link from 'next/link';
import {
  Mail,
  ArrowDown,
  Search,
  ListChecks,
  Rocket,
  Users,
} from 'lucide-react';
import { profile, siteConfig } from '@/data/profile';
import { jokes } from '@/data/jokes';
import { StatStrip } from '@/components/StatStrip';
import { TiltCard } from '@/components/TiltCard';
import { TiltSurface } from '@/components/TiltSurface';
import { FlightTimeline } from '@/components/FlightTimeline';
import { HeroProgrammaticVideo } from '@/components/HeroProgrammaticVideo';

const whatIDo = [
  {
    icon: Search,
    title: 'Product discovery & requirements',
    description:
      'Turn customer asks and Voice of Customer signals into clear, testable requirements.',
  },
  {
    icon: ListChecks,
    title: 'Prioritisation & roadmap',
    description:
      'Rank features and bugs against business impact, ARR, and engineering capacity.',
  },
  {
    icon: Rocket,
    title: 'UAT & release coordination',
    description:
      'Own manual testing, 50+ critical bug sign-offs, and predictable web/Android launches.',
  },
  {
    icon: Users,
    title: 'Customer success & retention',
    description:
      'Manage 150+ B2B SaaS accounts, ₹9 Cr+ ARR, 92%+ CSAT, and 18% YoY retention lift.',
  },
];

const workProcess = [
  { step: '01', title: 'Discover', detail: 'Voice of Customer & market analysis' },
  { step: '02', title: 'Define', detail: 'User stories, POCs & acceptance criteria' },
  { step: '03', title: 'Prioritise', detail: 'Impact vs effort & roadmap alignment' },
  { step: '04', title: 'Build with developers', detail: 'Sprint syncs, UAT & bug sign-off' },
  { step: '05', title: 'Launch & learn', detail: 'Release tracking, CSAT & iteration' },
];

const allTools = [
  'Jira',
  'Trello',
  'Salesforce',
  'Zoho CRM',
  'TeleCRM',
  'ChatGPT',
  'Claude',
  'Claude Cowork',
  'Codex',
  'Antigravity',
];

export default function HomePage() {
  const featuredWork = [
    {
      num: '01',
      slug: 'career-will',
      title: siteConfig.showClientNames ? 'Career Will App' : 'Leading Exam Prep App',
      platform: 'Android',
      scale: '10M+ downloads',
      problem:
        'Millions of govt-exam aspirants study on their phones daily, so the app must feel smooth and trustworthy at very large scale.',
      role: 'Feature prioritisation, UAT, release coordination',
      externalUrl: 'https://play.google.com/store/apps/details?id=com.careerwill.careerwillapp',
    },
    {
      num: '02',
      slug: 'sourav-joshi-vlogs',
      title: siteConfig.showClientNames ? 'Sourav Joshi Vlogs' : 'Leading Creator App',
      platform: 'Android',
      scale: '1M+ downloads',
      problem:
        "A huge vlogging audience needed a reason to return to the creator's own app and use it properly.",
      role: 'Owned requirements, feature rollout, release tracking',
      externalUrl: 'https://play.google.com/store/apps/details?id=com.maztvn.zrrnnx',
    },
    {
      num: '03',
      slug: 'jobroute',
      title: 'JobRoute',
      platform: 'Founder Project',
      scale: 'In development',
      problem:
        'Indian students and freshers lack guidance on careers, resumes and jobs in one place.',
      role: 'Founder & Product Manager',
      externalUrl: 'https://jobroute.co.in',
    },
  ];

  return (
    <div>
      {/* 1. Hero */}
      <section id="hero" className="relative pt-4 pb-10">
        <p
          aria-hidden="true"
          className="pointer-events-none select-none font-display text-6xl uppercase leading-none tracking-tight text-[var(--line)]/60 sm:text-8xl lg:text-[9rem]"
        >
          PRODUCT MANAGER
        </p>

        <div className="-mt-6 grid items-center gap-10 lg:-mt-10 lg:grid-cols-[1.2fr_0.8fr_auto]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span className="font-mono text-xs text-[var(--text)]">
                Available for Product Manager roles
              </span>
            </div>

            <p className="mt-5 font-script text-2xl italic text-[var(--accent)] sm:text-3xl">
              Hello, I&apos;m
            </p>
            <h1 className="mt-1 font-display text-5xl uppercase leading-none tracking-tight text-[var(--text)] sm:text-6xl lg:text-7xl">
              ROHAN MISHRA
            </h1>
            <p className="mt-3 font-mono text-sm font-medium text-[var(--accent)]">
              {profile.headline}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--muted)]">
              {profile.hero.intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/work"
                className="inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                View my work
              </Link>
              <Link
                href={profile.resumePath}
                download
                className="inline-flex items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Download resume
              </Link>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
                <ArrowDown className="h-3.5 w-3.5 text-[var(--accent)]" />
                scroll down
              </span>
            </div>
          </div>

          {/* Empty photo slot for Rohan to add later */}
          <div className="relative mx-auto flex h-64 w-56 items-center justify-center rounded-3xl border border-[var(--line)] bg-[var(--surface)] sm:h-72 sm:w-64">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_center,rgba(31,209,139,0.16),transparent_65%)]"
            />
            <div className="relative text-center">
              <span className="font-script text-5xl italic text-[var(--accent)]">R.</span>
              <p className="mt-2 font-mono text-[11px] text-[var(--muted)]">
                {profile.location}
              </p>
            </div>
          </div>

          {/* Vertical stat column */}
          <div className="flex flex-row justify-between gap-6 border-t border-[var(--line)] pt-6 lg:flex-col lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <div>
              <p className="font-display text-3xl text-[var(--text)]">6+</p>
              <p className="font-mono text-xs text-[var(--muted)]">Years</p>
            </div>
            <div>
              <p className="font-display text-3xl text-[var(--text)]">150+</p>
              <p className="font-mono text-xs text-[var(--muted)]">Accounts</p>
            </div>
            <div>
              <p className="font-display text-3xl text-[var(--accent)]">₹9 Cr+</p>
              <p className="font-mono text-xs text-[var(--muted)]">ARR</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Proof Strip */}
      <StatStrip />

      {/* 3. What I do */}
      <section id="what-i-do" className="mt-24">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
          Capabilities
        </p>
        <h2 className="mt-1 font-display text-3xl uppercase tracking-tight text-[var(--text)] sm:text-4xl">
          What I do
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whatIDo.map((item) => {
            const Icon = item.icon;
            return (
              <TiltSurface
                key={item.title}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6"
              >
                <Icon className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                <h3 className="mt-4 text-base font-semibold text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>
              </TiltSurface>
            );
          })}
        </div>
      </section>

      {/* 4. Selected projects */}
      <section id="work" className="mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              Selected Projects
            </p>
            <h2 className="mt-1 font-display text-3xl uppercase tracking-tight text-[var(--text)] sm:text-4xl">
              See my work
            </h2>
          </div>
          <Link href="/work" className="font-mono text-xs text-[var(--accent)] hover:underline">
            View all projects &rarr;
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featuredWork.map((item) => (
            <div key={item.slug} className="flex flex-col gap-2">
              <span className="font-mono text-xs text-[var(--accent)]">{item.num}</span>
              <TiltCard
                href={`/work/${item.slug}`}
                platform={item.platform}
                scale={item.scale}
                title={item.title}
                problem={item.problem}
                role={item.role}
                externalUrl={item.externalUrl}
              />
            </div>
          ))}
        </div>
      </section>

      {/* 5. Work Process */}
      <section id="process" className="mt-24">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
          HOW I WORK
        </p>
        <h2 className="mt-1 font-display text-3xl uppercase tracking-tight text-[var(--text)] sm:text-4xl">
          From request to release
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          The loop I run every week with clients, Product, Engineering and QA at Creator Economy Tech: a customer request goes in, a shipped, measured feature comes out.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-5">
          {workProcess.map((p) => (
            <div
              key={p.step}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5"
            >
              <span className="font-mono text-xs text-[var(--accent)]">{p.step}</span>
              <h3 className="mt-2 text-base font-semibold text-[var(--text)]">{p.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{p.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <HeroProgrammaticVideo />
        </div>
      </section>

      {/* 6. Skills & Tools */}
      <section id="skills" className="mt-24">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
          Stack &amp; Craft
        </p>
        <h2 className="mt-1 font-display text-3xl uppercase tracking-tight text-[var(--text)] sm:text-4xl">
          Skills &amp; tools
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {profile.toolkit.map((group) => (
            <TiltSurface
              key={group.group}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6"
            >
              <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                {group.group}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    title={jokes.skillTooltips[item] || undefined}
                    className="rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--text)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </TiltSurface>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Tools &amp; AI Workflow
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {allTools.map((tool) => (
              <li
                key={tool}
                title={jokes.skillTooltips[tool] || undefined}
                className="rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-1 font-mono text-xs text-[var(--text)]"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Quote block */}
      <section className="mt-24 rounded-2xl border border-[var(--accent)]/40 bg-[var(--surface)] p-8 text-center">
        <p className="font-script text-2xl italic text-[var(--accent)] sm:text-3xl">
          &ldquo;Customer problems in. Shipped products out.&rdquo;
        </p>
      </section>

      {/* 8. Flight Plan */}
      <section id="flight-plan" className="mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              Career Route
            </p>
            <h2 className="mt-1 font-display text-3xl uppercase tracking-tight text-[var(--text)] sm:text-4xl">
              Flight plan
            </h2>
          </div>
          <Link
            href="/experience"
            className="font-mono text-xs text-[var(--accent)] hover:underline"
          >
            Full release notes &rarr;
          </Link>
        </div>

        <FlightTimeline />

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {profile.flightPlan.map((leg) => (
            <TiltSurface
              key={leg.code}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl text-[var(--accent)]">{leg.code}</span>
                <span className="font-mono text-xs text-[var(--muted)]">{leg.period}</span>
              </div>
              <p className="mt-2 text-base font-semibold text-[var(--text)]">{leg.role}</p>
              <p className="text-sm text-[var(--muted)]">
                {leg.company} · {leg.city}
              </p>
              <p className="mt-3 border-t border-[var(--line)] pt-3 text-sm text-[var(--muted)]">
                {leg.highlight}
              </p>
            </TiltSurface>
          ))}
        </div>
      </section>

      {/* 9. Kind Words */}
      <section id="kind-words" className="mt-24">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
          Social Proof
        </p>
        <h2 className="mt-1 font-display text-3xl uppercase tracking-tight text-[var(--text)] sm:text-4xl">
          Kind words
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {profile.testimonials.map((t, i) => (
            <TiltSurface
              key={i}
              className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6"
            >
              <blockquote>
                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-5 border-t border-[var(--line)] pt-3">
                  <p className="text-sm font-semibold text-[var(--text)]">{t.name}</p>
                  <p className="font-mono text-xs text-[var(--muted)]">{t.title}</p>
                </footer>
              </blockquote>
            </TiltSurface>
          ))}
        </div>
      </section>

      {/* 10. Let's work together */}
      <section id="contact" className="mt-24 rounded-3xl border border-[var(--accent)]/40 bg-[var(--surface)] p-8 text-center sm:p-12">
        <h2 className="font-display text-3xl uppercase text-[var(--text)] sm:text-4xl">
          Let&apos;s work together
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--muted)] sm:text-base">
          {profile.availability} in {profile.location} or remote.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/connect"
            className="rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#0B0B0C] transition-opacity hover:opacity-90"
          >
            Let&apos;s connect
          </Link>
          <Link
            href={profile.resumePath}
            download
            className="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-6 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Download resume
          </Link>
        </div>
      </section>
    </div>
  );
}
