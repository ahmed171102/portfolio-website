# Portfolio — Ahmed Adel Goda

Personal portfolio site built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**. Showcases 14 projects plus a featured case study for the graduation project, **Eshara**.

## Stack

- **Next.js** (App Router, React 19)
- **TypeScript**
- **Tailwind CSS v4** (class-based dark mode via `@custom-variant dark`)
- No extra UI/animation libraries — hand-rolled components + inline SVG icons, kept deliberately dependency-light

## Getting started

```bash
npm install
npm run dev
# open http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

## Project structure

```
src/
  app/
    layout.tsx          Root layout, fonts, metadata, theme bootstrap
    page.tsx            Assembles all sections
    globals.css         Theme tokens (light/dark) + Tailwind import
    icon.tsx            Generated favicon
    apple-icon.tsx      Generated Apple touch icon
    opengraph-image.tsx Generated 1200×630 social preview
    manifest.ts         Web app manifest
    robots.ts           robots.txt
    sitemap.ts          sitemap.xml
  components/
    Navbar.tsx           Sticky nav, mobile menu, scrollspy
    Hero.tsx             Intro section
    Eshara.tsx           Featured graduation project case study
    ProjectsSection.tsx  Filterable project grid (client component)
    Skills.tsx           Skills grouped by category
    Contact.tsx          Contact CTA
    Footer.tsx
    ThemeToggle.tsx      Dark mode toggle (localStorage + system preference)
    Reveal.tsx           Scroll-reveal wrapper
    SplitText.tsx        Staggered headline animation
    Spotlight.tsx        Cursor spotlight
    TiltCard.tsx         3D hover tilt
    MagneticButton.tsx   Magnetic CTA hover
    icons.tsx            Hand-written inline SVG icons
  data/
    projects.ts         All project + Eshara content
    site.ts             Site URL, email, GitHub, LinkedIn
  hooks/
    useCountUp.ts       Animated accuracy counters
public/                 Add resume, screenshots, or images here
```

## Editing content

- **`src/data/projects.ts`** — project titles, descriptions, tech tags, GitHub links, and the Eshara case study.
- **`src/data/site.ts`** — canonical URL, email, GitHub, and LinkedIn. Update this first if the domain or social handles change.

## Before publishing changes

1. **Canonical URL** — the site is deployed at `https://ahmed-adel-goda.vercel.app`. If you add a custom domain, update `site.url` in `src/data/site.ts` so metadata, sitemap, and robots stay in sync. The legacy `portfolio-website-nine-omega-28.vercel.app` host still serves the site, so keep the canonical on the clean domain.
2. **Screenshots/demo GIFs** — the site has no project images yet. Add them to `public/` and wire them into `ProjectsSection.tsx`/`Eshara.tsx` with `next/image`; Eshara, CustomsX, and DRMS benefit most.
3. **Eshara demo video** — `demo-final3.mp4` exists in the Eshara repo; consider a trimmed clip or hosted link in the Eshara section.
4. **LinkedIn URL** — `src/data/site.ts` uses `linkedin.com/in/ahmed171102`; verified against the public profile, update it if the handle changes.
5. **Contact form (optional)** — currently a `mailto:` link. A serverless route + Resend/EmailJS, or Formspree, would remove the email-client dependency.
6. **Analytics (optional)** — Vercel Analytics or Plausible if you want visitor stats.

## Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Deployment (Vercel)

Push to `master`, then let the existing Vercel project auto-deploy. Or connect a fresh repo at vercel.com/new.

If a deployment URL asks for a Vercel login, the project has **Deployment Protection** enabled. Disable Vercel Authentication for the production deployment in Vercel → Project → Settings → Deployment Protection, or use the public production alias.
