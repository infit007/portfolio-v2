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

**Status: SESSION 9 (MARGBOARD REBRAND + VERIFIED PROJECT LINKS) COMPLETE & VERIFIED.** Rebranded
Project 01 to **MargBoard Display Signage CMS** (`/works/margboard-display-signage-cms`) with verified
GitHub (`github.com/infit007/margboard-digital-signage-cms`), CMS (`margboard-cms.vercel.app/`), and
Display (`margboard-signage.vercel.app/`) links; kept **Military Canteen Slot Booking** Code + Live links
wired and clickable above the stretched card link (`relative z-10` vs `after:z-0`) and prominently
above the fold on `/works/[slug]`; `tsc` / `lint` / `next build` all clean (0 errors/0 warnings).

- Next.js **16.5.1** (App Router, `cacheComponents: true`, `partialPrefetching: true`), React 19.3
- TypeScript 5, ESLint 10 + `eslint-config-next`
- Tailwind CSS **v4** (CSS-first `@theme` config, `@tailwindcss/turbopack`)
- `lenis` ^1.3.30 for inertia smooth scrolling + anchor glides (disabled under reduced motion)
- `motion` ^15 (`motion/react`) for scroll reveals, hero 3D parallax, curtain recede, heading drift, spine draw, and cursor springs; `lucide-react` ^1.89 for icons
  (note: `lucide-react` no longer exports brand icons like `Github` — use `GitPullRequest` etc.)
- Fonts via `next/font/google`: **Inter** (`--font-inter`) + **JetBrains Mono** (`--font-jetbrains`) + **Barlow Condensed 800** (`--font-barlow`, display)
- Deploy target: Vercel (zero-config); `metadataBase` = `https://jayeshsuntha.vercel.app`

## Architecture & File Map

