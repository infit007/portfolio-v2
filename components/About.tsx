import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { about } from "@/data/portfolio";

/** Concise bio plus a quick-facts grid (#about). */
export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      <SectionHeading
        index={about.index}
        label={about.label}
        title={
          <span id="about-title">
            {about.titleLead}
            <span className="text-accent">{about.titleAccent}</span>
            {about.titleTail}
          </span>
        }
        note={about.facts[0].value}
      />

      <div className="mt-12 grid grid-cols-1 gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-14">
        {/* Bio */}
        <Reveal className="lg:col-span-7">
          <div className="space-y-5">
            {about.bio.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-muted sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        {/* Quick facts */}
        <Reveal delay={0.08} className="lg:col-span-5">
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {about.facts.map((fact) => (
              <div
                key={fact.term}
                className="rounded-2xl border border-card-line bg-white p-5"
              >
                <dt className="label-mono text-ink/40">{fact.term}</dt>
                <dd className="mt-3 text-sm font-medium leading-snug tracking-tight sm:text-base">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
