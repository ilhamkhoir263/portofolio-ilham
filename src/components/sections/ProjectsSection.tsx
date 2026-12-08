"use client";

import { motion } from "framer-motion";
import { BarChart3, ExternalLink, Lock } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Github } from "@/components/ui/BrandIcons";
import { ProjectMockup } from "@/components/ui/ProjectMockup";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  isValidExternalUrl,
  type PortfolioContent,
  type ProjectCategory,
} from "@/data/portfolio";
import { sectionRevealVariants, VIEWPORT_ONCE } from "@/lib/motion";

interface ProjectsSectionProps {
  content: PortfolioContent;
}

type FilterValue = "all" | ProjectCategory;

export function ProjectsSection({ content }: ProjectsSectionProps) {
  const { projects, ui } = content;
  const sectionMeta = ui.sections.projects;
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter, projects]);

  const filterTabs: { id: FilterValue; label: string }[] = [
    { id: "all", label: sectionMeta.filters.all },
    { id: "development", label: sectionMeta.filters.development },
    { id: "data-analytics", label: sectionMeta.filters.dataAnalytics },
  ];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !containerRef.current) {
      return;
    }

    let isCancelled = false;
    let revertCtx: (() => void) | null = null;

    async function initProjectScrollAnimation() {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (isCancelled || !containerRef.current) return;

      gsap.registerPlugin(ScrollTrigger);

      const isMobile = window.innerWidth < 768;

      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]");

        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            {
              opacity: 0,
              y: isMobile ? 20 : 38,
            },
            {
              opacity: 1,
              y: 0,
              duration: isMobile ? 0.55 : 0.75,
              delay: isMobile ? 0 : index * 0.06,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: card,
                start: "top 86%",
                once: true,
              },
            }
          );
        });
      }, containerRef);

      revertCtx = () => ctx.revert();
    }

    void initProjectScrollAnimation();

    return () => {
      isCancelled = true;
      if (revertCtx) revertCtx();
    };
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 border-t border-border py-20 sm:py-28"
    >
      <div
        ref={containerRef}
        className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          variants={sectionRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-10 max-w-3xl space-y-3 sm:mb-14"
        >
          <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
            {sectionMeta.code}
          </p>
          <h2
            id="projects-heading"
            className="text-fluid-h2 font-display font-bold text-foreground"
          >
            {sectionMeta.title}
          </h2>
          <p className="text-fluid-body text-muted">{sectionMeta.subtitle}</p>
        </motion.div>

        {/* Filter Tabs: Semua | Development | Data Analytics */}
        <div
          role="tablist"
          aria-label="Filter kategori proyek"
          className="mb-8 flex flex-wrap items-center gap-2 sm:mb-10"
        >
          {filterTabs.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab.id)}
                className={`min-h-[44px] rounded-xl border px-4 font-mono text-xs font-medium transition-colors ${
                  isSelected
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-surface text-muted hover:border-accent/60 hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-surface/80 p-8 text-center sm:p-12">
            <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/35 bg-accent-soft text-accent">
              <BarChart3 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-fluid-h3 font-display font-semibold text-foreground">
              {sectionMeta.emptyDataAnalyticsTitle}
            </h3>
            <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {sectionMeta.emptyDataAnalyticsText}
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredProjects.map((project, index) => {
              const hasDemo = isValidExternalUrl(project.demoUrl);
              const hasRepo = isValidExternalUrl(project.repoUrl);

              return (
                <TiltCard
                  key={project.id}
                  dataProjectCard
                  maxTilt={5}
                  className="p-5 sm:p-6 lg:p-8"
                >
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
                    {/* Abstract UI Mockup */}
                    <div className="lg:col-span-5">
                      <ProjectMockup
                        type={project.mockupType}
                        title={project.title}
                      />
                    </div>

                    {/* Case Study Details */}
                    <div className="space-y-5 lg:col-span-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs text-muted">
                          0{index + 1} // {project.organization}
                        </span>

                        {project.isInternal && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent">
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            <span>{project.badge}</span>
                          </span>
                        )}
                      </div>

                      <h3 className="text-fluid-h3 font-display font-bold text-foreground">
                        {project.title}
                      </h3>

                      {/* Problem / Solution / Impact */}
                      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="rounded-xl border border-border/80 bg-surface-elevated/70 p-3.5">
                          <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">
                            {sectionMeta.labels.problem}
                          </dt>
                          <dd className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                            {project.problem}
                          </dd>
                        </div>

                        <div className="rounded-xl border border-border/80 bg-surface-elevated/70 p-3.5">
                          <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">
                            {sectionMeta.labels.solution}
                          </dt>
                          <dd className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                            {project.solution}
                          </dd>
                        </div>

                        <div className="rounded-xl border border-accent/30 bg-accent-soft/45 p-3.5">
                          <dt className="font-mono text-[11px] tracking-wider text-accent uppercase">
                            {sectionMeta.labels.impact}
                          </dt>
                          <dd className="mt-1.5 text-sm leading-relaxed font-medium text-foreground">
                            {project.impact}
                          </dd>
                        </div>
                      </dl>

                      {/* Tech Stack Badges */}
                      <ul
                        aria-label={`Teknologi pada ${project.title}`}
                        className="flex flex-wrap gap-2"
                      >
                        {project.tech.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs text-muted"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      {/* Optional Demo/Repo links — disembunyikan otomatis jika kosong */}
                      {hasDemo || hasRepo ? (
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          {hasDemo && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent px-4 text-xs font-semibold text-accent-foreground transition-transform active:scale-95"
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{sectionMeta.labels.demo}</span>
                            </a>
                          )}
                          {hasRepo && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface-elevated px-4 text-xs font-semibold text-foreground transition-transform hover:border-accent/60 active:scale-95"
                            >
                              <Github className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{sectionMeta.labels.repo}</span>
                            </a>
                          )}
                        </div>
                      ) : (
                        <p className="font-mono text-[11px] text-muted">
                          // {sectionMeta.labels.internalNote}
                        </p>
                      )}
                    </div>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}