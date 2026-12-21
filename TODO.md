# TODO & Open Placeholders

## Missing assets
- [ ] `public/cv/Rohan-Mishra-Resume.pdf` — Add your resume PDF (keep your phone number in the PDF only, not on the site).
- [ ] `public/images/rohan.jpg` — Add your profile photo.
- [ ] `public/images/og-default.png` — Add a 1200x630 Open Graph social preview image.

## Profile, testimonials & links to confirm
- [ ] **GitHub URL**: Replace `[ADD: GitHub URL]` in `src/data/profile.ts` (`profile.github`).
- [ ] **Building toolkit**: Confirm which tools you actively use (`[ADD: Flutter / Supabase / AI tools]`) in `src/data/profile.ts` and set `siteConfig.showBuildingToolkit = true`.
- [ ] **Testimonials ("Kind words")**: Replace the 3 `[ADD]` testimonial placeholders in `src/data/profile.ts` (`profile.testimonials`) with real quotes, names, and titles.
- [ ] **JobRoute**: Confirm `https://jobroute.co.in` is live and add `[ADD: users/status]` in `content/work/jobroute.mdx`.
- [ ] **Site URL**: Update `https://rohanmishra.in` in `src/app/layout.tsx`, `src/app/sitemap.ts`, and `src/app/robots.ts` if deploying to a different domain.

## Humour copy (`src/data/jokes.ts`) `[EDIT]`
- [ ] `[EDIT]` Review and personalise `notFound`, `footerLine`, `konamiLabel`, `skillTooltips`, `releaseNotes`, and `wontDoThisQuarter` in `src/data/jokes.ts`.

## Case study placeholders (`content/work/*.mdx`)
Each case study has `[ADD: ...]` placeholders to fill in with your own specifics:
- [ ] `tradeOffs` ("5. Trade-offs and decisions") across all 10 files in `content/work/`.
- [ ] `artefactLabel` ("[ADD: real artefact]") across all 10 files in `content/work/`.
- [ ] `differently` ("7. What I'd do differently") across all 10 files in `content/work/`.
- [ ] `outcome` in `content/work/jobroute.mdx`.
