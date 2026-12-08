"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { MOTION_EASE } from "@/lib/motion";

interface MotionProviderProps {
  children: ReactNode;
}

export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.6, ease: MOTION_EASE }}
    >
      {children}
    </MotionConfig>
  );
}