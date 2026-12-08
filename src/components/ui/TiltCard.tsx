"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  dataProjectCard?: boolean;
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 6,
  dataProjectCard = false,
}: TiltCardProps) {
  const outerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    const glare = glareRef.current;

    if (!outer || !inner) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const canHoverFine = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    // Mode Desktop: Tilt 3D mengikuti kursor + sorotan cahaya (glare)
    if (canHoverFine) {
      let targetRx = 0;
      let targetRy = 0;
      let currentRx = 0;
      let currentRy = 0;
      let glareX = 50;
      let glareY = 50;
      let isHovered = false;
      let rafId = 0;

      const animate = () => {
        currentRx += (targetRx - currentRx) * 0.14;
        currentRy += (targetRy - currentRy) * 0.14;

        inner.style.transform = `perspective(1000px) rotateX(${currentRx.toFixed(3)}deg) rotateY(${currentRy.toFixed(3)}deg)`;

        if (glare) {
          glare.style.opacity = isHovered ? "1" : "0";
          glare.style.background = `radial-gradient(circle 320px at ${glareX.toFixed(1)}% ${glareY.toFixed(1)}%, rgba(52, 211, 153, 0.14), transparent 70%)`;
        }

        if (
          isHovered ||
          Math.abs(targetRx - currentRx) > 0.02 ||
          Math.abs(targetRy - currentRy) > 0.02
        ) {
          rafId = window.requestAnimationFrame(animate);
        } else {
          inner.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
          rafId = 0;
        }
      };

      const startLoop = () => {
        if (!rafId) {
          rafId = window.requestAnimationFrame(animate);
        }
      };

      const handlePointerMove = (event: PointerEvent) => {
        const rect = outer.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const normX = (event.clientX - rect.left) / rect.width;
        const normY = (event.clientY - rect.top) / rect.height;

        targetRy = (normX - 0.5) * 2 * maxTilt;
        targetRx = -(normY - 0.5) * 2 * maxTilt;
        glareX = Math.max(0, Math.min(100, normX * 100));
        glareY = Math.max(0, Math.min(100, normY * 100));
        isHovered = true;
        startLoop();
      };

      const handlePointerLeave = () => {
        isHovered = false;
        targetRx = 0;
        targetRy = 0;
        startLoop();
      };

      outer.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      outer.addEventListener("pointerleave", handlePointerLeave);

      return () => {
        outer.removeEventListener("pointermove", handlePointerMove);
        outer.removeEventListener("pointerleave", handlePointerLeave);
        if (rafId) {
          window.cancelAnimationFrame(rafId);
        }
      };
    }

    // Mode Mobile / Touch: Tilt gyroscope pasif sangat ringan (jika didukung browser)
    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.beta === null || event.gamma === null) return;
      const clampedGamma = Math.max(-20, Math.min(20, event.gamma));
      const clampedBeta = Math.max(15, Math.min(65, event.beta)) - 40;
      const ry = (clampedGamma / 20) * 2.5;
      const rx = -(clampedBeta / 25) * 2.5;
      inner.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    };

    window.addEventListener("deviceorientation", handleOrientation, {
      passive: true,
    });

    return () => {
      window.removeEventListener("deviceorientation", handleOrientation);
    };
  }, [maxTilt]);

  return (
    <article
      ref={outerRef}
      {...(dataProjectCard ? { "data-project-card": "" } : {})}
      className="group transition-transform duration-200 active:scale-[0.99]"
    >
      <div
        ref={innerRef}
        className={`relative rounded-2xl border border-border bg-surface transition-colors duration-300 will-change-transform md:hover:border-accent/55 ${className}`}
      >
        {/* Lapisan sorotan cahaya (glare) khusus desktop */}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-2xl opacity-0 transition-opacity duration-300"
        />
        <div className="relative z-20">{children}</div>
      </div>
    </article>
  );
}