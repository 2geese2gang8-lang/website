"use client";

import { motion } from "framer-motion";

const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "TikTok", href: "https://tiktok.com" },
  { label: "Telegram", href: "https://telegram.org" }
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative section-padding py-20 sm:py-24 lg:py-28 bg-background"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-start gap-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          className="space-y-4"
        >
          <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-white/40">
            Contact
          </h2>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold">
            Ready when the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple">
              brief deserves cinema
            </span>
            .
          </p>
          <p className="max-w-xl text-sm text-white/65">
            Share a link to your footage, brand, or script. I&apos;ll reply with a
            clear plan, timeline, and how we can make it feel elevated.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.1, duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between w-full"
        >
          <a
            href="mailto:hello@miketheeditor.com"
            className="btn-primary text-xs sm:text-[11px]"
          >
            Let&apos;s Work
          </a>
          <div className="flex flex-wrap gap-4 text-xs text-white/60">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 tracking-[0.2em] uppercase hover:border-accent-purple/50 hover:bg-accent-purple/10 transition-colors"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent-blue" />
                {social.label}
              </a>
            ))}
          </div>
        </motion.div>

        <div className="mt-4 flex w-full items-center justify-between border-t border-white/5 pt-6 text-[11px] uppercase tracking-[0.26em] text-white/30">
          <span>© {new Date().getFullYear()} Mike The Editor</span>
          <span>Cut on Frame • Color on Feel</span>
        </div>
      </div>
    </section>
  );
}

