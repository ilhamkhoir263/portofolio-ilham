"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const SceneRoot = dynamic(
  () => import("@/components/three/SceneRoot").then((mod) => mod.SceneRoot),
  {
    ssr: false,
    loading: () => null,
  }
);

const DESKTOP_BREAKPOINT_QUERY = "(min-width: 1024px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function SceneCanvasLoader() {
  const [shouldRender3D, setShouldRender3D] = useState(false);

  useEffect(() => {
    const desktopQuery = window.matchMedia(DESKTOP_BREAKPOINT_QUERY);
    const motionQuery = window.matchMedia(REDUCED_MOTION_QUERY);

    const update = () => {
      setShouldRender3D(desktopQuery.matches && !motionQuery.matches);
    };

    update();
    desktopQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);

    return () => {
      desktopQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  if (!shouldRender3D) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-24 left-1/2 h-[340px] w-[340px] -translate-x-1/2 rounded-full bg-accent/12 blur-[110px]" />
        <div className="absolute right-[-15%] bottom-[15%] h-[280px] w-[280px] rounded-full bg-accent/[0.07] blur-[120px]" />
      </div>
    );
  }

  return <SceneRoot />;
}