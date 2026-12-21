# Rohan Mishra — Product Manager Portfolio

Built with Next.js (App Router), TypeScript, Tailwind CSS, React Three Fiber (`three`, `@react-three/fiber`, `@react-three/drei`), Framer Motion, and Lenis.

## Local development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```

## Editing content

- **Profile, stats, roles, principles, flight plan, testimonials, toolkit, experience, and config flags**: Edit `src/data/profile.ts`.
  - `siteConfig.showClientNames`: Set to `false` to replace client/creator names with generic labels.
  - `siteConfig.enableContactForm`: Set to `true` and add `siteConfig.formspreeEndpoint` to enable a contact form on `/connect`.
  - `siteConfig.showBuildingToolkit`: Set to `true` after confirming tools in the "Building" row.
- **Humour & microcopy**: Edit `src/data/jokes.ts`.
- **Case studies**: Add or edit `.mdx` files in `content/work/`.

## Changing the accent colour

Edit the CSS variables (`--violet`, `--orchid`, `--gold`, `--coral`) in `src/app/globals.css`.

## Deploying

Deploys to **Vercel** with zero config (`npm run build`). Update `metadataBase` in `src/app/layout.tsx`, `src/app/sitemap.ts`, and `src/app/robots.ts` if using a custom domain other than `https://rohanmishra.in`.
