"use client";

import type Lenis from "lenis";
import { useEffect, type ReactNode } from "react";
import {
  setScenePointer,
  updateSceneScrollFromDOM,
} from "@/lib/useSceneState";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
- Satu sumber kebenaran untuk scroll & pointer seluruh aplikasi:
- - Di desktop: menyinkronkan Lenis -> GSAP ScrollTrigger -> sceneState (R3F).
- - Di mobile / reduced-motion: memakai native scroll 60fps -> sceneState (R3F).
- - Membaca pointer langsung dari window agar <Canvas> tetap pointer-events: none.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const isSmallScreen = window.innerWidth < 768;

    // 1. Inisialisasi posisi scroll awal
    updateSceneScrollFromDOM();

    // 2. Listener pointer & sentuhan global di window (bukan di canvas)
    const handlePointerMove = (event: PointerEvent) => {
      if (prefersReducedMotion) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -(event.clientY / window.innerHeight) * 2 + 1;
      setScenePointer(nx, ny, true);
    };

    const handlePointerLeave = () => {
      setScenePointer(0, 0, false);
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (prefersReducedMotion || event.touches.length === 0) return;
      const touch = event.touches[0];
      const nx = (touch.clientX / window.innerWidth) * 2 - 1;
      const ny = -(touch.clientY / window.innerHeight) * 2 + 1;
      setScenePointer(nx, ny, true);
    };

    const handleTouchEnd = () => {
      setScenePointer(0, 0, false);
    };

    const handleNativeScroll = () => {
      updateSceneScrollFromDOM();
    };

    const handleResize = () => {
      updateSceneScrollFromDOM();
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    // Jika reduced motion atau perangkat touch/mobile: gunakan native scroll tanpa Lenis
    if (prefersReducedMotion || isCoarsePointer || isSmallScreen) {
      window.addEventListener("scroll", handleNativeScroll, { passive: true });

      return () => {
        window.removeEventListener("scroll", handleNativeScroll);
        window.removeEventListener("pointermove", handlePointerMove);
        document.removeEventListener("mouseleave", handlePointerLeave);
        window.removeEventListener("touchmove", handleTouchMove);
        window.removeEventListener("touchend", handleTouchEnd);
        window.removeEventListener("resize", handleResize);
      };
    }

    // 3. Desktop: Lenis + Sinkronisasi GSAP ScrollTrigger + sceneState
    let rafId = 0;
    let isCancelled = false;
    let lenisInstance: Lenis | null = null;

    async function initDesktopScroll() {
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] =
        await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

      if (isCancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const instance = new Lenis({
        duration: 1.05,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 0.95,
      });

      lenisInstance = instance;

      // Setiap tick scroll dari Lenis langsung memperbarui ScrollTrigger dan pose 3D
      instance.on("scroll", ({ scroll }) => {
        updateSceneScrollFromDOM(scroll);
        ScrollTrigger.update();
      });

      const raf = (time: number) => {
        if (isCancelled) return;
        instance.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };

      rafId = window.requestAnimationFrame(raf);
    }

    void initDesktopScroll();

    return () => {
      isCancelled = true;
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("resize", handleResize);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      if (lenisInstance) {
        lenisInstance.destroy();
        lenisInstance = null;
      }
    };
  }, []);

  return <>{children}</>;
}