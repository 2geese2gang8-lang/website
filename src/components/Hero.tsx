"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden section-padding"
    >
      <div className="absolute inset-0 cinematic-gradient" />

      <motion.div
        initial={{ opacity: 0, scale: 1.08, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(15,23,42,0.9),transparent_60%),radial-gradient(circle_at_90%_0%,rgba(30,64,175,0.65),transparent_60%)] opacity-70 mix-blend-screen"
      />

      <div className="relative z-10 flex w-full max-w-6xl flex-col items-start gap-10 pb-24 pt-28">
        <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-black/40 px-4 py-1.5 text-[11px] font-medium tracking-[0.28em] uppercase text-white/65 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-purple shadow-[0_0_15px_rgba(168,85,247,0.9)]" />
          Cinematic Video Editor
          <span className="text-white/30">•</span>
          Available for select collaborations
        </div>

        <div className="grid w-full gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] items-end">
          <div className="space-y-8">
            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 1, ease: [0.23, 1, 0.32, 1] }}
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-[0.9] font-display"
            >
              MIKE
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-accent-purple to-accent-blue">
                THE EDITOR
              </span>
            </motion.h1>

            <motion.p
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 1, ease: [0.23, 1, 0.32, 1] }}
              className="max-w-xl text-sm sm:text-base text-white/70 leading-relaxed"
            >
              I turn raw footage into precise, emotionally-driven stories for brands,
              creators, and artists who refuse to look ordinary.
            </motion.p>

            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.55, duration: 1, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-wrap items-center gap-6"
            >
              <a href="#work" className="btn-primary">
                Watch My Work
              </a>
              <div className="flex items-center gap-3 text-xs text-white/50">
                <div className="h-10 w-10 rounded-full border border-white/10 bg-black/40 flex items-center justify-center">
                  <span className="h-5 w-5 rounded-full border border-white/15 border-t-transparent animate-spin-slow" />
                </div>
                <div className="space-y-0.5 text-[11px] uppercase tracking-[0.24em]">
                  <p className="text-white/50">Cutting for impact</p>
                  <p className="text-white/30">Not for algorithms</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
            className="relative aspect-[4/5] w-full max-w-md justify-self-end overflow-hidden rounded-3xl border border-white/10 bg-black/60 shadow-[0_0_80px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(56,189,248,0.5),transparent_55%),radial-gradient(circle_at_85%_100%,rgba(168,85,247,0.7),transparent_60%)] opacity-80" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.2),rgba(0,0,0,0.9))]" />

            <div className="absolute inset-10 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.24em] text-white/60">
                <span>Frame by Frame</span>
                <span>24.000 fps</span>
              </div>
              <div className="space-y-4">
                <p className="text-xs text-white/70">
                  Selected cuts from commercial, YouTube, and cinematic projects —
                  crafted for mood, rhythm, and emotional payoff.
                </p>
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-white/40">
                  <span>Scroll to explore</span>
                  <span>Reel v.2026</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

