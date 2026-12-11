# context.md — Living Project State & Memory

> Read this first (with `skills.md`) at the start of every session. Update it at the end of every task.

## Project Overview

Personal portfolio website for **Jayesh Suntha** — "Full Stack Software Engineer · AI-Native", Bengaluru, India.
Editorial, high-craft split-card layout: a giant layered hero portrait card + a 6-card bento sidebar, then
About → Featured Projects → Open Source → AI Engineering → Technical Skills → Experience → Certifications →
Education → Hackathons & Community → Contact/Footer, plus dynamic case-study pages at `/works/[slug]`.

Owner contact: `wjsuntha@gmail.com` · GitHub `https://github.com/infit007` · LinkedIn
`https://www.linkedin.com/in/jayesh-suntha-827481221/` · X `https://x.com/jayeshn8n`

**Content policy (owner requirement):** 100% factual — zero fabricated stats, client names, testimonials,
dates or URLs; PR statuses must match GitHub exactly (open ≠ merged); no Redis anywhere.

## Current Status & Tech Stack

**Status: SESSION 6 (OPEN SOURCE VERIFICATION) COMPLETE & VERIFIED.** Three OSS contributions with
exact GitHub statuses/links, synced hero card; `tsc` / `lint` / `next build` all clean (0 errors/0 warnings).

- Next.js **16.5.1** (App Router, `cacheComponents: true`, `partialPrefetching: true`), React 19.3
- TypeScript 5, ESLint 10 + `eslint-config-next`
- Tailwind CSS **v4** (CSS-first `@theme` config, `@tailwindcss/turbopack`)
- `motion` ^15 (`motion/react`) for scroll reveals **and the hero 3D parallax**, `lucide-react` ^1.89 for icons
  (note: `lucide-react` no longer exports brand icons like `Github` — use `GitPullRequest` etc.)
- Fonts via `next/font/google`: **Inter** (`--font-inter`) + **JetBrains Mono** (`--font-jetbrains`) + **Barlow Condensed 800** (`--font-barlow`, display)
- Deploy target: Vercel (zero-config); `metadataBase` = `https://jayeshsuntha.vercel.app`

## Architecture & File Map

```
AGENTS.md                     # agent rules + mandatory read/update workflow
skills.md                     # design system + reusable patterns (updated Session 5)
context.md                    # this file (project memory)
README.md                     # local run / verify / deploy instructions
data/portfolio.ts             # ← SINGLE SOURCE OF TRUTH for all copy/content (fully factual)
app/
  layout.tsx                  # 3 fonts, metadataBase https://jayeshsuntha.vercel.app, title
                              # "Jayesh Suntha — Full Stack Software Engineer | AI-Native Developer", OG/Twitter
  page.tsx                    # <main id="top"> composing all 11 sections
  globals.css                 # Obsidian & Amber @theme tokens (+ bento/card-line/accent-text) +
                              # .hero-gradient/.hero-glow/.hero-dots/.label-mono
  not-found.tsx               # branded 404
  works/[slug]/page.tsx       # generateStaticParams + generateMetadata + `await params` + notFound()
components/
  Reveal.tsx                  # motion scroll-reveal (useReducedMotion → static fallback)
  SectionHeading.tsx          # mono index + label + title + right note, hairline top border
  Hero.tsx                    # full-width split hero — obsidian card w/ 3-layer parallax + 6-card bento
  About.tsx                   # #about 01/09 — bio + quick-facts grid
  SelectedWork.tsx            # #work 02/09 — 2 project cards → /works/[slug]
  OpenSource.tsx              # #opensource 03/09 — 3 verified PRs (exact status chips, View PR /
                              # View Issue / Repository buttons, GitHub profile pill in the header)
  AiEngineering.tsx           # #ai 04/09 — 3 cards + dark Barlow pull-quote band
  Skills.tsx                  # #skills 05/09 — taxonomy pill groups (no bars, no Redis)
  Experience.tsx              # #experience 06/09 — LTIMindtree, Slog Solutions
  Certifications.tsx          # #certifications 07/09 — Claude cert + 12 Google Cloud badges
  Education.tsx               # #education 08/09 — B.Tech GEHU, DPS Ranipur X/XII results
  Community.tsx               # #community 09/09 — NASA Space Apps Top 11 + OSS
  ContactCta.tsx              # obsidian #contact CTA + footer, `standalone` prop for case studies
public/
  hero-portrait.png           # 864×1152 transparent RGBA cutout (bottom-flush, no mask needed)
  resume.pdf                  # ⚠️ MISSING — button links to /resume.pdf (owner will drop the file in)
```

