# skills.md — Design & Engineering Playbook

Reusable knowledge for this repo. Read together with `context.md` and `AGENTS.md`.

---

## 1. Visual Design System

### Color tokens (Tailwind v4, defined in `app/globals.css` under `@theme`)

Theme: **Obsidian & Amber** — warm editorial stone page, deep obsidian dark surfaces, single amber accent.

| Token | Value | Usage |
| --- | --- | --- |
| `--color-cream` → `bg-cream` | `#F4F1EA` | Page background, warm editorial stone |
| `--color-ink` → `bg-ink / text-ink` | `#0C0C0E` | Obsidian: dark cards, primary buttons, body text |
| `--color-accent` → `text-accent / bg-accent` | `#D97706` | Primary amber: highlights, arrows, dashes, dots |
| `--color-accent-hi` → `bg-accent-hi` | `#F59E0B` | Amber highlight **on dark surfaces** (glow dot, mail icon, hover on ink) |
| `--color-accent-strong` → `hover:bg-accent-strong` | `#B45309` | Amber hover on ink buttons |
| `--color-accent-text` → `text-accent-text` | `#C25E0A` | Amber **text on light surfaces** (links, status chips, pitch highlights) |
| `--color-surface` → `bg-surface` | `#EFECE4` | Soft surface (pills, version chip) |
| `--color-bento` → `bg-bento` | `#FAF8F4` | Hero bento sidebar card background |
| `--color-line` → `border-line` | `#E5E0D5` | Hairline border on the bento card, dividers, pills |
| `--color-card-line` → `border-card-line` | `#E7E2D8` | Hairline border on **white cards** |
| `--color-bone` → `text-bone / bg-bone` | `#F5EFE6` | Warm bone: hero display type + hero button fill |
| `--color-muted` → `text-muted` | `#57534E` | Muted body/label text |
| White | `#FFFFFF` | All content cards |

**Never reintroduce the old warm-brown palette** (`#FAF9F6`, `#1C120B`, `#D97222`, `#F8F3EE`, `#E07A26`, `#F39A38`, `#C45D18`) — it is fully retired.

Hero card (`.hero-gradient`) is a **dark obsidian** gradient falling into warm amber-brown, not an orange wash:

```css
background: linear-gradient(145deg, #09090b 0%, #141418 62%, #241a0f 100%);
```

Two companion classes in `globals.css`, used together on the hero card (and on the case-study / AI pull-quote bands):

```css
/* ambient amber glow behind the LEFT side of the portrait — fixed 680×680 box
   (Hero.tsx) whose gradient reaches 0 alpha at 62% of the radius, so the
   square container edge is never visible (no rectangular artifact). */
.hero-glow { background: radial-gradient(circle,
    rgba(245,158,11,0.28) 0%, rgba(245,158,11,0.08) 35%, transparent 62%); }
/* faint 24px architectural dot grid */
.hero-dots { background-image: radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px);
             background-size: 24px 24px; }
```

Never use a plain `bg-orange-500` here.

### Typography

- **Inter** (`--font-inter`, variable `--font-sans`) — headings + body.
- **JetBrains Mono** (`--font-jetbrains`, variable `--font-mono`) — labels, numbers, code tags, badges.
- **Barlow Condensed 800** (`--font-barlow`, variable `--font-display`, weight fixed to `800` at load) — the giant hero name **and** the dark pull-quote bands. Loaded in `app/layout.tsx` alongside the other two.
- Display hero name: `font-display uppercase text-[21vw] lg:text-[14.5vw] xl:text-[13.5vw] leading-[0.82] tracking-[0.04em] text-bone`, container `items-start justify-center pt-5 sm:pt-7`. All 6 letters of `JAYESH` must stay legible around/above the hair — never let the portrait cover them.
- Section titles: `text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight`.
- Editorial body: `text-base sm:text-lg leading-relaxed text-muted`, max-width `~60ch`.
- Micro-labels: `.label-mono` (mono, `11px`, `tracking-[0.18em]`, uppercase) with `text-ink/45`-ish muted color; on dark use `text-bone/50`–`text-bone/80`.
- Highlight key words in pitch/copy with `text-accent` (never bold + color at the same time). On dark surfaces switch to `text-accent-hi`; amber text on white uses `text-accent-text`.

