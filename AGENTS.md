<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# AGENTS.md — Project rules for this repository

## Mission

Build and maintain **Jayesh Suntha's personal portfolio website** — a high-craft, editorial, magazine-style single page plus dynamic case-study routes. The site must feel designed (not templated), load fast, rank well, and be trivially editable by the owner through one data file.

## Tech stack (fixed)

- **Next.js 16 (App Router)** + TypeScript, `app/` directory, no `src/`
- **Tailwind CSS v4** (CSS-first config in `app/globals.css` with `@theme`)
- **motion** (`motion/react`) for subtle scroll-reveal animation
- **lucide-react** for icons
- **next/font/google**: `Inter` (UI/headings) + `JetBrains Mono` (labels, numbers, tags)
- Deploy target: **Vercel**, zero-config (`npm run build` must always pass)

## Folder conventions

```
app/                  # routes only — keep pages thin, delegate to components/
  layout.tsx          # fonts, metadata, <html>/<body>, global chrome
  page.tsx            # landing page: composes section components in order
  works/[slug]/page.tsx  # dynamic case study, `await params`, generateStaticParams
  globals.css         # Tailwind + design tokens (@theme) + a few component classes
components/           # one component per visual section, named after the section
data/portfolio.ts     # SINGLE SOURCE OF TRUTH for all copy/content
public/               # static assets (hero-portrait.png, resume.pdf)
```

Rules:

1. **All portfolio text lives in `data/portfolio.ts`** — projects, services, FAQs, experience, nav, socials, pitch, tech stack. Never hardcode user-facing copy inside a component. If a component needs new copy, add a typed export to `data/portfolio.ts` first.
2. Components are **presentational + data-driven**. No fetches, no CMS, no localStorage.
3. Shared primitives (e.g. `Reveal`, `SectionHeading`) go in `components/` and are imported by section components.
4. Client components are the exception, not the rule: add `"use client"` only when the component needs state/effects (`motion` reveals, accordion, smooth scroll handlers).

## Quality rules (strict)

- **Zero TypeScript errors** (`npx tsc --noEmit` clean) and **zero ESLint errors/warnings** (`npm run lint` clean).
- **`npm run build` must pass with no errors/warnings before a task is considered done.**
- App Router best practices:
  - Dynamic routes use the `PageProps<'/route'>` helper (globally generated) and **`await params`** — `params` is a Promise.
  - `app/works/[slug]/page.tsx` exports `generateStaticParams()` (required for clean prerendering with `cacheComponents: true`).
  - Use `notFound()` for unknown slugs; export `generateMetadata()` for case studies.
  - Server Components by default; pass serializable props only across the server→client boundary.
- **Responsive, mobile-first**: every section must look intentional at 360px, 768px, 1024px, 1440px. Check `grid` → `stacked` behavior explicitly.
- **Accessible, semantic HTML**: one `<h1>` per page, logical heading order, real `<button>`/`<a>` elements, `alt` text, visible `:focus-visible` rings, `aria-expanded`/`aria-controls` on the FAQ accordion, and all motion gated behind `prefers-reduced-motion`.
- Use `next/image` (never `<img>`) for images; keep `pointer-events-none` on decorative art.
- No `any`, no `@ts-ignore`, no `console.log` left behind, no dead/commented-out code.
- Prefer Tailwind utility classes over new CSS; add CSS only for tokens, gradients, masks, and keyframes.

## MANDATORY WORKFLOW RULE

**At the START of every session or task:**

1. Read `context.md` (current state, file map, known issues, next steps).
2. Read `skills.md` (design tokens and established implementation patterns).

**At the END of every completed feature, fix, or refactor:**

3. Update `context.md` in the same commit/change — refresh `## Current Status`, `## Architecture & File Map`, `## Completed Milestones` (with a timestamp), `## Pending Tasks / Next Steps`, and append an entry to `## Session Changelog` describing what changed and how it was verified.
4. If a new reusable pattern was introduced, add it to `skills.md`.
5. If any copy/content changed, confirm it lives in `data/portfolio.ts`.

Never end a session with `context.md` stale — future sessions depend on it for memory.
