import { CodeXml } from "lucide-react";
import { motion } from "motion/react";
import { profile, skills } from "../../data/portfolio";

const toneClass = {
  key: "text-foreground",
  string: "text-primary-glow",
  accent: "text-primary",
  muted: "text-muted-foreground",
};

const stack = skills
  .slice(0, 3)
  .map((skill) => `"${skill.name}"`)
  .join(", ");

const lines = [
  [
    { text: "const ", tone: "accent" },
    { text: "samira", tone: "key" },
    { text: " = {", tone: "muted" },
  ],
  [
    { text: "  role: ", tone: "muted" },
    { text: `"${profile.role}"`, tone: "string" },
    { text: ",", tone: "muted" },
  ],
  [
    { text: "  ville: ", tone: "muted" },
    { text: `"${profile.city}"`, tone: "string" },
    { text: ",", tone: "muted" },
  ],
  [
    { text: "  stack: ", tone: "muted" },
    { text: `[${stack}]`, tone: "string" },
    { text: ",", tone: "muted" },
  ],
  [
    { text: "  passion: ", tone: "muted" },
    { text: '"créer"', tone: "string" },
    { text: ",", tone: "muted" },
  ],
  [
    { text: "  disponible: ", tone: "muted" },
    { text: "true", tone: "accent" },
    { text: ",", tone: "muted" },
  ],
  [{ text: "};", tone: "muted" }],
];

/** Decorative animated code window shown in the hero. */
export function CodeCard() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
      <motion.div
        className="absolute -right-6 -top-10 size-40 rounded-full bg-primary blur-[90px]"
        animate={{ scale: [1, 1.25, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40, rotate: 3 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-2xl border border-border bg-card/90 shadow-card backdrop-blur-sm"
      >
        <div className="flex items-center gap-2 border-b border-border px-5 py-4">
          <span className="size-3 rounded-full bg-primary" />
          <span className="size-3 rounded-full bg-primary-glow/70" />
          <span className="size-3 rounded-full bg-muted-foreground/40" />
          <span className="ml-3 font-mono text-xs text-muted-foreground">samira.js</span>
        </div>
        <motion.pre
          className="overflow-hidden px-5 pb-12 pt-6 font-mono text-xs leading-7 sm:text-sm"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.16, delayChildren: 0.9 } } }}
        >
          {lines.map((line, i) => (
            <motion.div
              key={i}
              className="whitespace-pre"
              variants={{ hidden: { opacity: 0, x: -14 }, show: { opacity: 1, x: 0 } }}
              transition={{ duration: 0.4 }}
            >
              <span className="mr-4 hidden w-4 select-none sm:inline-block text-right text-muted-foreground/50">
                {i + 1}
              </span>
              {line.map((token, j) => (
                <span key={j} className={token.tone ? toneClass[token.tone] : ""}>
                  {token.text}
                </span>
              ))}
              {i === lines.length - 1 ? (
                <span className="cursor-blink ml-1 inline-block h-4 w-2 translate-y-0.5 bg-primary-glow" />
              ) : null}
            </motion.div>
          ))}
        </motion.pre>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 1.3 }}
        className="absolute -bottom-10 -left-2 sm:-left-10"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-3 rounded-xl border border-primary/60 bg-surface px-4 py-3 shadow-card"
        >
          <span className="grid size-10 place-items-center rounded-lg bg-primary/15 text-primary-glow">
            <CodeXml className="size-5" />
          </span>
          <span>
            <strong className="block text-sm font-semibold">Web Developer</strong>
            <small className="block text-xs text-muted-foreground">{profile.tagline}</small>
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
