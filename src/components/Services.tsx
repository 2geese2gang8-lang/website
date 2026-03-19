"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Video Editing",
    description:
      "Narrative-driven edits for commercials, campaigns, YouTube, and short-form.",
    detail: "Precision pacing, story structure, and cuts that stay in your head."
  },
  {
    title: "Color Grading",
    description: "Cinematic color pipelines that make your footage feel expensive.",
    detail: "From clean commercial to moody film, always calibrated, never generic."
  },
  {
    title: "Motion Graphics",
    description: "Title design, kinetic type, and subtle motion accents.",
    detail: "Graphic language that supports story instead of distracting from it."
  },
  {
    title: "Content for Social",
    description: "Vertical-first edits optimized for attention, not just algorithms.",
    detail: "Hooks, loops, and pacing crafted for Instagram, TikTok, and beyond."
  }
];

export function Services() {
  return (
    <section
      id="services"
      className="relative section-padding py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-black via-background to-black"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-white/40">
              Services
            </h2>
            <p className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold max-w-xl">
              Everything you need to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple">
                make your visuals unforgettable
              </span>
              .
            </p>
          </div>
          <p className="max-w-md text-sm text-white/60">
            I collaborate closely with brands, agencies, and creators from raw brief
            to final export. One point of contact. No assembly line edits.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                delay: index * 0.08,
                duration: 0.7,
                ease: [0.23, 1, 0.32, 1]
              }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 via-black/70 to-black/95 p-6 sm:p-7 shadow-[0_24px_80px_rgba(0,0,0,0.95)]"
            >
              <div className="pointer-events-none absolute -inset-px opacity-40 blur-xl">
                <div className="h-full w-full bg-[radial-gradient(circle_at_0%_0%,rgba(56,189,248,0.4),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(168,85,247,0.6),transparent_55%)]" />
              </div>
              <div className="relative space-y-3">
                <h3 className="text-lg font-semibold">{service.title}</h3>
                <p className="text-sm text-white/70">{service.description}</p>
                <p className="text-xs text-white/45">{service.detail}</p>
              </div>
              <div className="relative mt-5 flex items-center justify-between text-[11px] uppercase tracking-[0.26em] text-white/35">
                <span>Premium craft</span>
                <span>Limited bookings</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

