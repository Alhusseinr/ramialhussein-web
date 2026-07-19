# Project Context

Last updated: 2026-07-19

## What this project is

Personal portfolio site for **Rami Alhussein** (Senior Associate Software Engineer, JPMorgan Chase — authentication platforms). Canonical host: **Vercel** at `https://ramialhussein-web.vercel.app` (auto-deploys on merge to master, PR previews).

- **Stack:** Next.js 15 (Pages Router, static export via `output: 'export'`), React 19, TypeScript, Chakra UI v3
- **Pages:** `pages/index.tsx` (Hero → Experience → Projects → Footer), `pages/projects.tsx` (all projects + category filters), `pages/404.tsx` (terminal-style)
- **Content lives in data files:** `src/data/ExperienceData.ts` (roles as `bullets: string[]` + education), `src/data/ProjectsData.ts` (projects with optional `metric` shown as a green stat; `featured: true` = homepage)
- **Design system:** single source of truth in `src/theme/terminal.ts` (palette + `MONO_FONT`). Never hardcode colors in components.
- **SEO:** `src/components/Seo.tsx` — per-page title/description/canonical/OG/Twitter/JSON-LD; share image `public/og.png` (terminal-styled 1200×630); SVG favicon. Every page must render `<Seo />`.
- **Analytics:** mounted in `pages/_app.tsx` — Vercel Analytics + SpeedInsights + Google Analytics (`G-5SPX2SBL5D` via `next/script`). Hotjar intentionally not restored.

## Design: "Refined Terminal" (July 2026 redesign)

Full redesign replacing the old Matrix-rain/teal-blue-purple look. Approved via interactive mockups; contract lives in:

- Spec: `docs/superpowers/specs/2026-07-18-refined-terminal-redesign-design.md`
- Plan: `docs/superpowers/plans/2026-07-18-refined-terminal-redesign.md`

Key rules: GitHub-dark canvas `#0d1117` with faint blueprint grid (CSS in `styles/globals.css`); **one accent only** — terminal green `#3fb950` — for section labels (`## EXPERIENCE` style), metrics, dates, hover borders, resume CTA; mono font for labels/metrics/dates/chips; neutral `#30363d` card borders with a 2px green left edge on project cards; `prefers-reduced-motion` respected.

Hero (`src/components/Header.tsx`): split layout — identity + mono pill links left; terminal window right (traffic lights, live EST clock from `Time.tsx` in the title bar, `$ whoami` lines, blinking cursor). The `whoami` content is intentionally **generic/evergreen** (role · domain · stack), not named projects — user chose this so it doesn't go stale.

Gotchas: `ProjectCard`/`TechChip` are exported from `src/components/Projects.tsx` and shared with `pages/projects.tsx`; the featured badge renders *inside* the card via `showFeaturedBadge` prop — keep it inside or grid rows misalign. `Time.tsx` must stay null-initialized (SSG hydration). Resume links must be absolute (`/files/Resume.pdf`) — relative ones 404 on `/projects/`.

## Change history (July 2026 sessions)

- **PR #1 (merged)** — full Refined Terminal redesign; resume replaced (`public/files/Resume.pdf`) and content synced into Experience/Projects (Apple Card × Chase SMS credential, tap-a-card FIDO, AWS Bedrock intent classification, LLM log tool, etc.); deleted `MatrixBackground`, `About`, `Resume` component, dead CRA `src/app.tsx`/`src/index.tsx`; Next.js 15.5.2 → 15.5.20 (Vercel blocked known CVEs)
- **PR #2 (merged)** — project card row alignment fix (featured badge moved inside card); hero terminal switched to generic `$ whoami` role summary
- **PR #3 (open as of last update)** — SEO/meta/OG/JSON-LD + favicon; analytics restored (all tracking had silently died — gtag/Hotjar were in the unused CRA `public/index.html`); terminal 404; reduced motion; **hosting consolidated on Vercel** (gh-pages script/dep, `basePath` hack, and `homepage` URL removed; `out/` + `.next/` un-tracked and git-ignored); deleted `public/index.html`, `manifest.json`, `Contact.tsx`, `Resume_old.pdf`; `tsconfig.json` now includes `pages/`

## Verification model

No test harness (deliberate — styling-focused static site): `npx tsc --noEmit` (covers `src/` + `pages/`) → `npm run build` → visual check (Playwright screenshots at 1280px and 390px widths).

## Known follow-ups / open items

- **Disable GitHub Pages in repo settings** — old site serves stale content at alhusseinr.github.io/ramialhussein-web until then (canonical tags already point at Vercel)
- 4 moderate npm audit findings remain (breaking upgrades required)
- Consider a custom domain on Vercel; update `SITE_URL` in `src/components/Seo.tsx` if added
