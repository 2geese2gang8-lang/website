"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lightbox } from "@/components/Lightbox";

type Category = "All" | "Commercial" | "YouTube" | "Reels" | "Cinematic";

const categories: Category[] = ["All", "Commercial", "YouTube", "Reels", "Cinematic"];

const projects = [
  {
    id: "ad-01",
    title: "Obsidian Fragrance Launch",
    category: "Commercial" as const,
    tag: "Luxury Commercial",
    length: "00:42",
    video: { type: "youtube" as const, id: "dQw4w9WgXcQ" }
  },
  {
    id: "yt-01",
    title: "Creator Documentary Cut",
    category: "YouTube" as const,
    tag: "Long-form Story",
    length: "12:08",
    video: { type: "vimeo" as const, id: "76979871" }
  },
  {
    id: "reel-01",
    title: "Neon City Reel",
    category: "Reels" as const,
    tag: "Vertical Edit",
    length: "00:18",
    video: { type: "youtube" as const, id: "M7lc1UVf-VE" }
  },
  {
    id: "cin-01",
    title: "Midnight Motions",
    category: "Cinematic" as const,
    tag: "Short Film",
    length: "03:21",
    video: { type: "vimeo" as const, id: "22439234" }
  },
  {
    id: "ad-02",
    title: "Electric Drive Campaign",
    category: "Commercial" as const,
    tag: "Automotive",
    length: "00:36",
    video: { type: "youtube" as const, id: "ysz5S6PUM-U" }
  },
  {
    id: "yt-02",
    title: "Channel Rebrand Trailer",
    category: "YouTube" as const,
    tag: "Channel Trailer",
    length: "01:05",
    video: { type: "youtube" as const, id: "ScMzIvxBSi4" }
  },
  {
    id: "short-01",
    title: "YouTube Short — Cut",
    category: "Reels" as const,
    tag: "Short-form",
    length: "00:??",
    video: { type: "youtube" as const, id: "7ElVLKFqoQo" }
  }
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const activeProject =
    activeProjectId == null ? null : projects.find((p) => p.id === activeProjectId) ?? null;

  return (
    <section
      id="work"
      className="relative section-padding py-24 sm:py-28 lg:py-32 bg-gradient-to-b from-background to-black"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-white/40">
              Portfolio
            </h2>
            <p className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold">
              Edits designed to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent.blue to-accent.purple">
                be felt
              </span>
              , not just watched.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/50 p-1 text-[11px] uppercase tracking-[0.24em]">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-full px-4 py-1.5 transition-colors ${
                    isActive ? "text-black" : "text-white/55 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-filter-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-accent.blue to-accent.purple shadow-[0_0_35px_rgba(56,189,248,0.6)]"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          transition={{ layout: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-black/80 shadow-[0_22px_80px_rgba(0,0,0,0.9)]"
              >
                <button
                  type="button"
                  onClick={() => setActiveProjectId(project.id)}
                  className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent.blue/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black/60 rounded-2xl"
                  aria-label={`Open ${project.title}`}
                >
                  <div className="relative aspect-video overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(56,189,248,0.35),transparent_55%),radial-gradient(circle_at_90%_100%,rgba(168,85,247,0.7),transparent_55%)] transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(0,0,0,0.5),transparent_60%),linear-gradient(to_bottom,rgba(0,0,0,0.3),rgba(0,0,0,0.9))]" />
                  <motion.div
                    initial={{ opacity: 0.1 }}
                    whileHover={{ opacity: 0.35 }}
                    className="absolute inset-0 bg-[url('https://images.pexels.com/photos/6898859/pexels-photo-6898859.jpeg?auto=compress&cs=tinysrgb&w=1200')] bg-cover bg-center mix-blend-screen"
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black/70 ring-2 ring-white/40 backdrop-blur-md">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-accent.blue to-accent.purple flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.9)]">
                        <span className="ml-0.5 text-xs font-semibold">▶</span>
                      </div>
                    </div>
                  </motion.div>
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 pb-3 text-[11px] uppercase tracking-[0.26em] text-white/60">
                    <span>{project.tag}</span>
                    <span>{project.length}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 px-4 pb-4 pt-3">
                  <div>
                    <h3 className="text-sm font-medium text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.26em] text-white/40">
                      {project.category}
                    </p>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.24em] text-white/40">
                    View
                  </span>
                </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {activeProject && (
        <Lightbox
          isOpen={true}
          title={activeProject.title}
          subtitle={`${activeProject.tag} • ${activeProject.category} • ${activeProject.length}`}
          video={activeProject.video}
          onClose={() => setActiveProjectId(null)}
        />
      )}
    </section>
  );
}

