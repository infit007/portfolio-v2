import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[80vh] w-full max-w-[1600px] flex-col items-start justify-center px-5 py-16 sm:px-8 lg:px-12">
      <div className="w-full max-w-2xl rounded-3xl border border-line bg-white p-6 sm:p-10">
        <p className="label-mono text-ink/45">
          <span className="text-accent">404</span>
          <span className="mx-2">/</span>
          Not found
        </p>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
          That page doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          The link may be out of date. Head back to the homepage to browse the work, open source
          contributions and case studies.
        </p>
        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-ink py-2 pl-5 pr-2 text-sm font-medium text-white transition hover:bg-accent-strong"
        >
          Back to {profile.name}
          <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-ink transition-transform duration-200 group-hover:-translate-x-0.5">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </main>
  );
}
