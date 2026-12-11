import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { projects } from "@/data/portfolio";

const pad = (value: number) => String(value).padStart(2, "0");

/** Numbered selected-work cards linking to /works/[slug] (#work). */
export default function SelectedWork() {
  const total = pad(projects.length);

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      <SectionHeading
        index="02 / 09"
        label="Featured projects"
        title={
          <span id="work-title">
            Two builds, <span className="text-accent">start</span> to ship.
          </span>
        }
        note={`${total} case studies`}
      />

      <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 lg:grid-cols-2">
        {projects.map((project, index) => (
          <li key={project.slug}>
            <Reveal delay={index * 0.08} card className="h-full">
              <article
                data-cursor="VIEW ↗"
                className="group relative flex h-full flex-col rounded-3xl border border-card-line bg-white p-5 transition duration-200 hover:border-ink/25 sm:p-7"
              >
                <span className="flex items-baseline justify-between gap-4">
                  <span className="label-mono text-ink/40">{project.focus}</span>
                  <span className="label-mono text-accent">{pad(index + 1)}</span>
                </span>

                <h3 className="mt-6 text-2xl font-semibold tracking-tight transition-transform duration-200 group-hover:-translate-y-0.5 sm:text-3xl">
                  <Link
                    href={`/works/${project.slug}`}
                    data-card-link
                    className="after:absolute after:inset-0 after:content-['']"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {project.summary}
                </p>

                <span className="mt-6 block border-t border-line pt-5">
                  <span className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line bg-cream px-3 py-1 font-mono text-[11px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </span>
                </span>

                {/* Verified external links from the resume PDF — above the stretched card link */}
                {project.links?.length ? (
                  <span className="relative z-10 mt-5 flex flex-wrap gap-2">
                    {project.links.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group/link inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-3 py-1.5 font-mono text-[11px] text-muted transition hover:border-[#D97706] hover:text-ink"
                      >
                        {item.label}
                        <ArrowUpRight
                          className="h-3 w-3 text-accent transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </span>
                ) : null}

                <span className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-5 sm:mt-6">
                  <span className="label-mono text-ink/45">{project.scope}</span>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-white transition duration-200 group-hover:bg-accent group-hover:text-ink group-hover:rotate-45">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </span>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