Deleted in Session 5: `Positioning.tsx`, `Services.tsx`, `Process.tsx`, `FaqAccordion.tsx` and their
data exports (`positioning`, `services`, `processSteps`, `faqs`, `techStack`, `sidebarStats`,
`microBullets`, `navLinks`, `about.experience/education`). The 4 placeholder projects
(`atlas-ops`, `meridian-commerce`, `pulse-analytics`, `kisaan-assist`) are gone.

## Design Tokens — "Obsidian & Amber" (Session 5 values)

- Page bg `#F4F1EA` · Obsidian `#0C0C0E` · Accent `#D97706` (hover `#B45309`, dark-surface `#F59E0B`,
  light-surface text `#C25E0A`) · Bento bg `#FAF8F4` · White cards `#FFFFFF` + border `#E7E2D8` ·
  Bento/dividers `#E5E0D5` · Soft surface `#EFECE4` · Bone `#F5EFE6` · Muted `#57534E`
- `.hero-gradient`: `linear-gradient(145deg, #09090B 0%, #141418 62%, #241A0F 100%)`
- `.hero-glow`: `radial-gradient(circle, rgba(245,158,11,0.28) 0%, transparent 68%)`; `.hero-dots` 24px grid
- Type: Inter + JetBrains Mono + **Barlow Condensed 800** (hero name + dark bands)
- Hero shell: `w-full px-3 py-3 sm:px-4 sm:py-4`, `grid min-h-[calc(100svh-2rem)] gap-3.5`,
  `lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_400px]` — sidebar ≤ 400px
- Hero name: `items-start pt-5 sm:pt-7`, `text-[21vw] lg:text-[14.5vw] xl:text-[13.5vw]`,
  `tracking-[0.04em]`, `text-bone` — all 6 letters legible above the hair
- Portrait: `bottom-[-0.75rem] h-[72%] sm:h-[77%] lg:h-[80%] scale-[1.03] drop-shadow-2xl object-bottom`
- Parallax (spring `stiffness:120 damping:20`): glow ×52/×36 (±26/±18), name ×20/×12 (±10/±6),
  portrait ×48/×24 (±24/±12); gated on `useReducedMotion()` + `matchMedia("(pointer: fine)")` ref
- Below-fold shell: `mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12`
- Section indexes `01 / 09` … `09 / 09` in page order (Contact unnumbered); hero nav is `01 WORK /
  02 OSS / 03 AI / 04 ABOUT` + `V2.0` pill

## Verified content map (all in `data/portfolio.ts`)

- **Projects (2):** FleetSignage (React.js/Node.js/PostgreSQL/Socket.io/Supabase/Mapbox, REST + Socket.io,
  offline-first PWA, Mapbox GPS; `link` = `https://github.com/infit007`) · Military Canteen Slot Booking
  (React/Node/Express/PostgreSQL/Prisma, QR, RBAC, approval flows). Fields: role/scope/focus — **no
  year, no metric** (removed to prevent fabrication).
