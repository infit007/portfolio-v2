import Reveal from "./Reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  note?: string;
  /** Optional right-aligned action (e.g. the GitHub profile link) beside the title. */
  action?: React.ReactNode;
};

/** Editorial section header: mono index + label, big title, optional right note/action. */
export default function SectionHeading({ index, label, title, note, action }: SectionHeadingProps) {
  return (
    <Reveal className="border-t border-line pt-6 sm:pt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="label-mono text-ink/45">
          <span className="text-accent">{index}</span>
          <span className="mx-2">/</span>
          <span>{label}</span>
        </p>
        {note ? <p className="label-mono text-ink/40">{note}</p> : null}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <h2 className="max-w-4xl text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {action}
      </div>
    </Reveal>
  );
}
