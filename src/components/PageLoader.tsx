"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function PageLoader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setIsVisible(false), 1900);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.6, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
              className="relative h-16 w-16 rounded-2xl bg-gradient-to-tr from-accent.blue to-accent.purple shadow-[0_0_60px_rgba(59,130,246,0.9)]"
            >
              <motion.div
                className="absolute inset-2 rounded-xl border border-white/20"
                initial={{ opacity: 0, rotate: -10 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ delay: 0.2, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              />
              <motion.div
                className="absolute inset-4 flex items-center justify-center text-[10px] font-semibold tracking-[0.24em] uppercase text-white/80"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              >
                Mike
              </motion.div>
            </motion.div>
            <div className="space-y-2 text-center">
              <p className="text-[11px] uppercase tracking-[0.3em] text-white/50">
                Assembling timeline
              </p>
              <div className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 1.4, ease: [0.45, 0, 0.55, 1] }}
                  className="h-full w-full bg-gradient-to-r from-accent.blue via-white to-accent.purple"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

