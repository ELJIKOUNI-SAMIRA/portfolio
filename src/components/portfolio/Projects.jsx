import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { projects } from "../../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function ProjectCard({ project }) {
  const body = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div
          className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90"
          aria-hidden="true"
        />
        <span
          className="absolute right-5 top-5 grid size-12 -translate-y-3 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
          aria-hidden="true"
        >
          <ArrowUpRight className="size-5" />
        </span>
      </div>
      <div className="p-7">
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-primary-glow"
            >
              {tech}
            </li>
          ))}
        </ul>
        <h3 className="mt-5 text-2xl font-bold">{project.title}</h3>
        <p className="mt-2 leading-7 text-muted-foreground">{project.description}</p>
      </div>
    </>
  );

  return (
    <motion.article
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className="group h-full overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-colors hover:border-primary/60"
    >
      {project.href ? (
        <a href={project.href} target="_blank" rel="noreferrer" className="block">
          {body}
        </a>
      ) : (
        body
      )}
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projets" className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
      <SectionHeading index="05" eyebrow="Mes créations" title="Projets" accent="récents" />
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={0.12 * i}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
