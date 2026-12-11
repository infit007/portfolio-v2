import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { community } from "@/data/portfolio";

/** Hackathons & community (#community). */
export default function Community() {
  return (
    <section
      id="community"
      aria-labelledby="community-title"
      className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      <SectionHeading
        index={community.index}
        label={community.label}
        title={
          <span id="community-title">
            {community.titleLead}
            <span className="text-accent">{community.titleAccent}</span>
            {community.titleTail}
          </span>
        }
        note={`${community.items.length} entries`}
      />

      <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 lg:grid-cols-2">
        {community.items.map((item, index) => (
          <li key={item.event}>
            <Reveal delay={index * 0.06} className="h-full">
              <article className="flex h-full flex-col rounded-3xl border border-card-line bg-white p-5 sm:p-7">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  <p className="label-mono min-w-0 text-ink/40">
                    {item.place}
                    {item.year ? ` · ${item.year}` : ""}
                  </p>
                  <p className="label-mono ml-auto shrink-0 whitespace-nowrap rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-accent-text">
                    {item.result}
                  </p>
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl">
                  {item.event}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {item.detail}
                </p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
