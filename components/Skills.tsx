import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skills } from "@/data/portfolio";

/** Technical skills taxonomy (#skills) — groups, never percentage bars. */
export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      <SectionHeading
        index={skills.index}
        label={skills.label}
        title={
          <span id="skills-title">
            {skills.titleLead}
            <span className="text-accent">{skills.titleAccent}</span>
            {skills.titleTail}
          </span>
        }
        note={skills.note}
      />

      <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {skills.groups.map((group, index) => (
          <li key={group.title}>
            <Reveal delay={(index % 4) * 0.05}>
              <article className="h-full rounded-3xl border border-card-line bg-white p-5">
                <h3 className="label-mono text-accent">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-cream px-3 py-1.5 font-mono text-[11px] text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
