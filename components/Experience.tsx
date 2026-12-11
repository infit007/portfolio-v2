import { ArrowUpRight, BadgeCheck, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TimelineSpine from "./TimelineSpine";
import { experience } from "@/data/portfolio";

/**
 * Work experience timeline (#experience).
 * Every role, date, bullet and credential is verified against the owner's
 * resume and signed official letters — nothing invented.
 */
export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      <SectionHeading
        index="06 / 09"
        label="Experience"
        title={
          <span id="experience-title">
            Where I&apos;ve <span className="text-accent">worked</span>.
          </span>
        }
        note={`${experience.length} roles`}
      />

      <TimelineSpine className="relative mt-12 sm:mt-14">
        <ol className="space-y-4">
          {experience.map((entry, index) => (
            <li key={entry.org}>
              <Reveal delay={index * 0.06}>
                <article className="rounded-3xl border border-card-line bg-white p-5 sm:p-7">
                  {/* Header: date badge + role + employer · location + verified credentials */}
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
                    <div className="min-w-0">
                      <p className="label-mono inline-flex rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-accent-text">
                        {entry.period}
                      </p>
                      <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                        {entry.role}
                      </h3>
                      <p className="mt-1.5 text-base font-medium text-muted sm:text-lg">
                        {entry.org}
                      </p>
                    </div>

                    <div className="flex min-w-0 flex-col items-start gap-2.5 sm:items-end">
                      <p className="label-mono inline-flex items-center gap-2 text-ink/45">
                        <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        {entry.location}
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {entry.credentials.map((credential) => (
                          <li key={credential.label}>
                            <a
                              href={credential.href}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex max-w-full items-start gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[11px] leading-snug text-ink/60 transition hover:border-[#D97706] hover:text-ink"
                            >
                              <BadgeCheck
                                className="mt-px h-3.5 w-3.5 shrink-0 text-accent"
                                aria-hidden="true"
                              />
                              <span>{credential.label}</span>
                              <ArrowUpRight
                                className="mt-px h-3.5 w-3.5 shrink-0 text-accent"
                                aria-hidden="true"
                              />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Highlights — 3 verified bullets with amber markers */}
                  <ul className="mt-6 space-y-3.5 border-t border-line pt-5">
                    {entry.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3.5 text-sm leading-relaxed text-muted sm:text-base"
                      >
                        <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack pills */}
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line bg-cream px-3 py-1.5 font-mono text-[11px] text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </TimelineSpine>
    </section>
  );
}
