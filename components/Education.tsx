import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { education } from "@/data/portfolio";

/** Education (#education) — degree plus school results. */
export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      <SectionHeading
        index={education.index}
        label={education.label}
        title={
          <span id="education-title">
            {education.titleLead}
            <span className="text-accent">{education.titleAccent}</span>
            {education.titleTail}
          </span>
        }
        note="Degrees & results"
      />

      <ol className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 lg:grid-cols-3">
        {education.items.map((item, index) => (
          <li key={item.qualification}>
            <Reveal delay={index * 0.06} className="h-full">
              <article className="flex h-full flex-col rounded-3xl border border-card-line bg-white p-5 sm:p-6">
                <p className="label-mono text-accent">
                  {item.period ?? (item.result ? "Result" : "Education")}
                </p>
                <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight sm:text-xl">
                  {item.qualification}
                </h3>
                <p className="mt-2 text-sm text-muted">{item.org}</p>
                {item.result ? (
                  <p className="mt-auto pt-5 font-mono text-3xl font-medium tracking-tight text-ink">
                    {item.result}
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
