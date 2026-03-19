"use client";

import { useEffect, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";

type LightboxVideo =
  | { type: "youtube"; id: string }
  | { type: "vimeo"; id: string }
  | { type: "mp4"; src: string };

function getEmbedSrc(video: LightboxVideo) {
  if (video.type === "youtube") {
    const params = new URLSearchParams({
      autoplay: "1",
      mute: "0",
      controls: "1",
      rel: "0",
      modestbranding: "1",
      playsinline: "1"
    });
    return `https://www.youtube-nocookie.com/embed/${video.id}?${params.toString()}`;
  }
  if (video.type === "vimeo") {
    const params = new URLSearchParams({
      autoplay: "1",
      muted: "0",
      title: "0",
      byline: "0",
      portrait: "0"
    });
    return `https://player.vimeo.com/video/${video.id}?${params.toString()}`;
  }
  return video.src;
}

export function Lightbox({
  isOpen,
  title,
  subtitle,
  video,
  onClose
}: {
  isOpen: boolean;
  title: string;
  subtitle?: string;
  video: LightboxVideo;
  onClose: () => void;
}) {
  const embedSrc = useMemo(() => getEmbedSrc(video), [video]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute inset-0 cursor-pointer bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-black/80 shadow-[0_40px_140px_rgba(0,0,0,0.95)]"
          >
            <div className="pointer-events-none absolute -inset-px opacity-60 blur-2xl">
              <div className="h-full w-full bg-[radial-gradient(circle_at_0%_0%,rgba(56,189,248,0.35),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(168,85,247,0.55),transparent_55%)]" />
            </div>

            <div className="relative flex items-start justify-between gap-6 px-5 py-4 sm:px-7 sm:py-5 border-b border-white/10 bg-black/40 backdrop-blur-xl">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.3em] text-white/45">
                  Now playing
                </p>
                <h3 className="mt-1 truncate text-sm sm:text-base font-semibold text-white">
                  {title}
                </h3>
                {subtitle && (
                  <p className="mt-1 text-xs text-white/55">{subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70 hover:bg-white/10 hover:text-white transition-colors"
              >
                Close
              </button>
            </div>

            <div className="relative bg-black">
              <div className="aspect-video w-full">
                {video.type === "mp4" ? (
                  <video
                    src={embedSrc}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full"
                  />
                ) : (
                  <iframe
                    className="h-full w-full"
                    src={embedSrc}
                    title={title}
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            </div>

            <div className="relative flex items-center justify-between gap-4 px-5 py-4 sm:px-7 text-[11px] uppercase tracking-[0.26em] text-white/35">
              <span>ESC to close</span>
              <span className="text-white/25">Fullscreen ready</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

