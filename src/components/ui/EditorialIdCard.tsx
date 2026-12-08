"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import type { PointerEvent } from "react";
import { useEffect, useState } from "react";

interface EditorialIdCardProps {
  name: string;
  role: string;
  location: string;
  imageSrc: string;
  imageAlt: string;
  statusLabel?: string;
  educationLabel?: string;
  /** Fine-tuning posisi foto: angka % lebih kecil = foto turun, lebih besar = foto naik */
  imagePosition?: string;
}

const SPARKLINE_BARS = [
  { h: 9, tone: "bg-white/20" },
  { h: 14, tone: "bg-white/30" },
  { h: 12, tone: "bg-white/40" },
  { h: 18, tone: "bg-white/55" },
  { h: 15, tone: "bg-white/70" },
  { h: 22, tone: "bg-accent" },
];

export function EditorialIdCard({
  name,
  role,
  location,
  imageSrc,
  imageAlt,
  statusLabel = "Terbuka untuk Peluang",
  educationLabel,
  imagePosition = "50% 64%",
}: EditorialIdCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [canHover3D, setCanHover3D] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateCapability = () => {
      setCanHover3D(mediaQuery.matches && !prefersReducedMotion);
    };

    updateCapability();
    mediaQuery.addEventListener("change", updateCapability);
    return () => mediaQuery.removeEventListener("change", updateCapability);
  }, [prefersReducedMotion]);

  // Nilai posisi kursor ternormalisasi (-0.5 s.d. 0.5)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  // Koordinat piksel relatif terhadap kartu untuk efek spotlight
  const spotX = useMotionValue(160);
  const spotY = useMotionValue(180);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.7 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);
  const smoothSpotX = useSpring(spotX, { stiffness: 260, damping: 28 });
  const smoothSpotY = useSpring(spotY, { stiffness: 260, damping: 28 });

  // Sudut kemiringan kartu (maksimal ±10 derajat agar tetap elegan & tidak pusing)
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  // Pergeseran halus lanyard agar terasa terpisah kedalaman ruangnya
  const lanyardShiftX = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const lanyardShiftY = useTransform(smoothY, [-0.5, 0.5], [-2, 3]);

  const spotlightBg = useMotionTemplate`radial-gradient(240px circle at ${smoothSpotX}px ${smoothSpotY}px, rgba(52, 211, 153, 0.14), transparent 72%)`;

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!canHover3D) return;

    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const relX = event.clientX - rect.left;
    const relY = event.clientY - rect.top;

    pointerX.set(relX / rect.width - 0.5);
    pointerY.set(relY / rect.height - 0.5);
    spotX.set(relX);
    spotY.set(relY);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <figure
      aria-label={`Kartu identitas ${name}`}
      className="group mx-auto flex w-full max-w-[320px] flex-col items-center select-none"
      style={{ perspective: 1000 }}
    >
      {/* Tali Lanyard + Ring D + Clip Logam (Matte Dark Metallic) */}
      <motion.div
        aria-hidden="true"
        style={
          canHover3D
            ? { x: lanyardShiftX, y: lanyardShiftY }
            : undefined
        }
        className="pointer-events-none relative z-20 flex flex-col items-center"
      >
        <div className="h-4.5 w-9 rounded-b-sm border-x border-white/[0.06] bg-gradient-to-b from-[#0C0F0E] to-[#171B1A] shadow-inner" />
        <div className="-mt-0.5 flex h-5 w-9 items-center justify-center rounded-b-full border-[2.5px] border-[#3F4846] bg-gradient-to-b from-[#2A312F]/40 to-transparent shadow-xs" />
        <div className="-mt-1 flex flex-col items-center">
          <div className="h-2 w-3.5 rounded-t-sm border-x border-t border-[#4B5553]/80 bg-gradient-to-r from-[#1E2423] via-[#3A4341] to-[#1E2423]" />
          <div className="h-3.5 w-2 rounded-b-xs border-x border-b border-[#3F4846]/80 bg-gradient-to-b from-[#333B39] to-[#1A1F1E]" />
        </div>
      </motion.div>

      {/* Badan Kartu ID Badge 3D */}
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          canHover3D
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        whileHover={canHover3D ? { scale: 1.015 } : undefined}
        className="relative -mt-2 flex aspect-[4/5] w-full flex-col overflow-hidden rounded-[22px] border border-white/12 bg-[#111514] text-[#F8FAFC] shadow-lg transition-shadow duration-300 hover:border-accent/40 hover:shadow-[0_22px_45px_-15px_rgba(0,0,0,0.65)] will-change-transform"
      >
        {/* Spotlight cahaya mengikuti kursor */}
        {canHover3D && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            className="pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}

        {/* ZONA ATAS: Header Safe Zone + Stage Foto */}
        <div className="relative flex-1 overflow-hidden bg-gradient-to-b from-[#0E1412] via-[#111715] to-[#0B0E0D]">
          {/* Ambient glow kanan atas + rim-light halus di belakang subjek */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-accent/15 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_62%,rgba(52,211,153,0.10),transparent_62%)]"
          />

          {/* Foto Profil — tanpa scale paksa agar headroom di bawah slot selalu bersih */}
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 85vw, (max-width: 1024px) 40vw, 320px"
            style={{ objectPosition: imagePosition }}
            className="origin-bottom object-cover contrast-105 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />

          {/* Vignette atas & gradasi lembut di pertemuan lengan dengan panel bawah */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0B0E0D]/80 via-[#0B0E0D]/25 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0B0E0D] via-[#0B0E0D]/50 to-transparent"
          />

          {/* Header 3 Kolom Simetris: Monogram | Slot Lanyard Horizontal | Kode ID */}
          <div
            style={canHover3D ? { transform: "translateZ(18px)" } : undefined}
            className="pointer-events-none relative z-20 grid grid-cols-[1fr_auto_1fr] items-start px-4.5 pt-3.5"
          >
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-accent/55 bg-[#0B0E0D]/75 font-mono text-xs font-bold tracking-tighter text-accent backdrop-blur-[2px]">
              IK
            </div>

            {/* Slot Lanyard Kapsul di Tepi Atas (hemat ruang & selaras dengan klip) */}
            <div
              aria-hidden="true"
              className="mt-0.5 flex h-2.5 w-9 items-center justify-center rounded-full border border-white/20 bg-[#070A09]/95 shadow-inner"
            >
              <span className="h-1 w-6 rounded-full bg-background/90" />
            </div>

            <div className="text-right font-mono leading-none">
              <span className="block text-[11px] font-bold tracking-[0.16em] text-accent uppercase">
                ID // 001
              </span>
              <span className="mt-1 block text-[9px] tracking-[0.18em] text-[#F8FAFC]/75 uppercase">
                PORTFOLIO
              </span>
            </div>
          </div>
        </div>

        {/* ZONA BAWAH: Panel Info Menempel Presisi ke Dasar Kartu */}
        <div
          style={canHover3D ? { transform: "translateZ(24px)" } : undefined}
          className="relative z-20 shrink-0 border-t border-white/10 bg-[#0B0E0D] px-4.5 pt-3 pb-4"
        >
          {/* Garis aksen halus di sudut kiri atas panel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-4.5 h-px w-12 bg-gradient-to-r from-accent/70 to-transparent"
          />

          {/* Indikator Status Aktif (Compact) */}
          {statusLabel && (
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-2 py-0.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              <span className="font-mono text-[9px] font-medium tracking-[0.12em] text-accent uppercase">
                {statusLabel}
              </span>
            </div>
          )}

          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-lg leading-tight font-bold tracking-tight text-[#F8FAFC]">
                {name}
              </h3>
              <p className="mt-0.5 font-mono text-[11px] leading-snug font-medium text-accent">
                {role}
              </p>
              <p className="mt-1.5 font-mono text-[10px] tracking-[0.1em] text-[#9CA3AF] uppercase">
                {educationLabel ? `${location} · ${educationLabel}` : location}
              </p>
            </div>

            {/* Sparkline Data Kecil di Sudut Kanan Bawah */}
            <div
              aria-hidden="true"
              className="flex shrink-0 items-end gap-[3px] pb-0.5"
            >
              {SPARKLINE_BARS.map((bar, idx) => (
                <span
                  key={idx}
                  style={{ height: `${bar.h}px` }}
                  className={`w-[3px] rounded-[1px] ${bar.tone}`}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </figure>
  );
}