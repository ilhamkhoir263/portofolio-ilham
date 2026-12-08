"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CertificationItem, PortfolioContent } from "@/data/portfolio";
import { sectionRevealVariants, VIEWPORT_ONCE } from "@/lib/motion";

interface EducationSectionProps {
  content: PortfolioContent;
}

interface ResolvedCertImage {
  url: string;
  label: string;
}

function getCertImages(cert: CertificationItem): ResolvedCertImage[] {
  if (cert.images && cert.images.length > 0) {
    return cert.images.map((img, index) => ({
      url: img.url,
      label: img.label ?? `Halaman ${index + 1}`,
    }));
  }
  if (cert.imageUrl) {
    return [{ url: cert.imageUrl, label: "Sertifikat" }];
  }
  return [];
}

function parseGpa(gpa: string): {
  label: string;
  score: string;
  scale?: string;
} {
  const match = gpa.match(/^(?:([A-Za-z]+)\s+)?([\d.,]+)\s*\/\s*([\d.,]+)$/);
  if (!match) {
    return { label: "IPK", score: gpa };
  }
  return {
    label: match[1] ?? "IPK",
    score: match[2],
    scale: `/ ${match[3]}`,
  };
}

export function EducationSection({ content }: EducationSectionProps) {
  const { education, certifications, ui } = content;
  const sectionMeta = ui.sections.education;
  const prefersReducedMotion = useReducedMotion();

  const railRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null
  );
  const [activePageIndex, setActivePageIndex] = useState(0);

  const gpa = parseGpa(education.gpa);
  const formattedPeriod = education.period.replace(/\s*-\s*/, " – ");

  const modalImages = selectedCert ? getCertImages(selectedCert) : [];
  const currentModalImage = modalImages[activePageIndex] ?? modalImages[0];

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const updateScrollState = () => {
      const { scrollLeft, scrollWidth, clientWidth } = rail;
      setCanScrollLeft(scrollLeft > 4);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
    };

    updateScrollState();
    rail.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      rail.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [certifications.length]);

  useEffect(() => {
    if (!selectedCert) return;

    const totalPages = getCertImages(selectedCert).length;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCert(null);
      } else if (totalPages > 1 && event.key === "ArrowRight") {
        setActivePageIndex((prev) => (prev + 1) % totalPages);
      } else if (totalPages > 1 && event.key === "ArrowLeft") {
        setActivePageIndex((prev) => (prev - 1 + totalPages) % totalPages);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCert]);

  const openCertificateModal = (cert: CertificationItem) => {
    setSelectedCert(cert);
    setActivePageIndex(0);
  };

  const scrollRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.min(rail.clientWidth * 0.8, 380);
    rail.scrollBy({
      left: direction * step,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-24 border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          variants={sectionRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-10 max-w-3xl space-y-3 sm:mb-12"
        >
          <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
            {sectionMeta.code}
          </p>
          <h2
            id="education-heading"
            className="text-fluid-h2 font-display font-bold text-foreground"
          >
            {sectionMeta.title}
          </h2>
          <p className="text-fluid-body text-muted">{sectionMeta.subtitle}</p>
        </motion.div>

        {/* 1. Pendidikan Formal — Editorial Strip Ringkas */}
        <motion.article
          variants={sectionRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="relative grid grid-cols-1 gap-6 border-y border-border/80 py-7 sm:py-8 lg:grid-cols-12 lg:items-center lg:gap-8"
        >
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              <span className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
                {sectionMeta.degreeHeading}
              </span>
            </div>
          </div>

          <div className="space-y-1 lg:col-span-5">
            <h3 className="text-fluid-h3 font-display font-bold leading-snug text-foreground">
              {education.institution}
            </h3>
            <p className="text-sm font-medium text-muted sm:text-base">
              {education.degree}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-6 border-t border-border/60 pt-4 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div>
              <dt className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                Periode
              </dt>
              <dd className="mt-1.5 font-mono text-sm font-medium text-foreground tabular-nums">
                {formattedPeriod}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                {gpa.label}
              </dt>
              <dd className="mt-1 flex items-baseline gap-1 tabular-nums">
                <span className="font-display text-xl font-bold text-foreground sm:text-2xl">
                  {gpa.score}
                </span>
                {gpa.scale && (
                  <span className="font-mono text-xs text-muted">
                    {gpa.scale}
                  </span>
                )}
              </dd>
            </div>
          </dl>
        </motion.article>

        {/* 2. Sertifikasi Kompetensi — Horizontal Editorial Rail */}
        <div className="mt-12 sm:mt-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-mono text-xs font-medium tracking-[0.14em] text-muted uppercase">
                {sectionMeta.certHeading}
              </h3>
              <p className="font-mono text-[11px] text-muted/80">
                {String(certifications.length).padStart(2, "0")} Kredensial ·
                Klik kartu untuk memperbesar
              </p>
            </div>

            {/* Tombol Geser Minimalis (Desktop) */}
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                disabled={!canScrollLeft}
                aria-label="Geser sertifikat ke kiri"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors hover:border-accent/60 hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                disabled={!canScrollRight}
                aria-label="Geser sertifikat ke kanan"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors hover:border-accent/60 hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:gap-5 sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {certifications.map((cert, index) => {
              const images = getCertImages(cert);
              const coverImage = images[0];
              const hasImages = images.length > 0;

              return (
                <motion.article
                  key={`${cert.name}-${cert.issuer}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex w-[82vw] max-w-[320px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 hover:border-accent/45 sm:w-[320px] lg:w-[344px]"
                >
                  <button
                    type="button"
                    disabled={!hasImages}
                    onClick={() => hasImages && openCertificateModal(cert)}
                    aria-label={
                      hasImages
                        ? `Lihat pratinjau penuh ${cert.name}`
                        : cert.name
                    }
                    className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset disabled:cursor-default"
                  >
                    {/* Matte Frame Thumbnail (Halaman Depan) */}
                    <div className="relative w-full border-b border-border/80 bg-surface-elevated/70 p-2.5">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border/70 bg-background">
                        {coverImage ? (
                          <>
                            <Image
                              src={coverImage.url}
                              alt={`Sertifikat ${cert.name} — ${cert.issuer}`}
                              fill
                              sizes="(max-width: 640px) 82vw, 344px"
                              className="object-cover object-top transition-all duration-500 group-hover:scale-[1.03] dark:brightness-[0.9] dark:contrast-[1.03] dark:group-hover:brightness-100"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border/80 bg-background/85 text-foreground opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                            >
                              <Maximize2 className="h-3.5 w-3.5" />
                            </span>
                          </>
                        ) : (
                          <div className="flex h-full w-full flex-col justify-between p-4">
                            <span className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                              {cert.issuer}
                            </span>
                            <span className="font-mono text-[11px] text-muted/70">
                              Pratinjau belum diunggah
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Area Teks Terpisah di Bawah Gambar */}
                    <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                          <span className="text-muted">
                            {String(index + 1).padStart(2, "0")} //{" "}
                            {cert.issuer}
                          </span>
                          {cert.category && (
                            <span className="truncate rounded-md border border-border/80 bg-surface-elevated px-2 py-0.5 text-[10px] text-muted">
                              {cert.category}
                            </span>
                          )}
                        </div>

                        <h4 className="font-display text-base font-bold leading-snug text-foreground transition-colors duration-300 group-hover:text-accent">
                          {cert.name}
                        </h4>
                      </div>

                      {hasImages && (
                        <div className="flex items-center justify-between border-t border-border/60 pt-3 font-mono text-[11px] text-muted">
                          <span>
                            {images.length > 1
                              ? `Lihat sertifikat · ${images.length} hal`
                              : "Lihat sertifikat"}
                          </span>
                          <span
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-accent"
                          >
                            ↗
                          </span>
                        </div>
                      )}
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal Preview (Mendukung Multi-Halaman) */}
      <AnimatePresence>
        {selectedCert && currentModalImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau sertifikat ${selectedCert.name}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-border px-4 py-3.5 sm:px-6">
                <div className="min-w-0 space-y-0.5">
                  <p className="font-mono text-[11px] text-accent">
                    {selectedCert.issuer}
                    {selectedCert.category ? ` · ${selectedCert.category}` : ""}
                  </p>
                  <h4 className="truncate font-display text-sm font-bold text-foreground sm:text-base">
                    {selectedCert.name}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Tutup pratinjau sertifikat"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Gambar Sertifikat Ukuran Penuh */}
              <div className="relative flex-1 overflow-auto bg-background/70 p-3 sm:p-5">
                <div className="relative mx-auto aspect-[4/3] max-h-[66vh] w-full">
                  <Image
                    key={currentModalImage.url}
                    src={currentModalImage.url}
                    alt={`${selectedCert.name} — ${currentModalImage.label}`}
                    fill
                    sizes="(max-width: 1024px) 95vw, 896px"
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Kontrol Multi-Halaman (Hanya tampil jika gambar > 1) */}
              {modalImages.length > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface px-4 py-3 sm:px-6">
                  <div
                    role="tablist"
                    aria-label="Halaman sertifikat"
                    className="flex items-center gap-1.5 rounded-xl border border-border/80 bg-surface-elevated p-1"
                  >
                    {modalImages.map((img, idx) => {
                      const isActive = idx === activePageIndex;
                      return (
                        <button
                          key={img.url}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActivePageIndex(idx)}
                          className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                            isActive
                              ? "bg-accent text-accent-foreground"
                              : "text-muted hover:text-foreground"
                          }`}
                        >
                          {img.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-muted tabular-nums">
                      {activePageIndex + 1} / {modalImages.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setActivePageIndex(
                          (prev) =>
                            (prev - 1 + modalImages.length) % modalImages.length
                        )
                      }
                      aria-label="Halaman sebelumnya"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-elevated text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActivePageIndex(
                          (prev) => (prev + 1) % modalImages.length
                        )
                      }
                      aria-label="Halaman berikutnya"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-elevated text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}