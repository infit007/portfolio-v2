import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ContactCta from "@/components/ContactCta";
import Reveal from "@/components/Reveal";
import { getNextProject, getProject, profile, projects } from "@/data/portfolio";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Case study not found" };

  return {
    title: `${project.title} — Case study`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — Jayesh Suntha`,
      description: project.summary,
      type: "article",
    },
  };
}

const sections = ["challenge", "approach", "outcome"] as const;
const sectionLabels: Record<(typeof sections)[number], string> = {
  challenge: "The challenge",
  approach: "The approach",
  outcome: "The outcome",
};

export default async function CaseStudyPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const nextProject = getNextProject(slug);
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const projectNumber = String(projectIndex + 1).padStart(2, "0");

  return (
    <main
      id="top"
      className="mx-auto w-full max-w-[1600px] px-5 pb-6 pt-4 sm:px-8 sm:pt-5 lg:px-12"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4 rounded-3xl border border-line bg-white px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="label-mono group inline-flex items-center gap-2 text-muted transition hover:text-accent"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          All work
        </Link>
        <Link href="/" className="text-sm font-medium tracking-tight transition hover:text-accent">
          {profile.name}
        </Link>
      </div>

      {/* Title block */}
      <div className="mt-8 sm:mt-12">
        <Reveal>
          <p className="label-mono text-ink/45">
            <span className="text-accent">Case study</span>
            <span className="mx-2">/</span>
            {projectNumber}
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {project.summary}
          </p>
        </Reveal>

        {/* Meta grid */}
        <Reveal delay={0.06}>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:mt-12 lg:grid-cols-4">
            {[
              { term: "Role", value: project.role },
              { term: "Scope", value: project.scope },
              { term: "Focus", value: project.focus },
              { term: "Stack", value: project.tags.join(" · ") },
            ].map((item) => (
              <div key={item.term} className="bg-white p-5 sm:p-6">
                <dt className="label-mono text-ink/40">{item.term}</dt>
                <dd className="mt-3 text-sm font-medium leading-snug tracking-tight sm:text-base">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {/* Visual band — placeholder art block until a real screenshot is added */}
      <Reveal delay={0.06}>
        <div
          className="hero-gradient relative mt-8 flex min-h-[38vh] flex-col justify-between overflow-hidden rounded-3xl p-5 sm:mt-10 sm:min-h-[46vh] sm:p-8"
          aria-hidden="true"
        >
          <div className="hero-dots pointer-events-none absolute inset-0" />
          <span className="relative font-mono text-[clamp(3rem,7vw,6.5rem)] font-medium leading-none tracking-tight text-bone/20">
            {projectNumber}
          </span>
          <div className="relative flex items-end justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/70">
              {project.tags.join(" · ")}
            </span>
          </div>
        </div>
      </Reveal>

      {/* Verified external links — `/URI` annotations extracted from the resume PDF */}
      {project.links?.length ? (
        <Reveal delay={0.06}>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {project.links.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-medium text-ink transition hover:border-[#D97706]"
                >
                  {item.label}
                  <ArrowUpRight
                    className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      ) : null}

      {/* Body */}
      <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal>
            <ul className="flex flex-wrap gap-2 lg:sticky lg:top-6 lg:block lg:space-y-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-line bg-white px-3.5 py-1.5 font-mono text-[11px] text-muted lg:w-fit"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          {sections.map((section, index) => (
            <Reveal key={section} delay={index * 0.05}>
              <article className="border-t border-line py-7 sm:py-9">
                <p className="label-mono text-ink/40">
                  <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
                  <span className="mx-2">/</span>
                  {sectionLabels[section]}
                </p>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
                  {project[section]}
                </p>
              </article>
            </Reveal>
          ))}

          {project.link ? (
            <Reveal>
              <a
                href={project.link}
                {...(project.link.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : {})}
                className="group mt-4 inline-flex items-center gap-3 rounded-xl bg-ink py-2 pl-5 pr-2 text-sm font-medium text-white transition hover:bg-accent-strong"
              >
                {project.linkLabel ?? "Start a project like this"}
                <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-ink transition-transform duration-200 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          ) : null}
        </div>
      </div>

      {/* Next project */}
      <Reveal>
        <Link
          href={`/works/${nextProject.slug}`}
          className="group mt-8 flex items-center justify-between gap-6 rounded-3xl border border-line bg-white p-5 transition duration-200 hover:border-ink/25 sm:mt-12 sm:p-8"
        >
          <div>
            <p className="label-mono text-ink/40">Next project</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight transition-transform duration-200 group-hover:-translate-y-0.5 sm:text-3xl">
              {nextProject.title}
            </p>
          </div>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-white transition duration-200 group-hover:bg-accent group-hover:text-ink group-hover:rotate-45">
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </Link>
      </Reveal>

      <div className="mt-10">
        <ContactCta standalone={false} />
      </div>
    </main>
  );
}
