"use client";

import { motion } from "framer-motion";

const clients = [
  "Midnight Studios",
  "Neon Atlas",
  "Obsidian Fragrance",
  "Vanta Records",
  "Apex Electric",
  "Parallel Creators"
];

export function Clients() {
  return (
    <section
      id="clients"
      className="relative section-padding py-16 sm:py-20 bg-black border-y border-white/5"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-white/40">
              Selected Collaborations
            </h2>
            <p className="mt-2 text-sm text-white/60">
              Trusted by brands, labels, and creators who care about how they look.
            </p>
          </div>
          <p className="hidden text-[11px] uppercase tracking-[0.24em] text-white/30 md:block">
            Names available upon request
          </p>
        </div>

        <div className="overflow-hidden">
          <motion.div
            initial={{ x: 0 }}
            whileInView={{ x: "-50%" }}
            viewport={{ once: true }}
            transition={{ duration: 35, ease: "linear" }}
            className="flex min-w-max gap-10 text-sm text-white/60"
          >
            {[...clients, ...clients].map((client, index) => (
              <div
                key={`${client}-${index}`}
                className="flex items-center gap-3 text-xs uppercase tracking-[0.26em]"
              >
                <span className="h-px w-6 bg-gradient-to-r from-accent.blue/40 via-white/60 to-accent.purple/50" />
                <span>{client}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

