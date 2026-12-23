import { ArrowRight, Send } from "lucide-react";
import { motion } from "motion/react";
import { contact, profile, whatsappHref } from "../../data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { WhatsappIcon } from "./SocialLinks";

export function Contact() {
  return (
    <section id="contact" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
        <SectionHeading index="06" eyebrow="Me contacter" title="Travaillons" accent="ensemble" />

        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] border border-primary/40 bg-card px-6 py-16 text-center shadow-card md:px-16 md:py-24">
            <motion.div
              aria-hidden="true"
              className="absolute left-1/2 top-0 -z-10 size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/50 blur-[120px]"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.span
              className="mx-auto grid size-16 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-glow"
              animate={{ y: [0, -8, 0], rotate: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Send className="size-7" aria-hidden="true" />
            </motion.span>
            <h3 className="mx-auto mt-8 max-w-2xl text-3xl font-extrabold sm:text-4xl md:text-5xl">
              {contact.title}
            </h3>
            <p className="mx-auto mt-5 max-w-xl leading-8 text-muted-foreground">{contact.text}</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <motion.a
                href={`mailto:${profile.email}`}
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-glow"
              >
                {contact.cta}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </motion.a>
              <motion.a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 rounded-full border border-primary/60 bg-surface px-8 py-4 text-sm font-semibold transition-colors hover:border-primary-glow hover:text-primary-glow"
              >
                <motion.span
                  className="text-primary-glow"
                  animate={{ rotate: [0, -12, 12, -8, 0], scale: [1, 1.15, 1] }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    repeatDelay: 2.2,
                    ease: "easeInOut",
                  }}
                >
                  <WhatsappIcon className="size-5" />
                </motion.span>
                {contact.whatsappCta}
              </motion.a>
            </div>
            <p className="mt-6 font-mono text-xs tracking-[0.15em] text-muted-foreground">
              {profile.whatsapp}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
