import { MapPin } from "lucide-react";
import { motion } from "motion/react";
import { experiences } from "../../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
        <SectionHeading
          index="04"
          eyebrow="Mon expérience"
          title="Expérience"
          accent="professionnelle"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {experiences.map((experience, i) => {
            const Icon = experience.icon;
            return (
              <Reveal key={experience.title} delay={0.12 * i}>
                <motion.article
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8 transition-colors hover:border-primary/60 md:p-10"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-primary transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <span className="grid size-16 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-glow">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.25em] text-primary-glow">
                    {experience.kind}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold">{experience.title}</h3>
                  <p className="mt-3 flex items-center gap-2 text-sm font-medium">
                    <MapPin className="size-4 shrink-0 text-primary-glow" aria-hidden="true" />
                    {experience.place}
                  </p>
                  <p className="mt-5 leading-8 text-muted-foreground">{experience.description}</p>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
