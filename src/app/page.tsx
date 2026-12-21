import Link from 'next/link';
import { profile, siteConfig } from '@/data/profile';
import { jokes } from '@/data/jokes';
import { HeroCanvas } from '@/components/three/HeroCanvas';
import { StatStrip } from '@/components/StatStrip';
import { TiltCard } from '@/components/TiltCard';
import { TiltSurface } from '@/components/TiltSurface';
import { FlightTimeline } from '@/components/FlightTimeline';

export default function HomePage() {
  const featuredWork = [
    {
      slug: 'career-will',
      title: siteConfig.showClientNames ? 'Career Will App' : 'Leading Exam Prep App',
      platform: 'Android',
      scale: '10M+ downloads',
      problem:
        'Balancing high-frequency feature requests with release stability for 10M+ exam-prep learners.',
      role: 'Feature prioritisation, UAT, release coordination',
      externalUrl: 'https://play.google.com/store/apps/details?id=com.careerwill.careerwillapp',
    },
    {
      slug: 'sourav-joshi-vlogs',
      title: siteConfig.showClientNames ? 'Sourav Joshi Vlogs' : 'Leading Creator App',
      platform: 'Android',
      scale: '1M+ downloads',
      problem:
        'Translating creator and audience needs into reliable mobile feature rollouts at 1M+ scale.',
      role: 'Owned requirements, feature rollout, release tracking',
      externalUrl: 'https://play.google.com/store/apps/details?id=com.maztvn.zrrnnx',
    },
    {
      slug: 'indias-got-latent',
      title: siteConfig.showClientNames ? "India's Got Latent" : 'Leading Comedy Show App',
      platform: 'Android',
      scale: '1M+ downloads',
      problem:
        'Scoping and shipping mobile features quickly for a fast-growing comedy show community.',
      role: 'Scoped features, coordinated releases with the dev team',
      externalUrl: 'https://play.google.com/store/apps/details?id=com.umdeos.bdwjdx',
    },
  ];

  return (
    <div>
      {/* 1. 3D Hero */}
      <section className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D8B36A]/30 bg-[var(--bg-surface)] px-3.5 py-1">
            <span className="h-2 w-2 rounded-full bg-[#FF6F5B]" aria-hidden="true" />
            <span className="font-mono text-xs text-[var(--text-primary)]">
              {profile.availability}
            </span>
          </div>

          <p className="mt-5 font-mono text-xs uppercase tracking-widest text-[#D8B36A]">
            {profile.name} · {profile.headline}
          </p>

          <h1 className="mt-3 font-display text-4xl leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            {profile.hero.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {profile.hero.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={profile.resumePath}
              download
              className="inline-flex items-center justify-center rounded-xl bg-[#5B3FD6] px-5 py-3 text-sm font-semibold text-[#F5F0E6] transition-colors hover:bg-[#9B7BFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B36A]"
            >
              Download resume
            </Link>
            <Link
              href="/connect"
              className="inline-flex items-center justify-center rounded-xl border border-[#D8B36A]/40 bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[#D8B36A] hover:text-[#D8B36A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B36A]"
            >
              Let&apos;s connect
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Core tools">
            {profile.hero.toolChips.map((chip) => (
              <li key={chip} className="group relative">
                <span className="inline-block cursor-default rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-[var(--text-muted)] transition-colors group-hover:border-[#D8B36A]/60 group-hover:text-[var(--text-primary)]">
                  {chip}
                </span>
                {jokes.skillTooltips[chip] && (
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden w-48 -translate-x-1/2 rounded-lg border border-[#D8B36A]/40 bg-[#151A3D] px-2.5 py-1.5 text-center font-mono text-[11px] text-[#F5F0E6] shadow-lg group-hover:block"
                  >
                    {jokes.skillTooltips[chip]}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative h-[320px] sm:h-[380px] lg:h-[420px]">
          <HeroCanvas />
        </div>
      </section>

      {/* 2. Proof Strip */}
      <StatStrip />

      {/* 3. See My Work */}
      <section className="mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#D8B36A]">
              Selected Case Studies
            </p>
            <h2 className="mt-1 font-display text-3xl tracking-tight text-[var(--text-primary)] sm:text-4xl">
              See my <span className="italic text-[#D8B36A]">work</span>
            </h2>
          </div>
          <Link
            href="/work"
            className="font-mono text-xs text-[#D8B36A] hover:underline"
          >
            View all 10 projects &rarr;
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featuredWork.map((item) => (
            <TiltCard
              key={item.slug}
              href={`/work/${item.slug}`}
              platform={item.platform}
              scale={item.scale}
              title={item.title}
              problem={item.problem}
              role={item.role}
              externalUrl={item.externalUrl}
            />
          ))}
        </div>
      </section>

      {/* 4. How I Make the Call */}
      <section className="mt-24">
        <p className="font-mono text-xs uppercase tracking-widest text-[#D8B36A]">
          Decision Framework
        </p>
        <h2 className="mt-1 font-display text-3xl tracking-tight text-[var(--text-primary)] sm:text-4xl">
          How I make the <span className="italic text-[#D8B36A]">call</span>
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {profile.principles.map((item, idx) => (
            <TiltSurface
              key={item.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
            >
              <span className="font-mono text-xs text-[#D8B36A]">0{idx + 1}</span>
              <h3 className="mt-2 text-lg font-semibold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {item.description}
              </p>
            </TiltSurface>
          ))}
        </div>
      </section>

      {/* 5. The Roles I Cover */}
      <section className="mt-24">
        <p className="font-mono text-xs uppercase tracking-widest text-[#D8B36A]">
          Capabilities
        </p>
        <h2 className="mt-1 font-display text-3xl tracking-tight text-[var(--text-primary)] sm:text-4xl">
          The roles I <span className="italic text-[#D8B36A]">cover</span>
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.roles.map((role) => (
            <TiltSurface
              key={role.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
            >
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {role.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {role.description}
              </p>
            </TiltSurface>
          ))}
        </div>
      </section>

      {/* 6. Flight Plan */}
      <section className="mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#D8B36A]">
              Career Route
            </p>
            <h2 className="mt-1 font-display text-3xl tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Flight <span className="italic text-[#D8B36A]">plan</span>
            </h2>
          </div>
          <Link
            href="/experience"
            className="font-mono text-xs text-[#D8B36A] hover:underline"
          >
            Full release notes &rarr;
          </Link>
        </div>

        <FlightTimeline />

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {profile.flightPlan.map((leg) => (
            <TiltSurface
              key={leg.code}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl italic text-[#D8B36A]">
                  {leg.code}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {leg.period}
                </span>
              </div>
              <p className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                {leg.role}
              </p>
              <p className="text-sm text-[var(--text-muted)]">
                {leg.company} · {leg.city}
              </p>
              <p className="mt-3 border-t border-[var(--border-subtle)] pt-3 text-sm text-[var(--text-muted)]">
                {leg.highlight}
              </p>
            </TiltSurface>
          ))}
        </div>
      </section>

      {/* 7. Kind Words */}
      <section className="mt-24">
        <p className="font-mono text-xs uppercase tracking-widest text-[#D8B36A]">
          Social Proof
        </p>
        <h2 className="mt-1 font-display text-3xl tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Kind <span className="italic text-[#D8B36A]">words</span>
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {profile.testimonials.map((t, i) => (
            <TiltSurface
              key={i}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
            >
              <blockquote>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-5 border-t border-[var(--border-subtle)] pt-3">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{t.name}</p>
                  <p className="font-mono text-xs text-[var(--text-muted)]">{t.title}</p>
                </footer>
              </blockquote>
            </TiltSurface>
          ))}
        </div>
      </section>

      {/* 8. Toolkit */}
      <section className="mt-24">
        <p className="font-mono text-xs uppercase tracking-widest text-[#D8B36A]">
          Stack &amp; Craft
        </p>
        <h2 className="mt-1 font-display text-3xl tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Toolkit
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {profile.toolkit.map((group) => (
            <TiltSurface
              key={group.group}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
            >
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#D8B36A]">
                {group.group}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </TiltSurface>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mt-24 rounded-3xl border border-[#D8B36A]/30 bg-gradient-to-br from-[#151A3D] to-[#2A1442] p-8 text-center sm:p-12">
        <h2 className="font-display text-3xl text-[#F5F0E6] sm:text-4xl">
          Looking for a PM who owns the problem <span className="italic text-[#D8B36A]">end to end</span>?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#B8B3C7] sm:text-base">
          {profile.availability} in {profile.location} or remote. Let&apos;s talk about your product, roadmap, and customers.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/connect"
            className="rounded-xl bg-[#5B3FD6] px-6 py-3 text-sm font-semibold text-[#F5F0E6] transition-colors hover:bg-[#9B7BFF]"
          >
            Let&apos;s connect
          </Link>
          <Link
            href={profile.resumePath}
            download
            className="rounded-xl border border-[#D8B36A]/50 px-6 py-3 text-sm font-semibold text-[#D8B36A] transition-colors hover:bg-[#D8B36A]/10"
          >
            Download resume
          </Link>
        </div>
      </section>
    </div>
  );
}
