# TODO & Open Placeholders

## Missing assets
- [ ] `public/cv/Rohan-Mishra-Resume.pdf` — Add your resume PDF (keep your phone number in the PDF only, not on the site).
- [ ] `public/images/rohan.jpg` — Add your profile photo.
- [ ] `public/images/og-default.png` — Add a 1200x630 Open Graph social preview image.

## Profile & config to confirm
- [ ] **Building toolkit**: Confirm which tools you actively use (`[ADD: Flutter / Supabase / AI tools]`) in `src/data/profile.ts` and set `siteConfig.showBuildingToolkit = true`.
- [ ] **Site URL**: Update `https://rohanmishra.in` in `src/app/layout.tsx`, `src/app/sitemap.ts`, and `src/app/robots.ts` if deploying to a different domain.

## Humour copy (`src/data/jokes.ts`) `[EDIT]`
- [ ] `[EDIT]` Review and personalise `notFound`, `loadingText`, `footerLine`, `konamiLabel`, `skillTooltips`, `releaseNotes`, and `wontDoThisQuarter` in `src/data/jokes.ts`.

## Case study `[ADD]` and `[CONFIRM]` markers (`content/work/*.mdx`)
- [ ] `[CONFIRM]` **Career Will App** (`career-will.mdx`): Confirm *What I'd do differently* section.
- [ ] `[CONFIRM]` **JobRoute** (`jobroute.mdx`): Confirm live status on Google Play, *Trade-offs and decisions*, and *What I'd do differently*.
- [ ] `[ADD]` **StreamOS, TeachX, Webinar.gg** (`streamos.mdx`, `teachx.mdx`, `webinar-gg.mdx`): Fill in *Trade-offs and decisions* and *What I'd do differently*.
- [ ] `[ADD]` **Artefacts** (`artefactLabel`) across all 10 files in `content/work/`: Replace placeholder descriptions with real redacted artefacts.
