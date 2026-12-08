"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ContactMenuButton } from "@/components/ui/ContactMenuButton";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import type { PortfolioContent } from "@/data/portfolio";
import {
  mobileMenuBackdropVariants,
  mobileMenuPanelVariants,
} from "@/lib/motion";

interface NavbarProps {
  content: PortfolioContent;
}

export function Navbar({ content }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:font-semibold focus:text-accent-foreground"
      >
        {content.ui.skipToContent}
      </a>

      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "border-b border-border/80 bg-background/80 py-2.5 backdrop-blur-md"
            : "border-b border-transparent bg-background/40 py-4 backdrop-blur-xs"
        }`}
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <a
            href="#hero"
            className="inline-flex min-h-[44px] items-center gap-2 font-display text-lg font-bold tracking-tight text-foreground"
          >
            <span>Ilham Khoir</span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 lg:flex"
          >
            {content.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="link-underline min-h-[44px] items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                <span className="font-mono text-[11px] text-accent">
                  {item.code}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={content.profile.cvUrl}
              download
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-surface px-4 text-sm font-medium text-foreground transition-transform duration-200 hover:border-accent/60 hover:text-accent active:scale-95"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{content.ui.downloadCv}</span>
            </a>
            <LanguageToggle />
            <ThemeToggle label={content.ui.toggleTheme} />
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageToggle />
            <ThemeToggle label={content.ui.toggleTheme} />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={content.ui.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-transform duration-200 active:scale-95"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi mobile"
            className="fixed inset-0 z-[80] lg:hidden"
          >
            <motion.div
              variants={mobileMenuBackdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            />

            <motion.aside
              variants={mobileMenuPanelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 flex h-[100dvh] w-[min(86vw,340px)] flex-col justify-between border-l border-border bg-background p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="font-mono text-xs tracking-widest text-muted uppercase">
                  NAV // MENU
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label={content.ui.closeMenu}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-foreground active:scale-95"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Thumb-friendly vertical nav list */}
              <nav
                aria-label="Navigasi mobile"
                className="my-auto flex flex-col gap-1 py-4"
              >
                {content.navigation.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    className="flex min-h-[52px] items-center justify-between rounded-xl px-3.5 text-base font-medium text-foreground transition-colors hover:bg-surface active:bg-surface-elevated"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-accent">
                      {item.code}
                    </span>
                  </a>
                ))}
              </nav>

              {/* Bottom CTA zone (easy thumb reach on mobile) */}
              <div className="flex flex-col gap-2.5 border-t border-border pt-4">
                <a
                  href={content.profile.cvUrl}
                  download
                  onClick={handleNavClick}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm font-semibold text-foreground active:scale-[0.98]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{content.ui.downloadCv}</span>
                </a>
                <ContactMenuButton
                  email={content.profile.email}
                  whatsapp={content.profile.whatsapp}
                  whatsappText={content.profile.whatsappText}
                  buttonLabel={content.ui.contactMe}
                  emailLabel={content.ui.contactEmailOption}
                  whatsappLabel={content.ui.contactWhatsappOption}
                  direction="up"
                  fullWidth
                  onSelect={handleNavClick}
                />
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}