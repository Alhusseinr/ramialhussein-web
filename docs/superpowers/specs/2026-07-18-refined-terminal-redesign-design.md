# Refined Terminal Portfolio Redesign

**Date:** 2026-07-18
**Status:** Approved by user
**Scope:** Visual redesign of ramialhussein-web (Next.js 15 + Chakra UI v3, static export to GitHub Pages)

## Goal

Make the portfolio read senior/staff-level. Remove "junior portfolio" tropes (Matrix-rain background, teal/blue/purple mixed accents, centered "Who am I?" section, long staggered animation cascade) and replace them with a restrained GitHub-dark "refined terminal" aesthetic where the work and metrics lead.

Decisions were made interactively via visual mockups. User selected: Refined Terminal direction → split hero with terminal window → matured card grid (current section order) → terminal green accent.

## Visual Language

| Token | Value | Use |
| --- | --- | --- |
| Canvas | `#0d1117` | Page background |
| Grid line | `#161b22` at low opacity | Faint blueprint grid on canvas (static CSS, replaces Matrix rain) |
| Surface | `#161b22` | Terminal title bar, raised elements |
| Terminal body | `#010409` | Terminal window interior |
| Border | `#30363d` | All card borders |
| Divider | `#21262d` | Section separators |
| Text primary | `#e6edf3` | Headings, body |
| Text secondary | `#8b949e` | Descriptions, meta |
| Text tertiary | `#6e7681` | Metric labels, dates |
| Accent (only one) | `#3fb950` | Section labels, metrics, hover borders, resume CTA, card left edge, prompt text |

- **Typography:** existing sans (system stack) for body and headings; monospace stack (`ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, monospace`) for section labels, dates, metrics, tech badges, and all terminal content.
- **Section headings:** small mono green labels in the form `## SELECTED WORK`, `## EXPERIENCE` — left-aligned, letter-spaced — replacing large centered headings.
- **Animation:** single subtle fade-up per section (CSS, on load; keep it simple — no scroll-triggered library). Remove the 0.2s→4.2s staggered delay cascade. Blinking cursor in the terminal window is the only looping animation.

## Page Structure (index)

Order: **Hero → Experience → Featured Projects → Footer.** The About section is removed; its content is absorbed into the hero title line.

### Hero (rewrite `src/components/Header.tsx`)

Split layout, max-width ~1000px:

- **Left column:** mono green kicker (`jersey city, nj · 6+ yrs`), name in large bold sans, subtitle "Senior Software Engineer — authentication platforms at JPMorgan Chase", then link row as bordered mono pill buttons: `github`, `linkedin`, `email`, and `resume ↓` (green border/text). Links keep current hrefs, including `./files/Resume.pdf`.
- **Right column:** terminal window card — `#010409` body, `#161b22` title bar with red/yellow/green traffic lights and `rami@chase ~` plus the live clock (existing `Time` component moves into the title bar, restyled mono, **clock only** — the rotating "I am probably coding…" personality message is removed). Body shows:
  - `$ whoami --now` (green)
  - `→ Apple Card × Chase SMS credential  250K txn/day`
  - `→ FIDO tap-a-card  3.5M+ customers`
  - `→ AWS Bedrock intent classification`
  - `$ ▊` blinking cursor
  - Content sourced from a small const in the component (or data file) so it's easy to update.
- **Responsive:** columns stack vertically at `base`, side-by-side at `md+`.
- **Content fix:** the header email link currently points to `alhusseinfba98@gmail.com`; change it to `ramialhussein98@gmail.com` to match the footer and the user's actual address.

### Experience (restyle `src/components/Experience.tsx`)

- Keep timeline card structure and `timelineData`/`educationData` from `src/data/ExperienceData.ts`.
- Restyle: new palette, dates in green mono, `## EXPERIENCE` mono section label.
- **Content change:** the `description: string` field is **replaced** by `bullets: string[]` (3–4 tight bullets per role, content drawn from the current resume). `Experience.tsx` renders bullets only; the existing `Array.isArray(item.description)` branch is removed along with the field.
- **Education:** the education block rendered inside `Experience.tsx` follows the same pattern — `## EDUCATION` mono green label, neutral card, dates in green mono. `educationData` keeps `description: string` (it's a one-liner, not bullets).

### Projects (restyle `src/components/Projects.tsx` + `pages/projects.tsx`)

- Keep card layout and `ProjectsData.ts` shape.
- Restyle: `#30363d` border with 2px green left edge, headline metric shown in green mono (add optional `metric?: string` field to `Project`), tech badges as bordered mono chips in neutral gray, remove colored category badges from cards, `## SELECTED WORK` label. "View All Projects" button restyled as bordered mono button.
- **`/projects` page specifics** (`pages/projects.tsx`):
  - Cards get the same treatment as above.
  - The category filter row **stays** (it's functional) but is restyled: neutral bordered mono chips, active state = green border + green text. The `category` field remains in the data; it just isn't shown as a colored badge on cards.
  - The yellow "Featured" badge becomes a small green mono outline chip (`featured`).
  - The `gray.800` page header bar is replaced by the standard canvas: mono green `← back` link and a `## ALL PROJECTS` section label, matching the home page pattern.

### Footer (restyle `src/components/Footer.tsx`)

Match new palette; mono details; keep existing links.

## Removals

- `src/components/MatrixBackground.tsx` — deleted. It is mounted in `pages/_app.tsx`, so `_app.tsx` is edited to unmount it; the `<Theme appearance='dark'>` wrapper and `globals.css` import there stay.
- `src/components/About.tsx` — deleted; removed from `pages/index.tsx`.
- `src/components/Resume.tsx` — deleted (renders null today); removed from `pages/index.tsx` imports.
- Rainbow accents (purple/blue/teal) and radial gradient overlays — removed everywhere.
- `styles/globals.css` — updated: blueprint grid applied to the page background, a `blink` keyframe added for the terminal cursor, one simple fade-up keyframe kept, unused keyframes (`fadeSlideLeft`, `fadeSlideRight`, etc.) removed.

Out of scope (pre-existing dead code, not touched): `src/app.tsx`, `src/index.tsx`, `src/components/Contact.tsx`.

## Non-Goals / Constraints

- No new dependencies; Chakra UI v3 components + style props only.
- Static export (`next build` → `out/`, `gh-pages` deploy) must keep working; no server features.
- Data files keep their existing export names (`timelineData`, `educationData`, `projectsData`, `featuredProjects`, `allProjects`) so imports don't churn beyond what's listed.
- `/projects` route and resume PDF link paths unchanged.

## Testing / Verification

- `npx tsc --noEmit` passes.
- `npm run build` produces a clean static export.
- Manual visual check via `npm run dev` at desktop and mobile widths: hero stacks correctly, terminal window renders, all links work, no leftover purple/teal/Matrix styling.
