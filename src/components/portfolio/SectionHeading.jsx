import { Reveal } from "./Reveal";

export function SectionHeading({ index, eyebrow, title, accent }) {
  return (
    <Reveal className="mb-14 flex flex-col items-start gap-4 md:mb-20">
      <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-primary-glow">
        <span>{index}</span>
        <span className="h-px w-10 bg-primary" aria-hidden="true" />
        <span>{eyebrow}</span>
      </span>
      <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
        {title} <span className="text-primary-glow">{accent}</span>
      </h2>
    </Reveal>
  );
}
