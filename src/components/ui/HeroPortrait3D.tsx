"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { MOTION_EASE } from "@/lib/motion";

interface HeroPortrait3DProps {
  alt: string;
  roleLabel?: string;
}

const SPRING_BACK = {
  stiffness: 95,
  damping: 26,
  mass: 0.9,
};

const SPRING_SUBJECT = {
  stiffness: 140,
  damping: 24,
  mass: 0.7,
};

export function HeroPortrait3D({ alt }: HeroPortrait3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  // Lapisan cahaya latar bergerak lebih lambat & berlawanan arah kursor
  const backX = useSpring(useTransform(pointerX, [-1, 1], [22, -22]), SPRING_BACK);
  const backY = useSpring(useTransform(pointerY, [-1, 1], [16, -16]), SPRING_BACK);

  // Subjek foto bergerak sangat halus searah kursor untuk menciptakan kedalaman spasial
  const subjectX = useSpring(useTransform(pointerX, [-1, 1], [-8, 8]), SPRING_SUBJECT);
  const subjectY = useSpring(useTransform(pointerY, [-1, 1], [-5, 5]), SPRING_SUBJECT);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const interactive = canHover && !prefersReducedMotion;

  useEffect(() => {
    if (!interactive) {
      pointerX.set(0);
      pointerY.set(0);
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (window.innerWidth === 0 || window.innerHeight === 0) return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointerX.set(nx);
      pointerY.set(ny);
    };

    const handlePointerLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [interactive, pointerX, pointerY]);

  return (
    <div className="relative mx-auto flex h-[340px] w-full max-w-[360px] items-end justify-center select-none sm:h-[420px] sm:max-w-[420px] lg:mr-0 lg:ml-auto lg:h-[490px] lg:max-w-[460px]">
      {/* LAYER 0: Soft Studio Rim Light Bloom (menyala perlahan tepat saat fokus foto mengunci) */}
      <motion.div
        aria-hidden="true"
        style={interactive ? { x: backX, y: backY } : undefined}
        className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
      >
        {/* Cahaya netral di belakang bahu */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.84 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.3, ease: MOTION_EASE }}
          className="h-[240px] w-[240px] translate-y-4 rounded-full bg-foreground/[0.06] blur-[72px] sm:h-[300px] sm:w-[300px]"
        />
        {/* Aksen emerald lembut (bloom menyusul) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.72 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.15, delay: 0.48, ease: MOTION_EASE }}
          className="absolute h-[190px] w-[190px] -translate-y-4 rounded-full bg-accent/14 blur-[88px] sm:h-[250px] sm:w-[250px]"
        />
      </motion.div>

      {/* LAYER 1: Cutout Portrait dengan Alpha Mask Statis + Studio Rack-Focus */}
      <motion.div
        style={interactive ? { x: subjectX, y: subjectY } : undefined}
        className="relative z-10 h-full w-full will-change-transform"
      >
        {/* Mask ditempatkan di luar layer animasi agar tepi bawah tetap memudar mulus saat foto naik */}
        <div
          className="relative h-full w-full"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 60%, rgba(0,0,0,0.45) 82%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 60%, rgba(0,0,0,0.45) 82%, transparent 100%)",
          }}
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : {
                    opacity: 0,
                    y: 16,
                    scale: 1.045,
                    filter: "blur(10px)",
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
            }}
            transition={{
              duration: 0.95,
              delay: 0.12,
              ease: MOTION_EASE,
            }}
            className="relative h-full w-full origin-bottom will-change-[transform,opacity,filter]"
          >
            <Image
              src="/images/foto-ilham.png"
              alt={alt}
              fill
              priority
              sizes="(max-width: 640px) 360px, (max-width: 1024px) 420px, 460px"
              className="origin-bottom scale-[1.08] object-contain object-bottom contrast-[1.03] saturate-[0.94] drop-shadow-[0_24px_38px_rgba(0,0,0,0.45)]"
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}