### Spacing, radius, surfaces

- **Full-width split hero**: `header` uses `w-full px-3 py-3 sm:px-4 sm:py-4` with **no `max-w-*` cap** — it bleeds to the viewport edges. Grid: `grid-cols-1 gap-3.5 min-h-[calc(100svh-2rem)] lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_400px]`. The sidebar is **never wider than 400px**. `minmax(0,1fr)` (not `1fr`) is required so the giant `21vw`/`14.5vw` name can't blow the column out.
- **Below-fold shell**: every section wraps in `mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12` (1600px, not 1440px). `ContactCta` takes a `standalone` prop: `true` renders that shell, `false` (nested inside the padded case-study `main`) renders only `pb-6 pt-8`.
- Section rhythm: `py-16 sm:py-24 lg:py-32`, separated by an editorial divider.
- Radius scale: `rounded-3xl` (major cards), `rounded-2xl` (bento cards / nested boxes), `rounded-full` (pills/avatars), **`rounded-xl`** (buttons, badges, meta chips).
- Cards sit on cream with **no heavy shadow** — use the 1px hairline (`border-card-line` on white cards, `border-line` on the bento) or pure color contrast. The portrait uses Tailwind `drop-shadow-2xl`.
- Grid gap: `gap-3.5` for the hero grid, `gap-2.5` between bento cards, `gap-4` for card grids, `gap-6`/`gap-8` elsewhere.

### Motion guidelines (subtle, editorial)

- One primitive: `components/Reveal.tsx` (`motion.div`, `whileInView`, `viewport={{ once: true, amount: 0.12 }}`).
- Default: `opacity 0 → 1`, `y 32px → 0`, `duration 0.6s`, `ease [0.22, 1, 0.36, 1]`, `delay = index * 0.06`.
- Two looping exceptions, both decorative and `aria-hidden`: the `animate-ping` availability dot, and the hero portrait's **idle float** (5.5s `y: [0,-8,0]` + `rotate: ±0.5°` — see pattern C). Plus subtle scroll-linked editorial polish: `HeroCurtain` desktop sticky overlap (`scale 1→0.96`, `opacity 1→0.85`, `y 0→36`), `SectionHeading` title scroll drift (`y 18→-10`), `TimelineSpine` scroll-drawn amber track (`scaleY` via `useSpring`), and `SmoothScroll` (Lenis + 2px top progress bar + `xl` floating section indicator).
- Everything must respect reduced motion: use `usePrefersReducedMotion()` (`useSyncExternalStore` over `matchMedia("(prefers-reduced-motion: reduce)")`, SSR fallback `false`) so `Reveal`, `SectionHeading`, `TimelineSpine`, and `Hero` render static elements with zero inline transforms (`transform: none`), while `SmoothScroll` skips Lenis and `CustomCursor` stays unmounted.
- Hover states are CSS-driven (`transition`, `duration-200`), not motion-driven.
- `html { scroll-behavior: smooth }` lives in `globals.css` guarded by `@media (prefers-reduced-motion: reduce)` (falls back to `auto`); `html` also sets `overflow-x: clip` so nothing can scroll the page sideways.

---

## 2. Reusable implementation patterns

### A. Layered obsidian hero card (3 parallax layers + idle float + static chrome)

The left card is a flex column (`hero-gradient relative flex min-h-[560px] sm:min-h-[620px] flex-col overflow-hidden rounded-3xl`) with this stack:

