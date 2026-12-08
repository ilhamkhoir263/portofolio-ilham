"use client";

import { useEffect, useState } from "react";

export function useIsDesktop(minWidth = 1024): boolean {
  // Default false agar SSR & render awal mobile selalu ringan dan bebas hydration mismatch
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(min-width: ${minWidth}px)`);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setIsDesktop(mediaQuery.matches && !reducedMotion.matches);
    };

    update();
    mediaQuery.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      mediaQuery.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, [minWidth]);

  return isDesktop;
}