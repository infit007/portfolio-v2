import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import Reveal from "./Reveal";
import { footer, profile, socials } from "@/data/portfolio";

/** Final obsidian CTA block + footer (#contact). */
export default function ContactCta({ standalone = true }: { standalone?: boolean }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={
        standalone
          ? "mx-auto w-full max-w-[1600px] px-5 pb-6 pt-8 sm:px-8 sm:pb-8 lg:px-12"
          : "pb-6 pt-8 sm:pb-8"
      }
    >
      <Reveal>
        <div className="rounded-3xl bg-ink px-5 py-10 text-white sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          {/* Availability badge */}
          <p className="label-mono inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-white/70">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-hi opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-hi" />
            </span>
            {footer.availability}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <p className="label-mono text-white/45">{footer.ctaLabel}</p>
              <h2
                id="contact-title"
                className="mt-4 text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl"
              >
                {footer.ctaTitle}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
                {footer.ctaBody}
              </p>
            </div>

            <div className="lg:col-span-5">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center justify-between gap-4 rounded-xl bg-white py-2 pl-5 pr-2 text-sm font-medium text-ink transition hover:bg-bone sm:text-base"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-accent-hi" aria-hidden="true" />
                  <span className="truncate">{profile.email}</span>
                </span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-hi text-ink transition-transform duration-200 group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </a>

              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="label-mono text-white/55 underline decoration-white/25 underline-offset-4 transition hover:text-white hover:decoration-accent-hi"
                    >
                      {social.label}
                      <span className="ml-1.5 text-white/35">{social.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer bar */}
          <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-white/55">{footer.copyright}</p>
              <p className="mt-1 font-mono text-[11px] tracking-tight text-white/35">
                {footer.builtWith}
              </p>
            </div>
            <a
              href="#top"
              className="label-mono inline-flex w-fit items-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-white/70 transition hover:border-accent-hi hover:text-white"
            >
              {footer.backToTop}
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