```
AGENTS.md                     # agent rules + mandatory read/update workflow
skills.md                     # design system + reusable patterns (updated Session 8)
context.md                    # this file (project memory)
README.md                     # local run / verify / deploy instructions
data/portfolio.ts             # ← SINGLE SOURCE OF TRUTH for all copy/content (fully factual + 14 PDF URIs)
app/
  layout.tsx                  # 3 fonts, SmoothScroll + CustomCursor chrome, metadataBase jayeshsuntha.vercel.app
  page.tsx                    # HeroCurtain wrapping all below-fold sections
  globals.css                 # Obsidian & Amber @theme tokens + .has-lenis / .has-custom-cursor +
                              # .hero-gradient/.hero-glow/.hero-dots/.label-mono
  not-found.tsx               # branded 404
  works/[slug]/page.tsx       # generateStaticParams + generateMetadata + `await params` + notFound() + project links
components/
  usePrefersReducedMotion.ts  # SSR-safe useSyncExternalStore reduced-motion hook
  SmoothScroll.tsx            # Lenis inertia scroll + 2px top ScrollProgress + xl SectionIndicator pill
  CustomCursor.tsx            # fine-pointer dot/ring + "VIEW ↗"/"PR ↗" pill + nested link ring mode
  HeroCurtain.tsx             # sticky Hero wrapper + cream sheet overlap + desktop recede transforms
  Reveal.tsx                  # motion scroll-reveal — y 32 (or card y 28/scale 0.98), amount 0.12, 0.6s
  SectionHeading.tsx          # mono index + label + title (scroll y 18→-10, static under RM) + right note/action
  TimelineSpine.tsx           # 2px scroll-drawn amber experience track (static under RM)
  Hero.tsx                    # split hero — 3-layer parallax + idle float + curtain recede + 6-card bento
  About.tsx                   # #about 01/09 — bio + quick-facts grid
  SelectedWork.tsx            # #work 02/09 — 2 project cards (data-cursor="VIEW ↗", data-card-link, external links)
  OpenSource.tsx              # #opensource 03/09 — 3 verified PRs (data-cursor="PR ↗", View PR/Issue/Repo + Openlogo Website)
  AiEngineering.tsx           # #ai 04/09 — 3 cards + dark Barlow pull-quote band
  Skills.tsx                  # #skills 05/09 — taxonomy pill groups (no bars, no Redis)
  Experience.tsx              # #experience 06/09 — verified LTM & Slog cards inside TimelineSpine (linked credential PDFs)
  Certifications.tsx          # #certifications 07/09 — Claude cert (Credly verify link) + 12 Google Cloud badges
  Education.tsx               # #education 08/09 — B.Tech GEHU, DPS Ranipur X/XII results
  Community.tsx               # #community 09/09 — NASA Top 11 + 59th reg. training + OSS (3 cards)
  ContactCta.tsx              # obsidian #contact CTA + footer, `standalone` prop for case studies
public/
  hero-portrait.png           # 864×1152 transparent RGBA cutout (~10% transparent top margin,
                              # bottom-flush; hair starts at image-top + 10% of height)
  Jayesh Suntha.pdf           # résumé — wired as profile.resume ("/Jayesh Suntha.pdf")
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
- `.hero-glow`: `radial-gradient(circle, rgba(245,158,11,0.28) 0%, rgba(245,158,11,0.08) 35%, transparent 62%)`
  in a fixed `h-[680px] w-[680px]` box centered at `left-[40%] top-[54%]` (`-translate-x/y-1/2`) — zero
  rectangular edge; `.hero-dots` 24px grid
- Type: Inter + JetBrains Mono + **Barlow Condensed 800** (hero name + dark bands)
- Hero shell: `w-full px-3 py-3 sm:px-4 sm:py-4`, `grid min-h-[calc(100svh-2rem)] gap-3.5`,
  `lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_400px]` — sidebar ≤ 400px;
  hero card `min-h-[560px] sm:min-h-[620px]` (was `78svh`)
- Hero name: `items-start pt-10 sm:pt-7` (mobile `pt-10` drops `JAYESH` behind the upper curls),
  `text-[21vw] lg:text-[14.5vw] xl:text-[13.5vw]`, `tracking-[0.04em]`, `text-bone`
- Portrait: `bottom-[-1rem] sm:bottom-[-1.25rem] h-[76%] sm:h-[77%] lg:h-[80%] scale-[1.04]
  drop-shadow-2xl object-bottom` + nested idle float (y −8, rotate ±0.5°, 5.5s infinite)
- Bottom scrim (z-25): `h-40 from-[#09090B]/95 via-[#09090B]/55 lg:h-32 lg:opacity-75`
- Parallax (spring `stiffness:120 damping:20`): glow ×52/×36 (±26/±18), name ×20/×12 (±10/±6),
  portrait ×48/×24 (±24/±12); gated on `useReducedMotion()` + `matchMedia("(pointer: fine)")` ref
- Hero scroll exit (desktop ≥1024 only, `useSyncExternalStore` gate): `scale [1 → 0.985]`,
  `opacity [1 → 0.92]` over the header's scroll-out; off on mobile and under reduced motion
- `html { scroll-behavior: smooth }` (auto under reduced motion) + `overflow-x: clip` (no h-scroll)
- Below-fold shell: `mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12`
- Section indexes `01 / 09` … `09 / 09` in page order (Contact unnumbered); hero nav is `01 WORK /
  02 OSS / 03 AI / 04 ABOUT` + `V2.0` pill — **one line on 360–430px** (10px/0.06em text,
  `V2.0` hidden below 390px)

## Verified content map (all in `data/portfolio.ts`)

- **Projects (2):** MargBoard Display Signage CMS (React/TypeScript/Node.js/PostgreSQL/Socket.io/Supabase/Mapbox,
  Socket.IO live ad updates + Mapbox/Service Worker offline route caching & auto return-trip flip; `link` =
  `https://github.com/infit007/margboard-digital-signage-cms`, `links`: Code
  `github.com/infit007/margboard-digital-signage-cms`, CMS `margboard-cms.vercel.app/`, Display
  `margboard-signage.vercel.app/`) · Military Canteen Slot Booking
  (React/Node/Express/PostgreSQL/Prisma, QR, RBAC, approval flows; `link` =
  `https://github.com/infit007/slot-booking`, `links`: Code `github.com/infit007/slot-booking`, Live
  `slot-booking-lime.vercel.app/`). Fields: role/scope/focus — **no year, no metric** (removed to prevent
  fabrication).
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
  profile link `https://github.com/infit007`. Hero bento OSS card mirrors
  all 3 items (`PR #75 · Open` + note, `PR #1111 · Open`, `PR #1096 · Merged`).
- **Experience (2, fully verified 2026-12-11 from resume + signed letters):**
  1. **LTM (LTIMindtree)** — `Software Engineer`, Feb 2026 — Nov 2026, Bengaluru. Credential:
     `Certificate of Completion · Orchard – MERN (Shoshin School, FY 2026–27)`. 3 bullets (enterprise
     React/Node/Express/PostgreSQL/REST in Agile Scrum/Jira; REST APIs + SQL optimization + frontend +
     prod debugging; unit tests + Git workflows with senior engineers/QA). Tags: React.js, Node.js,
     Express.js, PostgreSQL, REST APIs, Jira, Git.
  2. **Slog Solutions Pvt. Ltd.** — `Web Developer & Trainer`, Aug 2025 — Feb 2026 (signed Experience
     Cum Relieving Letter: 01 Aug 2025 – 07 Feb 2026), Dehradun. Credentials: `Experience Cum Relieving
     Letter` + `Army Regt. Certificate of Appreciation (Oct 2025)`. 3 bullets (military canteen platform
     w/ QR + RBAC; REST APIs for booking/user/approvals + requirements/testing/deployment; 1-month Web
     Dev & AI course for the 59 Infantry Division Signal Regiment — Certificate of Appreciation, Capt.
     Sandeep Rawat, OC IT, 01 Oct 2025 — plus university workshops). Tags: React.js, Node.js,
     Express.js, PostgreSQL, RBAC, QR Auth, Technical Training.
  Card: date badge + role + org (left) / location + BadgeCheck credential pills (right) / 3 amber `—`
  bullets / tech pills.
- **Education:** B.Tech CS & Engineering, GEHU, 2021 — 2025 · DPS Ranipur Haridwar XII 82.8% · X 91.4%.
- **Certs:** Claude Certified Developer – Foundations (Anthropic) · 12 Google Cloud badges.
- **Community (3):** NASA Space Apps Challenge, Noida 2024 — Top 11 · **Web Development & AI training**
  — 59 Infantry Division Signal Regiment, 2025, Certificate of Appreciation (detail is exactly
  "Conducted a 1-month Web Development & AI course for personnel of the 59 Infantry Division Signal
  Regiment (Oct 2025).") · Open source — **3 PRs raised** (PR #75 open, PR #1111 open, PR #1096 merged).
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
- **2026-12-11 — Session 7 (experience + motion + mobile polish):** (a) `experience[]` rebuilt with the
  owner's verified roles/bullets/credentials (LTM `Software Engineer`, Slog `Web Developer & Trainer`,
  Aug 2025 — Feb 2026 per signed relieving letter) and `Experience.tsx` rebuilt as rich cards (date
  badge + role + org / location + BadgeCheck credential pills (each an `<a href="#certifications">`
  with amber hover, per owner) / 3 amber-marker bullets / tech pills);
  (b) `community[]` gained the 59th-regiment training card with the verified wording (the old "~59
  personnel" phrasing is gone everywhere); (c) Hero: nested idle float on the portrait (y −8,
  rotate ±0.5°, 5.5s, reduced-motion off) + outer `enableParallax` gate, anchor `-bottom-4 sm:-bottom-5`
  + `scale-[1.04]`, scroll-linked hero exit (`scale 1→0.985`, `opacity 1→0.92`, desktop-only via
  `useSyncExternalStore`); (d) `Reveal` upgraded (y 32, `amount: 0.12`, 0.6s); (e) glow → fixed 680×680
  centered at 40%/54% with 3-stop gradient (zero rectangular edge), bottom scrim `z-[25]`, mobile card
  `min-h-[560px] sm:min-h-[620px]`, `JAYESH` dropped to `pt-10` behind the curls, single-line bento nav
  on 360–430px, role line never breaks mid-"AI-NATIVE", `overflow-x: clip` on `html`. Verified:
  `npx tsc --noEmit` ✅ · `npm run lint` ✅ · `npm run build` ✅ (0 errors/warnings); probe (no h-overflow
  360–1920, sidebar 400/380, nav single-line ≤430, float transform changes over time, desktop scroll
  `matrix(0.992…)`/mobile `none`, reduced-motion all `none`); screenshots 1440 + 390 (hero, Experience,
  Community, full page) + case-study smoke check (200, content visible, no h-scroll).
- **2026-12-12 01:55 — Session 8 (interactive polish + 14 PDF links + QA bug fixes):**
  Wired all verified `/URI` links extracted from `public/Jayesh Suntha.pdf` across `data/portfolio.ts`,
  `SelectedWork.tsx`, `OpenSource.tsx` (`openlogo.fyi` Website button), `Experience.tsx` (3 Google Drive
  certificate/letter links), `Certifications.tsx` (Credly verify button), and `app/works/[slug]/page.tsx`.
  Added Session 8 interactive features (`SmoothScroll.tsx`, `HeroCurtain.tsx`, `CustomCursor.tsx`,
  `SectionHeading.tsx` drift, `TimelineSpine.tsx`, `usePrefersReducedMotion.ts`) and fixed all 4 Playwright
  QA bugs: (1) `SmoothScroll` `SectionIndicator` `sheetObserver` changed to `rootMargin: "0px 0px -50% 0px"`
  + `initial={{ opacity: 0, y: 8 }}` + `hidden xl:flex` so the pill hides at `scrollY=0` and when scrolling
  back into Hero, and shows active section below Hero; (2) verified 0px horizontal overflow across 360–1920px
  and hidden floating pill on mobile; (3) added `data-card-link` on `SelectedWork`'s stretched `<Link>` and
  updated `CustomCursor` (`pointermove` + `mousemove`) so `#work` and `#opensource` cards render `"VIEW ↗"`
  and `"PR ↗"` Obsidian pills while nested action links/buttons trigger the 1.5× amber ring; (4) rendered
  static `<h2>`/`<span>` and guarded Hero parallax `style` props under `usePrefersReducedMotion()` so zero
  inline `transform` attributes leak under `prefers-reduced-motion: reduce`. Verified: `npx tsc --noEmit` ✅
  · `npm run lint` ✅ · `npm run build` ✅ (0 errors/warnings); headless Chrome/Playwright verification across
  desktop `1440×900` (sticky curtain, recede, section pill, timeline spine 0→0.97, cursor card/link states,
  0 console errors), mobile `390×844` & `360×800` across `/` + both `/works/*` (0px overflow, no cursor,
  pill hidden), and `reducedMotion: "reduce"` (0 inline `h2` styles/transforms, no Lenis/cursor, static spine).
- **2026-12-23 23:05 — Session 9 (MargBoard rebrand + verified project links):**
  Rebranded Project 01 in `data/portfolio.ts` from FleetSignage to **MargBoard Display Signage CMS**
  (`slug: "margboard-display-signage-cms"`, stack `React / TypeScript / Node.js / PostgreSQL / Socket.io /
  Supabase / Mapbox`, exact verified resume copy, links: `Code` `github.com/infit007/margboard-digital-signage-cms`,
  `CMS` `margboard-cms.vercel.app/`, `Display` `margboard-signage.vercel.app/`). Added bottom GitHub `link`
  to Project 02 (`github.com/infit007/slot-booking`) alongside `Code` + `Live` (`slot-booking-lime.vercel.app/`).
  Added explicit `after:z-0` to `SelectedWork`'s stretched `<Link data-card-link>` and moved
  `group-hover:-translate-y-0.5` onto an inner `<span>` inside `<Link>` (preventing `<h3>` hover
  `transform` from becoming the containing block and collapsing `::after` on hover), styled `project.links`
  (`Code`, `CMS`, `Display`, `Live`) as prominent `rounded-xl` Obsidian/white action buttons in `relative z-10`
  (matching `OpenSource.tsx`) so they stand out cleanly from the tech tags while the rest of the card
  remains clickable, and moved `project.links` above the fold in `app/works/[slug]/page.tsx`.
  Verified: `npx tsc --noEmit` ✅ · `npm run lint` ✅ · `npm run build` ✅ (`/works/margboard-display-signage-cms`
  + `/works/military-canteen-slot-booking` static); Playwright clickability + link verification + desktop/mobile
  screenshots on `#work` and case-study pages ✅; zero stale references in source files.

## Pending Tasks / Next Steps

1. **Case-study hero band** — gradient block with ghost index; drop real screenshots (`public/works/*.png`)
   and swap the `<div>` for `next/image` when available.
2. **Git** — all work from sessions 1–8 is still uncommitted (repo has only the initial README scaffold).
   Commit when the owner asks (include `AGENTS.md`'s generated blocks as-is).
3. Optional polish: hero grid at short viewports — sidebar content is ~951px at 1024×768 and ~910px at
   1440×900, so the hero can exceed 100svh by a few px there. Acceptable (min-h, not h), revisit only if asked.
4. Optional: desktop bento nav puts `V2.0` on a second row (long-standing look, matches Session 6
   screenshots) — unify onto one row only if the owner asks.

## Session Changelog

- **2026-12-11 — Session 1:** Initialized repo, scaffolded Next.js 16 + deps, created the three memory files. Verified `public/hero-portrait.png` is an 864×1152 RGBA transparent cutout.
- **2026-12-11 — Session 2:** Built the complete site — tokens, fonts/metadata, centralized `data/portfolio.ts`, 8 section components, dynamic case-study route, branded 404. All checks clean.
- **2026-12-11 — Session 3:** Visual QA pass and fixes (mobile hero, sidebar spacing, card hairlines, renumbering, About card, ghost number, 404, README). Re-verified clean.
- **2026-12-11 — Session 4 (major restyle + parallax):** Full-width layout, Obsidian & Amber theme, Barlow Condensed 800, 3-layer spring mouse parallax. Verified programmatically (±26/±18, ±10/±6, ±26/±14 px; `transform: none` under reduced motion).
- **2026-12-11 — Session 5 (finalize):** See Completed Milestones entry above. Highlights: (a) `data/portfolio.ts` rewritten with only verified facts for the 11-section structure; (b) hero rebuilt to the exact spec geometry + 6-card bento with hand-drawn amber underline/spark SVGs; (c) 7 new section components, 4 old ones deleted; (d) anti-fabrication sweep (grep for `merged|Redis|jayeshsuntha.dev|old placeholder slugs` returns only the policy comments); (e) owner decisions recorded: experience = employer/dates/city only, Slog detail line included, CV button stays wired to `/resume.pdf`. Verified `tsc` ✅ `lint` ✅ `build` ✅ + geometry/parallax probes + screenshots at 6 viewports, all sections, both case studies and 404.
- **2026-12-11 — Session 6 (open-source verification):** Synced all OSS content to the owner's GitHub screenshots — 3 contributions with exact statuses (`PR #75 Open`, `PR #1111 Open`, `PR #1096 Merged`), verified repo/PR/issue URLs, PR titles + diff/check stats, and per-feature descriptions of what each protects/delivers. Hero bento OSS card now lists all 3 (`PR #75 · Open` with `Magic links, uploads & likes` note, `PR #1111 · Open`, `PR #1096 · Merged`) without widening the 380/400px sidebar. `#opensource` section: responsive 3-card grid, `NEWEST` + exact status chips, **View PR / View Issue / Repository** on every card, primary `github.com/infit007` profile link in the section header (`SectionHeading.action`). Community entry updated to 3 PRs. Verified `npx tsc --noEmit` ✅ · `npm run lint` ✅ · `npm run build` ✅ (0 errors/0 warnings); geometry probe (sidebar 400px @xl, no horizontal overflow 360–1920, hero grid 907px @1440×900 / 1048px @1920×1080); screenshots of hero and `#opensource` at 1440 and 390.
- **2026-12-11 — Session 7 (experience + motion + mobile polish):** See Completed Milestones entry above. Highlights: (a) `#experience` went from "employer/dates/city only" to fully verified rich cards (owner supplied roles, bullets, tags and credential badges from resume + signed letters — superseding the Session 5 no-job-titles decision); (b) `#community` gained the verified 59th-regiment training card and the "~59 personnel" wording was eliminated; (c) motion pass — portrait idle float, desktop-only scroll-linked hero exit (`useSyncExternalStore` desktop gate, respecting the `set-state-in-effect` lint rule), `Reveal` y32/amount 0.12/0.6s; (d) mobile/glow fixes — 680×680 3-stop glow (box artifact gone), bottom scrim, `min-h-[560px] sm:min-h-[620px]`, `pt-10` name placement behind the curls, single-line 360–430px bento nav (V2.0 hidden <390px), one-line role line, `overflow-x: clip`; (e) owner dropped in `public/Jayesh Suntha.pdf` → resume pending task resolved, README/skills references updated; (f) credential pills in `#experience` are now `<a href="#certifications">` links with amber hover (owner choice — in-page target, no external URLs invented). Verified `npx tsc --noEmit` ✅ · `npm run lint` ✅ · `npm run build` ✅ (0 errors/0 warnings); probe7 (geometry, nav rows, float, scroll exit, reduced motion) + screenshots at 1440/390 + case-study smoke test.
- **2026-12-12 — Session 8 (interactive polish + 14 PDF links + QA bug fixes):** Wired all verified `/URI` annotations from `public/Jayesh Suntha.pdf`; added Lenis smooth scroll (`SmoothScroll.tsx`), sticky Hero Curtain (`HeroCurtain.tsx`), context-aware `CustomCursor.tsx`, `SectionHeading.tsx` title drift, `TimelineSpine.tsx`, and `usePrefersReducedMotion.ts`; fixed all 4 Playwright QA issues (`SectionIndicator` `rootMargin: "0px 0px -50% 0px"` + `initial` + `hidden xl:flex`, 0px horizontal overflow 360–1920px, `data-card-link` on `SelectedWork` + `pointermove`/`mousemove` priority in `CustomCursor`, and static DOM / guarded `style` under `prefers-reduced-motion: reduce`). Verified clean with `tsc`, `lint`, `next build`, and full Playwright QA across desktop, mobile (`360`/`390`), and reduced motion with 0 console errors.
- **2026-12-23 — Session 9 (MargBoard rebrand + project links):** Rebranded Project 01 to **MargBoard Display Signage CMS** (`/works/margboard-display-signage-cms`) with exact resume copy, updated TypeScript/React/Node.js/PostgreSQL/Socket.io/Supabase/Mapbox stack, and verified Code/CMS/Display URLs; kept Military Canteen Slot Booking Code/Live links wired (`target="_blank" rel="noreferrer noopener"`) and added GitHub `link`; reinforced `after:z-0` on `SelectedWork`'s stretched link vs `relative z-10` action buttons, moved `group-hover:-translate-y-0.5` inside `<Link>`, styled `project.links` as prominent `rounded-xl` Obsidian/white buttons matching `OpenSource.tsx`, and placed `project.links` prominently above the fold in `app/works/[slug]/page.tsx`. Verified with `tsc`, `lint`, `next build`, grep sweep, and Playwright click/navigation + desktop/mobile screenshot checks.
