import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { profile } from "../../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="a-propos" className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
      <SectionHeading index="01" eyebrow="Introduction" title="À propos de" accent="moi" />

      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-card md:p-10">
            <div
              className="absolute -right-16 -top-16 size-48 rounded-full bg-primary/40 blur-[80px]"
              aria-hidden="true"
            />
            <p className="relative font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Ce qui me guide
            </p>
            <ul className="relative mt-8 space-y-2">
              {profile.values.map((value, i) => (
                <motion.li
                  key={value}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                  className={`font-display text-5xl font-extrabold leading-tight md:text-6xl ${
                    i === 1 ? "text-outline" : i === 2 ? "text-primary-glow" : ""
                  }`}
                >
                  {value}
                </motion.li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h3 className="text-2xl font-bold leading-snug sm:text-3xl">{profile.aboutTitle}</h3>
          </Reveal>
          {profile.about.map((paragraph, i) => (
            <Reveal key={paragraph} delay={0.1 * (i + 1)}>
              <p className="mt-6 leading-8 text-muted-foreground">{paragraph}</p>
            </Reveal>
          ))}

          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {profile.details.map((detail, i) => (
              <Reveal key={detail.label} delay={0.08 * i} y={16} className="bg-surface p-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  {detail.label}
                </dt>
                <dd className="mt-2 font-semibold">{detail.value}</dd>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={0.2}>
            <motion.a
              href="#contact"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-glow"
            >
              Contactez-moi
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </motion.a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
