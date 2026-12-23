import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { education } from "../../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="formation" className="border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
        <SectionHeading index="02" eyebrow="Mon parcours" title="Ma" accent="formation" />

        <ol ref={listRef} className="relative space-y-6 pl-10 md:pl-16">
          <span
            className="absolute bottom-0 left-3 top-0 w-px bg-border md:left-5"
            aria-hidden="true"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute bottom-0 left-3 top-0 w-px origin-top bg-gradient-primary md:left-5"
          />

          {education.map((item, i) => {
            const Icon = item.icon;
            return (
              <li key={item.title} className="relative">
                <span
                  className="absolute -left-[2.15rem] top-9 size-3 rounded-full border-2 border-primary bg-background md:-left-[3.15rem]"
                  aria-hidden="true"
                />
                <Reveal delay={0.05 * i}>
                  <motion.article
                    whileHover={{ x: 8 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className="group grid gap-5 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/60 sm:grid-cols-[auto_auto_minmax(0,1fr)] sm:items-center sm:gap-8 md:p-8"
                  >
                    <span className="font-display text-4xl font-extrabold text-muted-foreground/30 transition-colors group-hover:text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary-glow">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary-glow">
                        {item.period}
                      </p>
                      <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
                      <p className="mt-2 leading-7 text-muted-foreground">{item.description}</p>
                    </div>
                  </motion.article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
