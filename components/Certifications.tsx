import { Award } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { certifications } from "@/data/portfolio";

/** Certifications (#certifications). */
export default function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      <SectionHeading
        index={certifications.index}
        label={certifications.label}
        title={
          <span id="certifications-title">
            {certifications.titleLead}
            <span className="text-accent">{certifications.titleAccent}</span>
            {certifications.titleTail}
          </span>
        }
        note={`${certifications.items.length} credentials`}
      />

      <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 lg:grid-cols-2">
        {certifications.items.map((item, index) => (
          <li key={item.title}>
            <Reveal delay={index * 0.06} className="h-full">
              <article className="flex h-full items-start gap-5 rounded-3xl border border-card-line bg-white p-5 sm:p-7">
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent"
                >
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <p className="label-mono text-ink/40">{item.issuer}</p>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    {item.detail}
                  </p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