1. **`z-0`** — ambient glow wrapper: `motion.div absolute inset-0` wrapping `.hero-glow absolute left-[40%] top-[54%] h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2`. The **center** therefore sits at 40% width / 54% height of the card at every breakpoint (same composition as the old %-sized box), while the fixed square + early-fading gradient (see §1) guarantees no visible container edge. Moves with parallax layer 0.
2. **`z-[5]`** — `.hero-dots pointer-events-none absolute inset-0` (static, no parallax — it must not slide or the grid seams show).
3. **`z-30`** — top identity row (avatar + `Jayesh Suntha`, `BENGALURU, INDIA` right, visible at every breakpoint) and bottom action row (`FULL STACK SOFTWARE ENGINEER · AI-NATIVE` at `text-[10px] tracking-[0.14em] sm:text-xs sm:tracking-[0.18em]` so it never breaks mid-"AI-NATIVE" on phones + bone `rounded-xl` "View my work" with `#D97706` arrow + "Get in touch"). Real interactive elements, always above the art.
4. **`z-10`** — the giant `<h1>` (`JAYESH`) inside `motion.div.relative.z-10.w-full`, inside `div.relative.flex.flex-1.items-start.justify-center.px-4.pt-10.sm:pt-7`. `items-start` (not `items-center`) pins the name near the top; the mobile `pt-10` drops it so the curls overlap the letters (the PNG has a ~10% transparent top margin — hair starts at image-top + 10% of its height). Parallax layer 1.
5. **`z-20`** — the cutout, wrapped in `motion.div.pointer-events-none.absolute.inset-0.z-20` (outer: mouse-parallax `x`/`y`), containing an **inner `motion.div.absolute.inset-0` that idle-floats** (`animate={{ y: [0,-8,0], rotate: [0,0.5,0,-0.5,0] }}`, `duration 5.5, repeat Infinity, easeInOut`, undefined under reduced motion). Image: `absolute -bottom-4 left-1/2 h-[76%] w-auto max-w-[92%] -translate-x-1/2 scale-[1.04] object-contain object-bottom drop-shadow-2xl sm:-bottom-5 sm:h-[77%] lg:h-[80%]`. The deep `-bottom-4/-bottom-5` anchor + `scale-[1.04]` ensure the 8px float never reveals a gap under the jacket. Shoulders bleed past the card edge and get clipped by `overflow-hidden` — intentional.
6. **`z-[25]`** — bottom scrim `pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/55 to-transparent lg:h-32 lg:opacity-75`, above the portrait but below the `z-30` action row, so the role line and buttons stay crisp over the jacket on mobile.
7. The card is a flex column so top row, `flex-1` name area, and `mt-auto` bottom row distribute naturally; the portrait is `pointer-events-none`, so it never blocks clicks.

Mini avatar: circular, face-cropped from the same PNG — `overflow-hidden rounded-full` wrapper + `<img className="absolute left-1/2 top-[-24%] h-[240%] w-auto max-w-none -translate-x-1/2" />`.

Buttons inside the hero (and everywhere dark): **`rounded-xl`**, not `rounded-full`. Hero primary = `bg-bone text-ink` with a `bg-accent text-ink` circular arrow; CV/CTA primary = `bg-ink` with `hover:bg-accent-strong` and a `bg-accent` icon circle. Availability dots use `bg-accent-hi`.

### B. Editorial dividers, numbering, card hovers

- Divider: `<div className="h-px w-full bg-line" />` or a section header row with a hairline `border-t border-line pt-6`.
- Section header pattern: mono index (`01 / 09`) on the left, title, optional right-aligned mono note (`SectionHeading.tsx`).
- Selected-work card: `group` wrapper, title translates `-translate-y-0.5` on an inner `<span>` inside `<Link data-card-link>` (never put `transform` on `<h3>`, or `transform` creates a containing block on hover that collapses `Link::after` away from the card), arrow badge rotates `group-hover:rotate-45`, hairline border darkens to `hover:border-ink/25`. External action links (`Code`, `CMS`, `Display`, `Live`) sit in a `relative z-10` row above `after:z-0` styled as `rounded-xl` buttons matching `OpenSource.tsx` (first button `bg-ink text-white` with amber `ArrowUpRight` circle; secondary buttons `border border-line bg-white text-ink hover:border-[#D97706] hover:bg-cream`).
- Arrow badges: circle `bg-ink text-white`, on hover `group-hover:bg-accent group-hover:text-ink` (keep the icon ink-colored so it stays legible on amber).
- **Equal-height grids**: when a card uses `h-full`, the `Reveal` wrapper between the `<li>` and the card must also get `className="h-full"` — otherwise `h-full` resolves against an auto-height wrapper and siblings render at content height.
- Status chips (open PR): `label-mono rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-accent-text`. Merged PR: same shape with `border-ink/20 bg-ink text-bone`. Newest badge: `label-mono rounded-full bg-ink px-2.5 py-1 text-bone`.
- `SectionHeading` takes an optional `action` node rendered right of the `<h2>` (used for the GitHub profile pill in `#opensource`).

