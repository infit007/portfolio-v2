import { Sparkles } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { aiEngineering } from "@/data/portfolio";

/** AI engineering section (#ai). */
export default function AiEngineering() {
  return (
    <section
      id="ai"
      aria-labelledby="ai-title"
      className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      <SectionHeading
        index={aiEngineering.index}
        label={aiEngineering.label}
        title={
          <span id="ai-title">
            {aiEngineering.titleLead}
            <span className="text-accent">{aiEngineering.titleAccent}</span>
          </span>
        }
        note={aiEngineering.note}
      />

      <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-3">
        {aiEngineering.cards.map((card, index) => (
          <li key={card.title}>
            <Reveal delay={index * 0.06} className="h-full">
              <article className="flex h-full flex-col rounded-3xl border border-card-line bg-white p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent"
                >
                  <Sparkles className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight sm:text-xl">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{card.body}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Dark pull-quote band */}
      <Reveal delay={0.1}>
        <div className="hero-gradient relative mt-4 overflow-hidden rounded-3xl px-5 py-8 sm:px-8 sm:py-10">
          <div aria-hidden="true" className="hero-dots pointer-events-none absolute inset-0" />
          <p className="relative max-w-3xl font-display text-2xl uppercase leading-[1.05] tracking-[0.02em] text-bone sm:text-3xl lg:text-4xl">
            AI is how I build — <span className="text-accent-hi">engineering is why it ships.</span>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
