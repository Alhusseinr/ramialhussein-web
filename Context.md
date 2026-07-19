# Project Context

Last updated: 2026-07-18

## What this project is

Personal portfolio site for **Rami Alhussein** (Senior Associate Software Engineer, JPMorgan Chase — authentication platforms). Live at `alhusseinr.github.io/ramialhussein-web` (GitHub Pages) and auto-built by Vercel from GitHub.

- **Stack:** Next.js 15 (Pages Router, static export via `output: 'export'`), React 19, TypeScript, Chakra UI v3
- **Pages:** `pages/index.tsx` (home: Hero → Experience → Projects → Footer), `pages/projects.tsx` (all projects with category filters)
- **Content lives in data files:** `src/data/ExperienceData.ts` (roles as `bullets: string[]` + education), `src/data/ProjectsData.ts` (projects with optional `metric` shown as a green stat on cards; `featured: true` = shown on homepage)
- **Design system:** single source of truth in `src/theme/terminal.ts` (palette + `MONO_FONT`). Do not hardcode colors in components.

## Design: "Refined Terminal" (July 2026 redesign)

Full redesign replacing the old Matrix-rain/teal-blue-purple look. Approved via interactive mockups; contract lives in:

- Spec: `docs/superpowers/specs/2026-07-18-refined-terminal-redesign-design.md`
- Plan: `docs/superpowers/plans/2026-07-18-refined-terminal-redesign.md`

Key rules: GitHub-dark canvas `#0d1117` with faint blueprint grid (CSS in `styles/globals.css`); **one accent only** — terminal green `#3fb950` — for section labels (`## EXPERIENCE` style), metrics, dates, hover borders, resume CTA; mono font for labels/metrics/dates/chips; neutral `#30363d` card borders with a 2px green left edge on project cards.

Hero (`src/components/Header.tsx`): split layout — identity + mono pill links left; terminal window right (traffic lights, live EST clock from `Time.tsx` in the title bar, `$ whoami` role-summary lines, blinking cursor). The `whoami` content is intentionally **generic/evergreen** (role · domain · stack), not named projects — user chose this so it doesn't go stale.

`ProjectCard`/`TechChip` are exported from `src/components/Projects.tsx` and shared with `pages/projects.tsx` (featured badge renders inside the card via `showFeaturedBadge` prop — keep it inside or grid rows misalign).

## What changed in the July 2026 session

1. **Resume replaced** — new PDF at `public/files/Resume.pdf` (Header/Footer link to it); content synced into Experience (added Rapid Filing Services role, bullets from resume) and Projects (Apple Card × Chase SMS credential, tap-a-card FIDO, AWS Bedrock intent classification, LLM log-analysis tool, OTP vendor migration, Kafka migration, call-center API, portfolio)
2. **Full redesign** (PR #1, merged) — everything above; deleted `MatrixBackground.tsx`, `About.tsx`, `Resume.tsx` component, dead CRA-era `src/app.tsx`/`src/index.tsx`
3. **Next.js 15.5.2 → 15.5.20** — Vercel blocked the build on known CVEs; `npm audit fix` also applied (4 moderate findings remain, need breaking upgrades)
4. **Follow-ups** (PR #2) — project card row alignment fix; hero terminal switched to generic `$ whoami` role summary

## Deploy

**Vercel is the canonical host** (decided 2026-07-19): `https://ramialhussein-web.vercel.app`, auto-deploys on merge to master, PR previews, blocks vulnerable Next.js versions. The GitHub Pages path (`gh-pages`, `basePath` hack, tracked `out/`) was removed; `out/` and `.next/` are git-ignored. The old GitHub Pages site may still serve stale content until Pages is disabled in repo settings — canonical meta tags point at Vercel.

## SEO & analytics (added 2026-07-19)

- `src/components/Seo.tsx` — per-page `<Head>`: title, description, canonical, Open Graph/Twitter (share image `public/og.png`, terminal-styled 1200×630), JSON-LD Person schema, SVG favicon. Used by `index`, `projects`, and `404`.
- Analytics mounted in `_app.tsx`: Vercel Analytics + SpeedInsights + Google Analytics (`G-5SPX2SBL5D` via `next/script`). Hotjar was NOT restored (was in the deleted CRA-era `public/index.html`).
- Terminal-style `pages/404.tsx`; `prefers-reduced-motion` respected in `globals.css`.

## Known follow-ups / open items

- Disable GitHub Pages in repo settings (old site will serve stale content until then)
- 4 moderate npm audit findings remain (breaking upgrades required)
- No test harness — verification model is `npx tsc --noEmit` + `npm run build` + visual check (tsconfig now type-checks `pages/` too)