### C. Multi-layer 3D mouse parallax (`components/Hero.tsx`, client component)

Three layers slide at different rates so the hero reads as a shallow 3D box. All three derive from **one** normalized pointer value.

```tsx
const SPRING = { stiffness: 120, damping: 20 } as const;

const reduceMotion = useReducedMotion();
const finePointer = useRef(false);
useEffect(() => { finePointer.current = window.matchMedia("(pointer: fine)").matches; }, []);

const pointerX = useMotionValue(0);          // raw, -0.5 … 0.5
const smoothX  = useSpring(pointerX, SPRING);
const glowX    = useTransform(smoothX, (v) => v * 52);   // ±26px
const nameX    = useTransform(smoothX, (v) => v * 20);   // ±10px
const portraitX= useTransform(smoothX, (v) => v * 48);   // ±24px
```

Rules that matter:

- **Normalize first, multiply later.** `(clientX - rect.left) / rect.width - 0.5` gives `-0.5 … 0.5`, so a layer's multiplier is exactly `2 × maxOffset` (glow ±26px/±18px → ×52/×36; name ±10px/±6px → ×20/×12; portrait ±24px/±12px → ×48/×24).
- **One spring for all layers** (`stiffness: 120, damping: 20`) — separate springs per layer make the stack drift apart and break the illusion.
- **Both axes, `onMouseLeave` resets to `0`** so the scene settles back to its rest state instead of freezing wherever the cursor stopped.
- **Two gates, both required:** `useReducedMotion()` AND `window.matchMedia("(pointer: fine)")`. Read the media query in an effect into a **ref**, not `useState` — `react-hooks/set-state-in-effect` rejects synchronous `setState` in an effect, and a ref read at event time is enough because `handleMouseMove` never runs before the effect.
- The portrait layer needs `scale-[1.04]` baked into the image class *plus* the motion `x`/`y` on its wrapper — putting `scale` on the same element as `style={{ x }}` gets overwritten by the motion transform.
- Reduced-motion verification: with `reducedMotion: "reduce"` (and on touch contexts, where `pointer: fine` is false), every layer's computed `transform` must be `"none"` (Playwright `getComputedStyle` check).

Two companion motions in the same component:

- **Idle float (portrait, any input device):** a *nested* inner `motion.div` around the image runs `animate={{ y: [0, -8, 0], rotate: [0, 0.5, 0, -0.5, 0] }}` with `transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}`, `undefined` when `reduceMotion`. Nesting matters: the outer div keeps `style={enableParallax ? { x: portraitX, y: portraitY } : undefined}` (where `enableParallax = !reduceMotion`), so mouse parallax and the ambient loop compose instead of fighting over one transform. The portrait is anchored `-bottom-4 sm:-bottom-5` with `scale-[1.04]` so the −8px rise never shows a gap.
- **Scroll-linked hero exit (desktop only):** `<motion.header ref={headerRef}>` + `useScroll({ target: headerRef, offset: ["start start", "end start"] })` → `useTransform(progress, [0,1], [1, 0.985])` for `scale` and `[1, 0.92]` for `opacity`. Style is applied only when `isDesktop && enableParallax`; `isDesktop` comes from `useSyncExternalStore` over `matchMedia("(min-width: 1024px)")` with `() => false` as the server snapshot (the `react-hooks/set-state-in-effect` rule bans `setState` in effects, and a ref read during render never triggers a re-render). Verified: `transform: none` on mobile, `matrix(0.992…)` after scrolling 500px on desktop.

### D. Full-width bento split → padded editorial flow

The page is deliberately two different widths:

```
header (hero)   w-full px-3 py-3 sm:px-4 sm:py-4            ← bleeds edge to edge
  grid min-h-[calc(100svh-2rem)] gap-3.5
    lg:grid-cols-[minmax(0,1fr)_380px]
    xl:grid-cols-[minmax(0,1fr)_400px]
<main id="top">  mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12   ← below-fold sections
```

- `minmax(0,1fr)` is non-negotiable: a plain `1fr` has `min-width: auto`, and the `21vw`/`14.5vw` display name would force the grid column wider than the viewport.
- The hero grid uses `svh` not `vh` so mobile browser chrome doesn't push the fold.
- Every below-fold section repeats the same `mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12` shell — grep for `max-w-[1440px]` should return nothing.

