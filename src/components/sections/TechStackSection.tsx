"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Code2,
  Database,
  Server,
  Terminal,
  Wrench,
} from "lucide-react";
import { useState } from "react";
import type { PortfolioContent, SkillRoleFilter } from "@/data/portfolio";
import {
  cardItemVariants,
  sectionRevealVariants,
  staggerGridVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

interface TechStackSectionProps {
  content: PortfolioContent;
}

function getCategoryIcon(id: string) {
  switch (id) {
    case "backend":
      return Terminal;
    case "frontend":
      return Code2;
    case "database":
      return Database;
    case "data-analytics":
      return BarChart3;
    case "infrastructure":
      return Server;
    default:
      return Wrench;
  }
}

export function TechStackSection({ content }: TechStackSectionProps) {
  const { skills, ui } = content;
  const sectionMeta = ui.sections.skills;
  const prefersReducedMotion = useReducedMotion();
  const [activeRole, setActiveRole] = useState<SkillRoleFilter>("all");

  const roleFilters: { value: SkillRoleFilter; label: string }[] = [
    { value: "all", label: sectionMeta.filters.all },
    { value: "fullstack", label: sectionMeta.filters.fullstack },
    { value: "backend", label: sectionMeta.filters.backend },
    { value: "data-analytics", label: sectionMeta.filters.dataAnalytics },
  ];

  const isFiltered = activeRole !== "all";
  const matchedCount = isFiltered
    ? skills.filter((cat) => cat.roles.includes(activeRole)).length
    : skills.length;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 border-t border-border bg-surface/35 py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* KOLOM KIRI: Sticky Editorial Header & Role Spotlight Controls */}
          <motion.aside
            variants={sectionRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="rounded-2xl border border-border/70 bg-background/85 p-5 backdrop-blur-md sm:p-6 lg:sticky lg:top-28 lg:col-span-4 lg:self-start"
          >
            <div className="space-y-3">
              <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
                {sectionMeta.code}
              </p>
              <h2
                id="skills-heading"
                className="text-fluid-h2 font-display leading-tight font-bold text-foreground"
              >
                {sectionMeta.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                {sectionMeta.subtitle}
              </p>
            </div>

            {/* Pemisah Editorial + Filter Peran */}
            <div className="mt-6 border-t border-border/80 pt-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] tracking-wider text-muted uppercase">
                  {sectionMeta.roleFocusLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-foreground/80">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isFiltered ? "bg-accent" : "bg-muted/60"
                    }`}
                  />
                  {matchedCount}/{skills.length}
                </span>
              </div>

              <div
                role="group"
                aria-label={sectionMeta.roleFocusLabel}
                className="flex flex-wrap gap-2"
              >
                {roleFilters.map((filter) => {
                  const isActive = activeRole === filter.value;

                  return (
                    <button
                      key={filter.value}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveRole(filter.value)}
                      className={`relative inline-flex min-h-[38px] cursor-pointer items-center rounded-xl border px-3.5 py-1.5 font-mono text-xs transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        isActive
                          ? "border-accent font-semibold text-zinc-950"
                          : "border-border bg-surface text-muted hover:border-accent/45 hover:text-foreground"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="tech-role-active-pill"
                          aria-hidden="true"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 380, damping: 32 }
                          }
                          className="absolute inset-0 rounded-[11px] bg-accent shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{filter.label}</span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted">
                {isFiltered
                  ? sectionMeta.roleFocusActiveHint.replace(
                      "{count}",
                      String(matchedCount)
                    )
                  : sectionMeta.roleFocusHint}
              </p>
            </div>
          </motion.aside>

          {/* KOLOM KANAN: Structured Editorial Rows dengan Tactile Elevation */}
          <motion.div
            variants={staggerGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="space-y-3 lg:col-span-8"
          >
            {skills.map((category) => {
              const Icon = getCategoryIcon(category.id);
              const isHighlighted =
                !isFiltered || category.roles.includes(activeRole);
              const isSpotlighted = isFiltered && isHighlighted;
              const isRecessed = isFiltered && !isHighlighted;

              const rowAnimate = prefersReducedMotion
                ? { opacity: isRecessed ? 0.35 : 1 }
                : isSpotlighted
                  ? { y: -4, scale: 1.012, opacity: 1 }
                  : isRecessed
                    ? { y: 0, scale: 0.988, opacity: 0.32 }
                    : { y: 0, scale: 1, opacity: 1 };

              return (
                <motion.div
                  key={category.id}
                  variants={cardItemVariants}
                  className={isSpotlighted ? "relative z-20" : "relative z-10"}
                >
                  <motion.article
                    animate={rowAnimate}
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : isRecessed
                          ? { opacity: 0.72, scale: 0.995 }
                          : { y: isSpotlighted ? -6 : -2 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.15 }
                        : {
                            type: "spring",
                            stiffness: 320,
                            damping: 26,
                            mass: 0.8,
                          }
                    }
                    className={`relative overflow-hidden rounded-2xl border p-5 backdrop-blur-sm transition-[background-color,border-color,box-shadow] duration-300 sm:p-6 ${
                      isSpotlighted
                        ? "border-accent/55 bg-surface-elevated shadow-[0_20px_40px_-16px_rgba(0,0,0,0.65)] ring-1 ring-accent/25"
                        : isRecessed
                          ? "border-border/60 bg-surface/80 shadow-none"
                          : "border-border bg-surface/95 hover:border-accent/45 hover:shadow-[0_12px_26px_-14px_rgba(0,0,0,0.45)]"
                    }`}
                  >
                    {/* Garis aksen vertikal di tepi kiri saat baris disorot */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-y-3 left-0 w-[3px] rounded-r-full bg-accent transition-opacity duration-300 ${
                        isSpotlighted ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    {/* Ambient glow halus dari kiri saat baris timbul */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-accent/[0.08] via-transparent to-transparent transition-opacity duration-300 ${
                        isSpotlighted ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    {/* Grid Internal Baris: Info Kategori (Kiri) + Daftar Teknologi (Kanan) */}
                    <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center sm:gap-6">
                      {/* Zona Info Kategori */}
                      <div className="sm:col-span-5">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300 ${
                              isSpotlighted
                                ? "border-accent/50 bg-accent/12 text-accent"
                                : "border-border bg-surface-elevated text-accent"
                            }`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>

                          <div className="min-w-0">
                            <span
                              className={`block font-mono text-[10px] tracking-[0.14em] uppercase transition-colors duration-300 ${
                                isSpotlighted
                                  ? "font-semibold text-accent"
                                  : "text-muted"
                              }`}
                            >
                              {category.code}
                            </span>
                            <h3 className="font-display text-base leading-snug font-semibold text-foreground sm:text-[17px]">
                              {category.title}
                            </h3>
                          </div>
                        </div>

                        {category.summary && (
                          <p className="mt-2.5 text-xs leading-relaxed text-muted">
                            {category.summary}
                          </p>
                        )}
                      </div>

                      {/* Zona Daftar Chip Teknologi */}
                      <div className="border-t border-border/60 pt-3.5 sm:col-span-7 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                        <ul
                          aria-label={`${sectionMeta.title} — ${category.title}`}
                          className="flex flex-wrap gap-2"
                        >
                          {category.items.map((item) => (
                            <li
                              key={item}
                              className={`rounded-lg border px-3 py-1.5 font-mono text-xs text-foreground/90 transition-colors duration-300 ${
                                isSpotlighted
                                  ? "border-accent/30 bg-background/80 text-foreground"
                                  : "border-border bg-surface-elevated"
                              }`}
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.article>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}