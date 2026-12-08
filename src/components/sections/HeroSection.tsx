"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, MapPin } from "lucide-react";
import { Linkedin } from "@/components/ui/BrandIcons";
import { ContactMenuButton } from "@/components/ui/ContactMenuButton";
import { HeroPortrait3D } from "@/components/ui/HeroPortrait3D";
import { isValidExternalUrl, type PortfolioContent } from "@/data/portfolio";
import { heroContainerVariants, heroItemVariants } from "@/lib/motion";

interface HeroSectionProps {
  content: PortfolioContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  const { profile, ui } = content;
  const hasLinkedin = isValidExternalUrl(profile.linkedin);

  return (
    <section
      id="hero"
      aria-label="Pengantar"
      className="relative flex w-full items-center overflow-x-clip pt-24 pb-16 sm:pt-28 sm:pb-24 lg:min-h-[92dvh] lg:pt-24 lg:pb-20"
    >
      {/* Grid arsitektural tipis */}
      <div
        aria-hidden="true"
        className="bg-engineer-grid pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Kolom Kiri: Editorial Typography */}
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6 lg:col-span-6"
          >
            {/* Top metadata bar */}
            <motion.div
              variants={heroItemVariants}
              className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 font-sans font-medium text-foreground">
                <span
                  className="h-2 w-2 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>{profile.availabilityStatus}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
            </motion.div>

            {/* Main Name & Role */}
            <div className="space-y-2.5 sm:space-y-3">
              <motion.p
                variants={heroItemVariants}
                className="font-mono text-xs font-medium tracking-wider text-muted sm:text-sm"
              >
                {ui.heroGreeting}
              </motion.p>

              <motion.h1
                variants={heroItemVariants}
                className="text-fluid-hero font-display leading-none font-bold text-foreground"
              >
                {profile.name}
              </motion.h1>

              <motion.p
                variants={heroItemVariants}
                aria-label={profile.role}
                className="font-mono text-sm leading-snug font-medium text-foreground/85 sm:text-base md:text-lg"
              >
                {profile.cardRole}
              </motion.p>
            </div>

            {/* Tagline */}
            <motion.p
              variants={heroItemVariants}
              className="max-w-lg text-base leading-relaxed text-foreground/85 sm:text-lg"
            >
              {profile.tagline}
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div variants={heroItemVariants} className="space-y-3 pt-2">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#projects"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-sm font-semibold text-background transition-opacity duration-200 hover:opacity-90 active:scale-[0.98]"
                >
                  <span>{ui.viewProjects}</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <ContactMenuButton
                  email={profile.email}
                  whatsapp={profile.whatsapp}
                  whatsappText={profile.whatsappText}
                  buttonLabel={ui.contactMe}
                  emailLabel={ui.contactEmailOption}
                  whatsappLabel={ui.contactWhatsappOption}
                  direction="down"
                />
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-1">
                <a
                  href="#about"
                  className="link-underline inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:text-accent"
                >
                  <span>Tentang Saya</span>
                </a>

                {hasLinkedin ? (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-medium text-muted transition-colors hover:text-foreground"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <a
                    href="#contact"
                    className="link-underline inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-medium text-muted transition-colors hover:text-foreground"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Kolom Kanan: 3D Cutout Editorial Portrait */}
          <div className="lg:col-span-6">
            <HeroPortrait3D
              alt={profile.avatarAlt}
              roleLabel={profile.cardRole}
            />
          </div>
        </div>
      </div>
    </section>
  );
}