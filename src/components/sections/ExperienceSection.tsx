"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import type { PortfolioContent } from "@/data/portfolio";
import { sectionRevealVariants, VIEWPORT_ONCE } from "@/lib/motion";

interface ExperienceSectionProps {
  content: PortfolioContent;
}

function parsePeriod(period: string): { range: string; note?: string } {
  const match = period.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (!match) return { range: period };
  return { range: match[1].trim(), note: match[2].trim() };
}

export function ExperienceSection({ content }: ExperienceSectionProps) {
  const { experiences, ui } = content;
  const sectionMeta = ui.sections.experience;
  const prefersReducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 border-t border-border bg-surface/25 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Kolom Kiri: Sticky Editorial Header di Desktop */}
          <motion.div
            variants={sectionRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="space-y-4 lg:sticky lg:top-28 lg:col-span-4"
          >
            <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
              {sectionMeta.code}
            </p>
            <h2
              id="experience-heading"
              className="text-fluid-h2 font-display font-bold text-foreground"
            >
              {sectionMeta.title}
            </h2>
            <p className="text-fluid-body text-muted">{sectionMeta.subtitle}</p>

            {/* Metadata indeks tipis khusus desktop untuk menyeimbangkan proporsi */}
            <div className="hidden items-center gap-3 border-t border-border/75 pt-5 font-mono text-xs text-muted lg:flex">
              <span className="text-foreground tabular-nums">
                {String(experiences.length).padStart(2, "0")}
              </span>
              <span>Rekam Jejak Peran</span>
            </div>
          </motion.div>

          {/* Kolom Kanan: Architectural Index List */}
          <ol className="divide-y divide-border/75 border-t border-border/75 lg:col-span-8">
            {experiences.map((exp, index) => {
              const { range, note } = parsePeriod(exp.period);
              const isHovered = hoveredId === exp.id;
              const isDimmed = hoveredId !== null && !isHovered;

              return (
                <motion.li
                  key={exp.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") {
                      setHoveredId(exp.id);
                    }
                  }}
                  onPointerLeave={() => setHoveredId(null)}
                  className={`transition-all duration-300 ${
                    isDimmed ? "lg:opacity-45" : "opacity-100"
                  }`}
                >
                  <article className="py-7 sm:py-9">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                      {/* Nomor Indeks + Jabatan & Organisasi */}
                      <div className="flex items-start gap-3.5 sm:gap-4">
                        <span
                          className={`mt-1 font-mono text-xs tabular-nums transition-colors duration-300 ${
                            isHovered || exp.isCurrent
                              ? "text-accent"
                              : "text-muted/70"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="space-y-1">
                          <h3
                            className={`text-fluid-h3 font-display font-bold transition-colors duration-300 ${
                              isHovered ? "text-accent" : "text-foreground"
                            }`}
                          >
                            {exp.role}
                          </h3>
                          <p className="text-sm font-medium text-muted sm:text-[15px]">
                            {exp.organization}
                          </p>
                        </div>
                      </div>

                      {/* Rentang Periode & Tag */}
                      <div className="flex flex-wrap items-center gap-2 pl-7 sm:shrink-0 sm:flex-col sm:items-end sm:pl-0">
                        <span className="font-mono text-xs text-muted tabular-nums">
                          {range}
                        </span>
                        {note && (
                          <span className="inline-flex items-center rounded-md border border-border/80 bg-surface-elevated/80 px-2 py-0.5 font-mono text-[11px] text-muted">
                            {note}
                          </span>
                        )}
                        {exp.isCurrent && (
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/35 bg-accent-soft px-2 py-0.5 font-mono text-[11px] text-accent">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-accent"
                            />
                            Aktif
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Poin Tanggung Jawab */}
                    <ul className="mt-5 space-y-2.5 pl-7 sm:pl-8">
                      {exp.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85 sm:text-[15px]"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-[11px] h-px w-3 shrink-0 transition-colors duration-300 ${
                              isHovered ? "bg-accent" : "bg-border"
                            }`}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}