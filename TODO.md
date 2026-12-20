# TODO & Open Placeholders

## Missing assets
- [ ] `public/cv/Rohan-Mishra-Resume.pdf` — Add your resume PDF (keep your phone number in the PDF only, not on the site).
- [ ] `public/images/rohan.jpg` — Add your profile photo (a graceful `"R."` fallback renders until then).
- [ ] `public/images/og-default.png` — Add a 1200x630 Open Graph social preview image.

## Profile & links to confirm
- [ ] **GitHub URL**: Replace `[ADD: GitHub URL]` in `src/data/profile.ts` (`profile.github`).
- [ ] **Building toolkit**: Confirm which tools you actively use (`[ADD: Flutter / Supabase / AI tools]`) in `src/data/profile.ts` and set `siteConfig.showBuildingToolkit = true`.
- [ ] **JobRoute**: Confirm `https://jobroute.co.in` is live and add `[ADD: users/status]` in `src/content/work/jobroute.md`.
- [ ] **Site URL**: Update `site` in `astro.config.mjs` and `public/robots.txt` if deploying to a domain other than `https://rohanmishra.in`.

## Case study placeholders (`src/content/work/*.md`)
Each case study has two `[ADD: ...]` placeholders to fill in with your own specifics:
- [ ] `tradeOffs` ("5. Trade-offs and decisions") across all 10 files in `src/content/work/`.
- [ ] `differently` ("7. What I'd do differently") across all 10 files in `src/content/work/`.
- [ ] `outcome` in `src/content/work/jobroute.md`.
