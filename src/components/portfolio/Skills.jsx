import { animate, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { skills } from "../../data/portfolio";
import { easeOut } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function SkillCard({ skill, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [shown, setShown] = useState(0);
  const Icon = skill.icon;

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, skill.level, {
      duration: 1.4,
      delay: 0.15 + (index % 3) * 0.1,
      ease: easeOut,
      onUpdate: (value) => setShown(Math.round(value)),
    });
    return () => controls.stop();
  }, [inView, skill.level, index]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: easeOut }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/60"
    >
      <div
        className="absolute -right-10 -top-10 size-32 rounded-full bg-primary/0 blur-3xl transition-colors duration-500 group-hover:bg-primary/30"
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between">
        <span className="grid size-14 place-items-center rounded-xl bg-primary/15 text-primary-glow transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <span className="font-display text-3xl font-extrabold tabular-nums" aria-hidden="true">
          {shown}
          <span className="text-base text-muted-foreground">%</span>
        </span>
      </div>
      <h3 className="relative mt-6 text-xl font-bold">{skill.name}</h3>
      <p className="relative mt-1 text-sm text-muted-foreground">{skill.description}</p>
      <div
        role="progressbar"
        aria-label={skill.name}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={skill.level}
        className="relative mt-6 h-1.5 overflow-hidden rounded-full bg-muted"
      >
        <motion.span
          className="block h-full rounded-full bg-gradient-primary"
          initial={{ width: "0%" }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1.4, delay: 0.15 + (index % 3) * 0.1, ease: easeOut }}
        />
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="competences" className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
      <SectionHeading index="03" eyebrow="Ce que je sais faire" title="Mes" accent="compétences" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, i) => (
          <SkillCard key={skill.name} skill={skill} index={i} />
        ))}
      </div>
    </section>
  );
}
