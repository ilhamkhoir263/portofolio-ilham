"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BarChart3, Database, Layers } from "lucide-react";
import { useState } from "react";
import { MOTION_EASE, springSubtle } from "@/lib/motion";

interface SystemLayer {
  id: string;
  step: string;
  title: string;
  role: string;
  detail: string;
  stack: string[];
  icon: typeof Layers;
}

const SYSTEM_LAYERS: SystemLayer[] = [
  {
    id: "application",
    step: "01",
    title: "Application Layer",
    role: "Fullstack Web",
    detail: "Digitalisasi formulir & alur kerja operasional end-to-end.",
    stack: ["Laravel", "Next.js", "TypeScript"],
    icon: Layers,
  },
  {
    id: "database",
    step: "02",
    title: "Data & Schema Layer",
    role: "Backend & Database",
    detail: "Arsitektur database relasional, REST API, dan kesiapan server.",
    stack: ["PostgreSQL", "MySQL", "SQL Server"],
    icon: Database,
  },
  {
    id: "analytics",
    step: "03",
    title: "Decision Layer",
    role: "Data Analytics",
    detail: "Pengolahan data operasional menjadi dashboard & dasar keputusan.",
    stack: ["SQL", "Power BI", "Tableau"],
    icon: BarChart3,
  },
];

export function HeroSystemArtifact() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>("application");

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.18, ease: MOTION_EASE }}
      className="relative w-full"
    >
      {/* Panel Utama System Architecture */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/95 p-5 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:p-6">
        {/* Header Bar Editorial */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              Alur Kerja Sistem
            </p>
            <p className="font-display mt-0.5 text-sm font-semibold text-foreground">
              Dari Operasional Lapangan ke Keputusan Data
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-2.5 py-1 font-mono text-[10px] text-muted">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
            3 Lapisan
          </span>
        </div>

        {/* 3 Lapisan Interaktif dengan Garis Alur Vertikal */}
        <div className="relative mt-5 space-y-3">
          {/* Garis penghubung vertikal halus */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 left-[21px] w-px bg-border"
          />

          {SYSTEM_LAYERS.map((layer) => {
            const Icon = layer.icon;
            const isActive = activeId === layer.id;

            return (
              <motion.button
                key={layer.id}
                type="button"
                onClick={() => setActiveId(layer.id)}
                onMouseEnter={() => setActiveId(layer.id)}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : isActive
                      ? { x: 4 }
                      : { x: 0 }
                }
                transition={springSubtle}
                className={`group relative flex w-full cursor-pointer items-start gap-3.5 rounded-xl border p-3.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-4 ${
                  isActive
                    ? "border-accent/45 bg-surface-elevated shadow-sm"
                    : "border-border/70 bg-surface hover:border-border"
                }`}
              >
                {/* Node Ikon */}
                <div
                  className={`relative z-10 mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 ${
                    isActive
                      ? "border-accent/50 bg-accent-soft text-accent"
                      : "border-border bg-surface-elevated text-muted group-hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>

                {/* Konten Lapisan */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-[10px] font-medium ${
                          isActive ? "text-accent" : "text-muted"
                        }`}
                      >
                        {layer.step}
                      </span>
                      <h2 className="font-display text-sm font-semibold text-foreground">
                        {layer.title}
                      </h2>
                    </div>
                    <span className="font-mono text-[10px] text-muted">
                      {layer.role}
                    </span>
                  </div>

                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {layer.detail}
                  </p>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {layer.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] transition-colors duration-200 ${
                          isActive
                            ? "border-accent/25 bg-background text-foreground"
                            : "border-border/80 bg-background/60 text-muted"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Footer Dampak Nyata */}
        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-border pt-4">
          <div>
            <p className="font-display text-base font-bold text-foreground sm:text-lg">
              ~80<span className="text-accent">%</span>
            </p>
            <p className="font-mono text-[10px] text-muted">Efisiensi proses</p>
          </div>
          <div className="border-l border-border pl-3">
            <p className="font-display text-base font-bold text-foreground sm:text-lg">
              02
            </p>
            <p className="font-mono text-[10px] text-muted">Gudang terpusat</p>
          </div>
          <div className="border-l border-border pl-3">
            <p className="font-display text-base font-bold text-foreground sm:text-lg">
              03<span className="text-accent">+</span>
            </p>
            <p className="font-mono text-[10px] text-muted">Instansi & klien</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}