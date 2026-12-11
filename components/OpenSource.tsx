import { ArrowUpRight, GitPullRequest, GitBranch } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { githubProfile, openSource } from "@/data/portfolio";

/**
 * Open-source contributions (#opensource) — sits directly after #work.
 * Status chips mirror GitHub exactly: "PR #75 Open", "PR #1111 Open",
 * "PR #1096 Merged". Every card exposes View PR / View Issue / Repository.
 */
export default function OpenSource() {
  return (
    <section
      id="opensource"
      aria-labelledby="opensource-title"
      className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      <SectionHeading
        index="03 / 09"
        label="Open source"
        title={
          <span id="opensource-title">
            Code in the <span className="text-accent">open</span>, reviewed by strangers.
          </span>
        }
        note={`${openSource.length} contributions`}
        action={
          <a
            href={githubProfile}
            target="_blank"
            rel="noreferrer noopener"
            className="group label-mono inline-flex items-center gap-2.5 rounded-xl bg-ink py-2.5 pl-4 pr-2 text-bone transition hover:bg-accent-strong"
          >
            github.com/infit007
            <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-ink transition-transform duration-200 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        }
      />

      <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 md:grid-cols-2 xl:grid-cols-3">
        {openSource.map((entry, index) => (
          <li key={entry.title} className={index === 2 ? "md:col-span-2 xl:col-span-1" : undefined}>
            <Reveal delay={index * 0.08} card className="h-full">
              <article
                data-cursor="PR ↗"
                className="flex h-full flex-col rounded-3xl border border-card-line bg-white p-5 sm:p-6"
              >
                {/* Header: repo + badge + exact status chip */}
                <header className="flex flex-wrap items-center justify-between gap-2">
                  <p className="label-mono text-ink/40">{entry.repo}</p>
                  <span className="flex items-center gap-2">
                    {entry.badge ? (
                      <span className="label-mono rounded-full bg-ink px-2.5 py-1 text-bone">
                        {entry.badge}
                      </span>
                    ) : null}
                    <span
                      className={
                        entry.status === "merged"
                          ? "label-mono rounded-full border border-ink/20 bg-ink px-3 py-1 text-bone"
                          : "label-mono rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-accent-text"
                      }
                    >
                      {entry.statusLabel}
                    </span>
                  </span>
                </header>

                <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight sm:text-[1.35rem]">
                  {entry.title}
                </h3>

                {/* PR title + stats */}
                <p className="mt-3 rounded-xl border border-line bg-cream p-3.5">
                  <span className="flex flex-wrap items-center gap-2">
                    <GitPullRequest className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                    <span className="font-mono text-[12px] font-medium text-ink">
                      {entry.prLabel}
                    </span>
                    <span className="font-mono text-[12px] text-muted">{entry.prTitle}</span>
                  </span>
                  <span className="mt-1.5 block font-mono text-[11px] text-ink/45">
                    {entry.prStats}
                  </span>
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted">{entry.summary}</p>

                <ul className="mt-4 space-y-2.5">
                  {entry.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3 text-sm text-muted">
                      <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-accent" />
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>

                {/* Actions: View PR · View Issue · Repository */}
                <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-line pt-5 sm:mt-6">
                  <a
                    href={entry.prHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-2.5 rounded-xl bg-ink py-2 pl-4 pr-2 text-sm font-medium text-white transition hover:bg-accent-strong"
                  >
                    View {entry.prLabel}
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-ink transition-transform duration-200 group-hover:translate-x-0.5">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>
                  <a
                    href={entry.issueHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-medium text-ink transition hover:border-ink/30 hover:bg-cream"
                  >
                    <GitBranch className="h-4 w-4 text-accent" aria-hidden="true" />
                    View {entry.issueLabel}
                  </a>
                  <a
                    href={entry.repoHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="label-mono inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-muted transition hover:border-ink/30 hover:text-ink"
                  >
                    Repository
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {entry.websiteHref ? (
                    <a
                      href={entry.websiteHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="label-mono inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-muted transition hover:border-[#D97706] hover:text-ink"
                    >
                      Website
                      <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
