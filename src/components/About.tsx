"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section
      id="about"
      className="relative section-padding py-20 sm:py-24 lg:py-28 bg-background"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(56,189,248,0.16),transparent_55%),radial-gradient(circle_at_100%_0%,rgba(168,85,247,0.26),transparent_55%)] opacity-60" />
      <div className="relative mx-auto flex max-w-5xl flex-col gap-10 lg:flex-row lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          className="space-y-4"
        >
          <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-white/40">
            About
          </h2>
          <p className="text-2xl sm:text-3xl lg:text-[2rem] font-medium leading-snug text-white max-w-xl">
            I don&apos;t just edit videos. I{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-blue">
              engineer emotion, rhythm, and impact
            </span>{" "}
            for brands and creators who want their visuals to feel like cinema.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.1, duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          className="glass relative mt-4 max-w-md rounded-3xl p-6 sm:p-7 lg:ml-auto"
        >
          <div className="absolute -top-8 right-6 h-16 w-16 rounded-2xl bg-gradient-to-tr from-accent-blue/60 to-accent-purple shadow-[0_0_35px_rgba(56,189,248,0.8)] blur-sm" />
          <div className="relative space-y-4 text-sm text-white/70">
            <p>
              Every frame, cut, and transition is designed to guide attention,
              amplify narrative, and make your brand feel expensive.
            </p>
            <p>
              From commercial spots to YouTube channels and cinematic shorts, I
              build edits that look premium today and still feel sharp a year from
              now.
            </p>
            <p className="text-xs text-white/40 uppercase tracking-[0.24em]">
              Based in • Available worldwide
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