### B2. Hero bento sidebar (6 cards, `bg-bento p-4 gap-2.5`)

The right column is `aside.flex.flex-col.gap-2.5.rounded-3xl.border.border-line.bg-bento.p-4` containing exactly six white cards (`rounded-2xl border border-card-line bg-white`):

1. **Numbered nav** — `01 / WORK · 02 / OSS · 03 / AI · 04 / ABOUT` (from `heroNav`) + a `V2.0` pill (`heroVersion`) pushed right with `ml-auto`. **Single line on 360–430px phones**: card `px-3 sm:px-4`, `ul flex flex-wrap items-center gap-x-2.5 sm:gap-x-4`, anchors `label-mono whitespace-nowrap py-1 text-[10px] tracking-[0.06em] sm:text-[11px] sm:tracking-[0.18em]` (utilities override `label-mono`'s size/tracking), and the V2.0 `<li>` is `hidden min-[390px]:block` — so ≤389px drops the pill, ≥390px keeps everything on one row. (At ≥1024 the pill may sit on a second row — long-standing desktop look, unchanged.)
2. **Pitch card** — `pitch` copy with a **hand-drawn amber SVG underline** (`viewBox="0 0 120 8"`, squiggly path, `preserveAspectRatio="none"`) under the first highlight, plus a **3-stroke spark** SVG top-right (`path` ×3, `stroke="#D97706"`). Both `aria-hidden`.
3. **Two pillar cards** in `grid-cols-2 gap-2.5` — `01 / Full-Stack`, `02 / AI-Native`.
4. **Open Source card** — an `<a href="#opensource">` listing all 3 verified contributions: name (left) + `PR #75 · Open` status (right, amber = open, muted ink = Merged) with an optional sub-note line (`Magic links, uploads & likes`), plus a rotating arrow. Never expands the sidebar horizontally.
5. **Three proof cards** in `grid-cols-3 gap-2.5` — `B.Tech '25 / CS & Eng.`, `Top 11 / NASA Space`, `12 Badges / Google Cloud`. Values are `font-mono text-xs sm:text-sm` so they stay on one line in the narrow columns.
6. **Compact résumé card** — `mt-auto` (pinned to the bottom), avatar + `Jayesh Suntha — Full Stack AI Engineer`, dark `Download CV` button → `/Jayesh Suntha.pdf`, then a footer row with the pulsing `● OPEN TO WORK` dot and `UTC+5:30 · IN`.

Never re-add deleted stat cards (`5+ Yrs`, `20+ Shipped`, `100% Remote`).

### B3. Verified experience card (`components/Experience.tsx`)

`experience[]` entries carry `period / role / org / location / credentials[] / highlights[] / tags[]` — every field verified against the owner's resume and signed letters. Card anatomy (`rounded-3xl border border-card-line bg-white p-5 sm:p-7`) sits inside `<TimelineSpine className="relative mt-12 sm:mt-14">`, which draws a 2px vertical amber track (`useScroll` + `useSpring` `scaleY`, static `<span>` under reduced motion) in the left gutter:

- **Header row** (`flex flex-wrap items-start justify-between gap-x-6 gap-y-4`): left = amber date badge (`label-mono rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-accent-text`) → bold `role` (`text-2xl sm:text-3xl`) → `org` subtitle (`text-base font-medium text-muted`); right (`flex-col items-start sm:items-end`) = `MapPin` location label + credential pills.
- **Credential pill**: rendered as `<a href={credential.href} target="_blank" rel="noreferrer noopener">` — `inline-flex max-w-full items-start gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[11px] text-ink/60 transition hover:border-[#D97706] hover:text-ink` with a `BadgeCheck` amber icon and `ArrowUpRight` icon linking to the verified Google Drive certificate/letter PDFs from `public/Jayesh Suntha.pdf`. Wraps instead of overflowing on narrow cards. Never uppercase long certificate names (no `label-mono` here).
- **Highlights**: `mt-6 space-y-3.5 border-t border-line pt-5`, each `<li>` = amber `h-px w-4` marker + text (`—`-style dash, not bullets).
- **Tech pills**: same pill style as the Skills taxonomy (`rounded-full border border-line bg-cream px-3 py-1.5 font-mono text-[11px] text-muted`).

### B4. Session 8 interactive chrome (`SmoothScroll`, `HeroCurtain`, `SectionHeading`, `CustomCursor`)

- **Sticky Hero Curtain (`components/HeroCurtain.tsx`)**: wraps `<Hero recede={recede} />` (`lg:sticky lg:top-0 lg:z-0`) and a cream sheet `<div ref={sheetRef} className="relative z-10 bg-cream lg:rounded-t-[2rem]">`. Requires `overflow-x: clip` (never `overflow: hidden`) on `html`/ancestors so `sticky` works. Measures `useScroll({ target: sheetRef, offset: ["start end", "start start"] })` and passes `{ scale: [1, 0.96], opacity: [1, 0.85], y: [0, 36] }` only when `isDesktop && !reduceMotion`.
- **SmoothScroll + ScrollProgress + SectionIndicator (`components/SmoothScroll.tsx`)**: initializes Lenis (`lerp: 0.085`, `smoothWheel: true`, `anchors: { offset: 0, duration: 1.1 }`, adds `html.has-lenis`) only when `!reduced`; renders a 2px top amber progress bar (`z-[9998]`) and a floating desktop pill (`hidden xl:flex bottom-5 right-5 z-40`). `SectionIndicator` observes `sectionNav` with `rootMargin: "-45% 0px -50% 0px"` and observes `main > div` with `rootMargin: "0px 0px -50% 0px"` (so the pill hides when viewing Hero or scrolling back up into Hero, and shows `NN / LABEL` once the cream sheet crosses mid-viewport).
- **CustomCursor (`components/CustomCursor.tsx`)**: mounts only when `matchMedia("(pointer: fine) and (hover: hover)")` is true and `!reduceMotion`; toggles `html.has-custom-cursor`. Tracks `pointermove` (ignoring `pointerType === "touch"`) and `mousemove` via `useMotionValue` + `useSpring` (`DOT` + `RING`). Priority: nested `a, button, [role='button']` without `data-card-link` → expanded amber ring (`scale: 1.5`); `[data-cursor]` (including `#work` cards whose stretched `<Link data-card-link>` covers the card, and `#opensource` cards) → Obsidian pill (`"VIEW ↗"` / `"PR ↗"`); otherwise dot + ring.
- **Reduced-motion static fallbacks (`components/usePrefersReducedMotion.ts`, `SectionHeading.tsx`, `Reveal.tsx`, `TimelineSpine.tsx`, `Hero.tsx`)**: under `prefers-reduced-motion: reduce`, render plain static elements (`<h2>`, `<span>`, `<div>`) or omit `style` motion transforms completely so zero inline `translateY` / `transform` leaks into the DOM.

### E. Dynamic case-study route (`/works/[slug]`)

- Data lives in `data/portfolio.ts` → `projects[]` with `slug`, `title`, `summary`, `role`, `scope`, `focus`, `tags`, `challenge`, `approach`, `outcome`, optional `link` / `linkLabel`. **No `year` and no `metric` fields** — those slots invited fabricated data.
- `app/works/[slug]/page.tsx`:
  - `export async function generateStaticParams()` → all slugs (required with `cacheComponents: true`).
  - `export async function generateMetadata({ params }: { params: Promise<{ slug: string }> })`.
  - `export default async function Page({ params }: PageProps<'/works/[slug]'>)` → `const { slug } = await params`, `notFound()` when missing.
- Layout: mono breadcrumb (`CASE STUDY / 01`), big title, meta grid (**Role / Scope / Focus / Stack**), gradient hero band with ghost index + tag row, then Challenge → Approach → Outcome as numbered editorial sections, optional external `link` (spreads `target="_blank" rel` when it starts with `http`), then "Next project" link.
- `data/portfolio.ts` exports `getProject(slug)` and `getNextProject(slug)` helpers — never duplicate lookup logic in the page.

### F. Images & deployment

- Use `next/image` with explicit `width`/`height` (portrait is **864 × 1152**).
- `public/hero-portrait.png` (cutout, transparent bg) and `public/Jayesh Suntha.pdf` (résumé, linked as `profile.resume`).
- Vercel checklist before finishing any task:
  1. `npx tsc --noEmit` → clean
  2. `npm run lint` → clean
  3. `npm run build` → 0 errors, 0 warnings (fix everything, including Next.js route/type warnings)
  4. Confirm `/` and `/works/[slug]` appear in the build output as prerendered routes
  5. No leftover `console.log`, no `any`, no placeholder lorem ipsum outside `data/portfolio.ts`
- Deployment is zero-config: push to Vercel, framework preset auto-detected as Next.js.

### G. Section numbering & sidebar rhythm

- Section indexes are **`NN / 09`**, in page order: About `01`, Featured Projects `02`, Open Source `03`, AI Engineering `04`, Technical Skills `05`, Experience `06`, Certifications `07`, Education `08`, Hackathons & Community `09`. Contact/Footer is unnumbered. The hero nav's own `01–04` numbering is an anchor menu, independent of section indexes. If you add or remove a section, renumber **all** of them (the index lives in `SectionHeading`'s `index` prop or in `data/portfolio.ts`).
- A missing content file (e.g. a PDF not yet dropped into `public/`) is listed as a pending task in `context.md`, never silently ignored.
- The hero sidebar must not have a dead gap: `mt-auto` on the résumé card pushes it to the bottom of the taller column.
- Homepage section order (11 sections): Hero · About · Featured Projects · Open Source (immediately after `#work`) · AI Engineering · Technical Skills · Experience · Certifications · Education · Hackathons & Community · Contact & Footer.

