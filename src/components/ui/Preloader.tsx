"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { MOTION_EASE, preloaderVariants } from "@/lib/motion";
import { subscribeSceneReady } from "@/lib/useSceneState";

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const startTime = performance.now();
    const minDisplayMs = 450;
    const maxWaitMs = 1450;
    let hideTimer: number | undefined;

    const scheduleHide = () => {
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, minDisplayMs - elapsed);
      hideTimer = window.setTimeout(() => {
        setVisible(false);
      }, remaining);
    };

    const unsubscribe = subscribeSceneReady((ready) => {
      if (ready) {
        scheduleHide();
      }
    });

    // Batas aman maksimal 1.45 dtk agar halaman tidak pernah tertahan
    const fallbackTimer = window.setTimeout(() => {
      setVisible(false);
    }, maxWaitMs);

    return () => {
      unsubscribe();
      if (hideTimer) window.clearTimeout(hideTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="portfolio-preloader"
          variants={preloaderVariants}
          initial="visible"
          animate="visible"
          exit="exit"
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          <div className="flex flex-col items-center gap-4 px-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: MOTION_EASE }}
              className="flex items-baseline gap-1 font-display text-3xl font-bold tracking-tight text-foreground"
            >
              <span>IK</span>
              <span className="text-accent">.</span>
            </motion.div>

            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-border">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, ease: MOTION_EASE }}
                style={{ transformOrigin: "left center" }}
                className="h-full w-full bg-accent"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase"
            >
              SYS.INIT // 3D.ENV
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}