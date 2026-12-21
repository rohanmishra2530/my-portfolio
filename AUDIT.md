# Portfolio Audit (`feat/gap-fill`)

| Checklist Item | Status | Notes |
|---|---|---|
| **A. Case Studies** | | |
| 10 `/work/<slug>` pages with prev/next nav | Present | All 10 slugs exist with prev/next nav |
| Live product URLs + primary button on detail + secondary icon on cards | Partial | Only `jobroute` has `externalUrl`; `TiltCard` lacks secondary link icon |
| Section order: Problem, Context, Role, What I did, Trade-offs, Outcome, Differently, Artefacts, Tags | Partial | Artefact block is currently placed before Outcome |
| Detailed content for Career Will, Sourav Joshi, India's Got Latent, Rojgar with Ankit, Bada Business, Vidyagram, JobRoute | Partial | Currently uses generic `[ADD]` placeholders for trade-offs, differently, and artefacts |
| Combined case study for StreamOS, TeachX, Webinar.gg with 3 product cards | Missing | Currently 3 separate files without combined company-owned framing |
| **B. Home, Work & Experience** | | |
| Proof strip with count-up stats & `30M+` footnote | Present | Implemented in `StatStrip.tsx` |
| "See my work" 3 interactive cards | Present | Implemented on Home |
| "How I make the call", "The roles I cover", "Flight plan", "Kind words", "Toolkit", Closing CTA | Present | All implemented on Home |
| Work page filter chips & Experience release-notes timeline | Present | Implemented in `WorkGrid.tsx` and `experience/page.tsx` |
| **C. Fun Layer** | | |
| `src/data/jokes.ts` with 404, loading text, release notes, won't do, footer, Konami, tooltips | Partial | `src/app/loading.tsx` is missing to display `jokes.loadingText` |
| **D. 3D & Motion** | | |
| Hero 3D canvas, DPR 1.5, pause off-screen, reduced-motion/WebGL/low-memory fallback | Present | Implemented in `HeroCanvas.tsx` |
| Work cards 3D tilt + spotlight | Present | Implemented in `TiltCard.tsx` |
| **E. Config, SEO & Polish** | | |
| `showClientNames`, Resume PDF link, Connect page, SEO, JSON-LD, sitemap, robots, favicon | Present | All implemented |
