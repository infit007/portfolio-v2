# Jayesh Suntha — Portfolio

Personal portfolio site: editorial split-card hero with a 6-card bento sidebar, then About, Featured Projects (with dynamic case studies), Open Source, AI Engineering, Technical Skills, Experience, Certifications, Education, Hackathons & Community and a contact/footer CTA.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · motion · lucide-react · next/font (Inter + JetBrains Mono + Barlow Condensed 800)

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Verify before shipping

```bash
npx tsc --noEmit   # types
npm run lint       # eslint
npm run build      # production build (must be clean for Vercel)
```

## Edit your content

Everything you will want to change — name, projects, open-source entries, experience, education, skills, links — lives in **`data/portfolio.ts`**. All content must be factual: no invented metrics, URLs or dates.

Project memory and rules: [`context.md`](./context.md) · [`AGENTS.md`](./AGENTS.md) · [`skills.md`](./skills.md)

## Assets to add

- `public/resume.pdf` — linked from the hero "Download CV" button (add the file, or the link 404s)
- `public/hero-portrait.png` — already in place (864×1152 transparent cutout)

## Deploy

Push to Vercel — the framework preset is auto-detected, no configuration required.
