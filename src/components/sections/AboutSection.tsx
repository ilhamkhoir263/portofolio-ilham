"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EditorialIdCard } from "@/components/ui/EditorialIdCard";
import type { HighlightMetric, PortfolioContent } from "@/data/portfolio";
import {
  cardItemVariants,
  sectionRevealVariants,
  staggerGridVariants,
  VIEWPORT_ONCE,
} from "@/lib/motion";

interface AboutSectionProps {
  content: PortfolioContent;
}

function AnimatedCounter({ metric }: { metric: HighlightMetric }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    prefersReducedMotion ? metric.value : 0
  );

  useEffect(() => {
    if (!isInView) return;

    if (prefersReducedMotion) {
      setDisplayValue(metric.value);
      return;
    }

    const duration = metric.value > 10 ? 1100 : 750;
    const startTime = performance.now();
    let rafId = 0;

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * metric.value);

      setDisplayValue(current);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [isInView, metric.value, prefersReducedMotion]);

  const formattedValue =
    metric.padZero && displayValue < 10
      ? String(displayValue).padStart(2, "0")
      : String(displayValue);

  return (
    <motion.div
      ref={ref}
      variants={cardItemVariants}
      className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/35 sm:p-6"
    >
      <div className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {metric.prefix && (
          <span className="text-muted">{metric.prefix}</span>
        )}
        <span>{formattedValue}</span>
        {metric.suffix && <span className="text-accent">{metric.suffix}</span>}
      </div>

      <div className="mt-2.5">
        <p className="font-mono text-xs font-semibold tracking-wide text-foreground/90 uppercase">
          {metric.label}
        </p>
        {metric.sublabel && (
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {metric.sublabel}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export function AboutSection({ content }: AboutSectionProps) {
  const { profile, highlights, ui } = content;
  const sectionMeta = ui.sections.about;
  const bioParagraphs =
    profile.aboutParagraphs?.length > 0
      ? profile.aboutParagraphs
      : [profile.about];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 border-t border-border py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={sectionRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-10 max-w-3xl space-y-3 rounded-2xl bg-background/80 px-4 py-3 backdrop-blur-xs sm:mb-14 sm:px-5"
        >
          <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
            {sectionMeta.code}
          </p>
          <h2
            id="about-heading"
            className="text-fluid-h2 font-display font-bold text-foreground"
          >
            {sectionMeta.title}
          </h2>
          <p className="text-fluid-body text-muted">{sectionMeta.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Kolom Kiri: Profile Visual Card + Functional CTA */}
          <motion.div
            variants={sectionRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex flex-col items-center gap-4 lg:col-span-4"
          >
            <EditorialIdCard
              name={profile.name}
              role={profile.cardRole}
              location={profile.location}
              statusLabel={profile.availabilityStatus}
              imageSrc="/images/foto-identitas.png"
              imageAlt={profile.avatarAlt}
            />

            {/* CTA sejajar presisi dengan lebar EditorialIdCard (320px) */}
            <div className="grid w-full max-w-[320px] grid-cols-2 gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-zinc-950 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>{sectionMeta.cta.primaryLabel}</span>
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 8h9m0 0L9 4.5M12.5 8 9 11.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/45 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {sectionMeta.cta.secondaryLabel}
              </a>
            </div>
          </motion.div>

          {/* Kolom Kanan: Bio + 3 Focus Pillars + Animated Highlight Numbers */}
          <div className="space-y-5 lg:col-span-8">
            {/* Bio Narrative */}
            <motion.div
              variants={sectionRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
            >
              <div className="space-y-4">
                {bioParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-fluid-body leading-relaxed text-foreground/95"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>

            {/* 3 Focus Pillars: Fullstack, Backend & Database, Data Analytics */}
            <motion.div
              variants={staggerGridVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {sectionMeta.pillars.map((pillar) => (
                <motion.article
                  key={pillar.code}
                  variants={cardItemVariants}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/40"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium text-accent">
                        {pillar.code}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-border transition-colors group-hover:bg-accent"
                      />
                    </div>
                    <h3 className="font-display mt-3 text-base font-semibold tracking-tight text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted sm:text-[13px]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/70 pt-3.5">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border/80 bg-background/60 px-2 py-0.5 font-mono text-[10px] text-foreground/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </motion.div>

            {/* Counter Metrics: ~80%, 02, 03+ */}
            <motion.div
              variants={staggerGridVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {highlights.map((metric) => (
                <AnimatedCounter key={metric.label} metric={metric} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}