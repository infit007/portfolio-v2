import { MapPin } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { experience } from "@/data/portfolio";

/**
 * Work experience timeline (#experience).
 * Entries are employer + dates + city only (plus one verified detail line) —
 * no invented job titles or responsibilities.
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

      <ol className="mt-12 space-y-4 sm:mt-14">
        {experience.map((entry, index) => (
          <li key={entry.org}>
            <Reveal delay={index * 0.06}>
              <article className="rounded-3xl border border-card-line bg-white p-5 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <div>
                    <p className="label-mono text-accent">{entry.period}</p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                      {entry.org}
                    </h3>
                  </div>
                  <p className="label-mono inline-flex items-center gap-2 text-ink/45">
                    <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {entry.location}
                  </p>
                </div>
                {entry.detail ? (
                  <p className="mt-4 max-w-3xl border-t border-line pt-4 text-sm leading-relaxed text-muted sm:text-base">
                    {entry.detail}
                  </p>
                ) : null}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