- **Open Source (3, all verified 2026-12-11 against the owner's GitHub screenshots):**
  1. **Cricket Monster · Shared Rate Limiter** — `NEWEST`, status **`PR #75 Open`** (never merged).
     PR `https://github.com/TeamShiksha/cricket-monster/pull/75` (`feat(api): add shared fixed-window
     rate limiter`, +269 lines, 5 files, 4/4 checks) · Issue
     `https://github.com/TeamShiksha/cricket-monster/issues/13` · repo
     `https://github.com/TeamShiksha/cricket-monster`. PostgreSQL-backed limiter (`auth_rate_limits`,
     atomic `INSERT … ON CONFLICT (key) DO UPDATE … RETURNING`, no Redis) protecting magic links (#18),
     uploads `uploadsPerHour: 20` (#22) and likes (#40) with `429 RATE_LIMITED` + `Retry-After`;
     `AUTH_RULES` in `@cricket-monster/contracts`; 6 PGlite/Vitest tests; `pnpm lint` 118 files 0 errors,
     `pnpm typecheck` 4 packages, `pnpm test` 26/26.
  2. **Openlogo · Publishable API Keys & Origin Restrictions** — status **`PR #1111 Open`**.
     PR `https://github.com/TeamShiksha/openlogo/pull/1111` (`[Feat] Issue-1107 … Backend`,
     +1,934 −51, 25 files, 3 commits, 7 checks) · Issue `https://github.com/TeamShiksha/openlogo/issues/1107`
     · repo `https://github.com/TeamShiksha/openlogo`. Direct logo retrieval `GET /api/logo/image` with
     publishable keys, origin whitelisting, active-key validation, automated tests.
  3. **Openlogo · Logo File Extension in Search Results** — status **`PR #1096 Merged`** (into `stage`).
     PR `https://github.com/TeamShiksha/openlogo/pull/1096` · Issue `https://github.com/TeamShiksha/openlogo/issues/1095`
     · repo `https://github.com/TeamShiksha/openlogo`. Dynamic `extension` field in the search response,
     PNG/SVG format badges in result cards, tests +59 −12 across 5 files.
  Every card renders **View PR · View Issue · Repository** buttons; the section header carries the primary
  profile link `https://github.com/infit007` (also FleetSignage's `link`). Hero bento OSS card mirrors
  all 3 items (`PR #75 · Open` + note, `PR #1111 · Open`, `PR #1096 · Merged`).
- **Experience:** LTIMindtree Feb 2026 — Nov 2026, Bengaluru · Slog Solutions Jul 2025 — Feb 2026,
  Dehradun, detail: systems for the 59 Infantry Division Signal Regiment, Panagarh (~59 personnel).
  Employer/dates/city only — **no invented job titles** (owner decision 2026-12-11).
- **Education:** B.Tech CS & Engineering, GEHU, 2021 — 2025 · DPS Ranipur Haridwar XII 82.8% · X 91.4%.
- **Certs:** Claude Certified Developer – Foundations (Anthropic) · 12 Google Cloud badges.
- **Community:** NASA Space Apps Challenge, Noida 2024 — Top 11 · Open source — **3 PRs raised**
  (PR #75 open, PR #1111 open, PR #1096 merged).
- **Proof cards (bento):** `B.Tech '25 / CS & Eng.` · `Top 11 / NASA Space` · `12 Badges / Google Cloud`.
- **Skills taxonomy:** Languages / Frontend / Backend / AI / Mapping & realtime / Tooling / Cloud — no
  percentage bars, no Redis.

## Completed Milestones (with timestamps)

- **2026-12-11 11:05** — Next.js 16.5.1 scaffolded into the project root (TS, Tailwind, ESLint, App Router, no `src`, `@/*`); `lucide-react` + `motion` installed.
- **2026-12-11 11:10** — `AGENTS.md`, `skills.md`, `context.md` created (agent memory + workflow).
- **2026-12-11 11:25** — Design tokens, fonts/metadata, `data/portfolio.ts` and all 8 section components + `app/page.tsx`.
- **2026-12-11 11:30** — `/works/[slug]` case-study route (async `params`, `generateStaticParams`, `generateMetadata`, `notFound`).
- **2026-12-11 11:40** — First `npm run build` passed (0 errors, 0 warnings); `tsc --noEmit` and `eslint` clean.
- **2026-12-11 11:55** — Visual QA with headless Chrome + playwright-core: fixed mobile hero, sidebar rhythm, work-card hairline, Devanagari numerals, section renumbering.
- **2026-12-11 12:05** — About "Currently" card, case-study ghost index, branded `app/not-found.tsx`, `README.md`. Re-verified clean.
- **2026-12-11 — Session 4 (Obsidian & Amber upgrade):** Full-width hero bleed, `max-w-[1600px]` shell, Obsidian & Amber tokens, Barlow Condensed 800 giant `JAYESH`, `rounded-xl` buttons, 3-layer spring parallax. Verified `tsc`/`lint`/`build` clean + programmatic parallax checks.
- **2026-12-11 — Session 5 (finalize/redesign):** Full factual rewrite of `data/portfolio.ts` for 11 sections; new hero geometry (`gap-3.5`, xl 400px sidebar, lifted `JAYESH` at `21vw/14.5vw/13.5vw`, portrait `72/77/80%` + `scale-[1.03]`, parallax portrait ±24/±12); 6-card bento sidebar with Open Source card; new sections (OpenSource, AiEngineering, Skills, Experience, Certifications, Education, Community); deleted Positioning/Services/Process/FaqAccordion; metadata `metadataBase` → `jayeshsuntha.vercel.app` + new title/OG; new tokens (`--color-bento`, `--color-card-line`, `--color-accent-text`), gradient end `#241A0F`; case-study meta grid → Role/Scope/Focus/Stack (dropped `year`/`metric` to prevent fabrication); removed unused `.portrait-shadow`. Verified: `npx tsc --noEmit` ✅ · `npm run lint` ✅ · `npm run build` ✅ (0 errors/warnings, `/` + both `/works/*` static); geometry probe (sidebar 400px @xl, no h-overflow 360–1920, hero grid ≤ 100svh at 1440×900 and 1920×1080); parallax probe (glow ±20.8/name ±8/portrait ±19.2 at 0.4 offset = exact multipliers, `transform: none` under reduced motion and on touch); screenshots at 1920/1440/768/390 + all 10 sections + both case studies + 404.
- **2026-12-11 — Session 6 (open-source verification):** `openSource[]` rebuilt with 3 verified contributions and exact GitHub statuses (`PR #75 Open`, `PR #1111 Open`, `PR #1096 Merged`) + full PR/issue/repo URLs, PR titles and stats; `ossCard` (hero) restructured to 3 items with `PR · status` + sub-note; `SectionHeading` gained an `action` prop; `OpenSource.tsx` rebuilt (3-column responsive grid, `NEWEST`/status chips, PR-title stat blocks, **View PR / View Issue / Repository** buttons on every card, `github.com/infit007` profile pill in the section header); Community OSS entry updated to 3 PRs. Verified: `npx tsc --noEmit` ✅ · `npm run lint` ✅ · `npm run build` ✅ (0 errors/warnings); geometry probe (sidebar 400px @xl, no h-overflow 360–1920, hero grid 907px @1440×900 / 1048px @1920×1080); screenshots of hero + `#opensource` at 1440 and 390.

## Pending Tasks / Next Steps

1. ⚠️ **`public/resume.pdf`** — file does not exist; hero "Download CV" links to `/resume.pdf` (owner
   explicitly chose to keep the button wired; it 404s until the file is dropped into `public/`).
2. **Case-study hero band** — gradient block with ghost index; drop real screenshots (`public/works/*.png`)
   and swap the `<div>` for `next/image` when available.
3. **Git** — all work from sessions 1–5 is still uncommitted (repo has only the initial README scaffold).
   Commit when the owner asks (include `AGENTS.md`'s generated blocks as-is).
4. Optional polish: hero grid at short viewports — sidebar content is ~949px at 1024×768 and ~907px at 1440×900 (grew ~40px with the 3-item OSS card), so the hero can exceed 100svh by a few px there. Acceptable (min-h, not h), revisit only if asked.

## Session Changelog

- **2026-12-11 — Session 1:** Initialized repo, scaffolded Next.js 16 + deps, created the three memory files. Verified `public/hero-portrait.png` is an 864×1152 RGBA transparent cutout.
- **2026-12-11 — Session 2:** Built the complete site — tokens, fonts/metadata, centralized `data/portfolio.ts`, 8 section components, dynamic case-study route, branded 404. All checks clean.
- **2026-12-11 — Session 3:** Visual QA pass and fixes (mobile hero, sidebar spacing, card hairlines, renumbering, About card, ghost number, 404, README). Re-verified clean.
- **2026-12-11 — Session 4 (major restyle + parallax):** Full-width layout, Obsidian & Amber theme, Barlow Condensed 800, 3-layer spring mouse parallax. Verified programmatically (±26/±18, ±10/±6, ±26/±14 px; `transform: none` under reduced motion).
- **2026-12-11 — Session 5 (finalize):** See Completed Milestones entry above. Highlights: (a) `data/portfolio.ts` rewritten with only verified facts for the 11-section structure; (b) hero rebuilt to the exact spec geometry + 6-card bento with hand-drawn amber underline/spark SVGs; (c) 7 new section components, 4 old ones deleted; (d) anti-fabrication sweep (grep for `merged|Redis|jayeshsuntha.dev|old placeholder slugs` returns only the policy comments); (e) owner decisions recorded: experience = employer/dates/city only, Slog detail line included, CV button stays wired to `/resume.pdf`. Verified `tsc` ✅ `lint` ✅ `build` ✅ + geometry/parallax probes + screenshots at 6 viewports, all sections, both case studies and 404.
- **2026-12-11 — Session 6 (open-source verification):** Synced all OSS content to the owner's GitHub screenshots — 3 contributions with exact statuses (`PR #75 Open`, `PR #1111 Open`, `PR #1096 Merged`), verified repo/PR/issue URLs, PR titles + diff/check stats, and per-feature descriptions of what each protects/delivers. Hero bento OSS card now lists all 3 (`PR #75 · Open` with `Magic links, uploads & likes` note, `PR #1111 · Open`, `PR #1096 · Merged`) without widening the 380/400px sidebar. `#opensource` section: responsive 3-card grid, `NEWEST` + exact status chips, **View PR / View Issue / Repository** on every card, primary `github.com/infit007` profile link in the section header (`SectionHeading.action`). Community entry updated to 3 PRs. Verified `npx tsc --noEmit` ✅ · `npm run lint` ✅ · `npm run build` ✅ (0 errors/0 warnings); geometry probe (sidebar 400px @xl, no horizontal overflow 360–1920, hero grid 907px @1440×900 / 1048px @1920×1080); screenshots of hero and `#opensource` at 1440 and 390.
