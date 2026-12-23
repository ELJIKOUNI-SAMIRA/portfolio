import { ArrowDown, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { profile } from "../../data/portfolio";
import { CodeCard } from "./CodeCard";
import { easeOut } from "./Reveal";
import { SocialLinks } from "./SocialLinks";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOut } },
};

export function Hero() {
  return (
    <section id="accueil" className="relative isolate flex min-h-svh items-center overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-hero" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-grid" aria-hidden="true" />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)] items-center gap-20 px-6 pb-28 pt-36 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:px-10">
        <motion.div variants={container} initial="hidden" animate="show" className="min-w-0">
          <motion.p
            variants={item}
            className="mb-7 inline-flex max-w-full items-center gap-3 rounded-full border border-border bg-surface/70 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px] sm:tracking-[0.25em] text-primary-glow"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {profile.status}
          </motion.p>

          <h1 className="text-[2.75rem] font-extrabold leading-[1.02] sm:text-6xl md:text-7xl xl:text-[5.75rem]">
            <motion.span variants={item} className="block">
              Je suis <span className="text-primary-glow">{profile.firstName}</span>,
            </motion.span>
            <motion.span variants={item} className="block">
              Développeuse
            </motion.span>
            <motion.span variants={item} className="block text-outline">
              Web.
            </motion.span>
          </h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg"
          >
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            <motion.a
              href="#projets"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-glow"
            >
              Découvrir mes projets
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              href="#a-propos"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center rounded-full border border-border px-7 py-4 text-sm font-semibold transition-colors hover:border-primary-glow hover:text-primary-glow"
            >
              À propos de moi
            </motion.a>
          </motion.div>

          <motion.div variants={item} className="mt-12">
            <SocialLinks />
          </motion.div>
        </motion.div>

        {profile.photo ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: easeOut }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div className="rounded-t-full rounded-b-2xl border border-primary p-2 shadow-glow">
              <img
                src={profile.photo}
                alt={`Portrait de ${profile.fullName}`}
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-t-full rounded-b-xl object-cover"
              />
            </div>
          </motion.div>
        ) : (
          <CodeCard />
        )}
      </div>

      <motion.a
        href="#a-propos"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-6 hidden items-center gap-4 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground sm:flex lg:left-10"
      >
        Faites défiler
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="size-4 text-primary-glow" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
