# Rohan Mishra — Product Manager Portfolio

Static portfolio site built with Astro and Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Editing content

- **Profile, stats, roles, principles, toolkit, experience, and config flags**: Edit `src/data/profile.ts`.
  - `siteConfig.showClientNames`: Set to `false` to replace client/creator names with generic labels.
  - `siteConfig.enableContactForm`: Set to `true` and add `siteConfig.formspreeEndpoint` to enable a contact form on `/connect`.
  - `siteConfig.showBuildingToolkit`: Set to `true` after confirming tools in the "Building" row.
- **Case studies**: Add or edit Markdown files in `src/content/work/`.

## Changing the accent colour

Edit `--color-accent` and `--color-accent-hover` in `src/styles/global.css`.

## Deploying

This is a zero-config static Astro site (`output: 'static'`):
- **Vercel / Netlify**: Connect the repository; build command `npm run build`, output directory `dist`.
- **GitHub Pages**: Update `site` (and `base` if using a subpath) in `astro.config.mjs`, then deploy `dist/` via GitHub Actions.