### H. Anti-fabrication rules (strict — owner requirement)

- Every fact in `data/portfolio.ts` must be verified: no invented metrics, percentages, client names, testimonials, dates or URLs.
- **PR statuses must match GitHub exactly** (verified against the owner's screenshots,2026-12-11):
  - Cricket Monster `PR #75` → **Open** (repo `TeamShiksha/cricket-monster`, issue `#13`)
  - Openlogo `PR #1111` → **Open** (repo `TeamShiksha/openlogo`, issue `#1107`)
  - Openlogo `PR #1096` → **Merged** into `stage` (issue `#1095`)
  Only mark a PR "Merged" when the owner has confirmed it — an open/raised PR is never called merged.
- Verified external URLs (all `/URI` links extracted verbatim from `public/Jayesh Suntha.pdf` + verified MargBoard rebrand URLs + `github.com/TeamShiksha/cricket-monster` PR/Issue/Repo and `github.com/TeamShiksha/openlogo` PR/Issue/Repo links): `github.com/infit007`, `linkedin.com/in/jayesh-suntha-827481221/`, `x.com/jayeshn8n`, `github.com/infit007/margboard-digital-signage-cms`, `margboard-cms.vercel.app/`, `margboard-signage.vercel.app/`, `github.com/infit007/slot-booking`, `slot-booking-lime.vercel.app/`, `openlogo.fyi/`, 3 Google Drive credential links (LTM Orchard MERN, Slog Relieving Letter, Slog Army Regt. Certificate), and `credly.com/badges/05c78f2f-b946-4983-8798-62a8f662d24e/public_url`, plus the `TeamShiksha/cricket-monster` and `TeamShiksha/openlogo` PR/Issue/Repo URLs. No unverified external URLs.
- Every OSS card exposes three actions: **View PR**, **View Issue**, **Repository** (all `target="_blank" rel="noreferrer noopener"`).
- Skills are a taxonomy of pills — **no percentage bars, no Redis** (the one exception is the factual note "no Redis" inside the Cricket Monster rate-limiter detail, which the owner specified verbatim).
- If a fact is unknown, omit it rather than inventing it. Experience entries ship **only** owner-verified data (Session 7): LTM (LTIMindtree) `Software Engineer` Feb 2026 — Nov 2026 + its 3 bullets/tags and the Orchard MERN certificate; Slog Solutions Pvt. Ltd. `Web Developer & Trainer` Aug 2025 — Feb 2026 (signed Experience Cum Relieving Letter: 01 Aug 2025 – 07 Feb 2026) + 3 bullets/tags and both credentials. The 59-regiment wording is exactly "conducted a 1-month Web Development & AI course for personnel of the 59 Infantry Division Signal Regiment (Oct 2025)" — never "systems used by ~59 personnel".
