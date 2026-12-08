"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Whatsapp } from "@/components/ui/BrandIcons";
import { buildGmailComposeUrl, buildWhatsappUrl } from "@/data/portfolio";
import { MOTION_EASE } from "@/lib/motion";

interface ContactMenuButtonProps {
  email: string;
  whatsapp: string;
  whatsappText?: string;
  emailSubject?: string;
  buttonLabel: string;
  emailLabel: string;
  whatsappLabel: string;
  direction?: "down" | "up";
  fullWidth?: boolean;
  onSelect?: () => void;
}

export function ContactMenuButton({
  email,
  whatsapp,
  whatsappText,
  emailSubject = "Diskusi / Kolaborasi — Portofolio Ilham Khoir",
  buttonLabel,
  emailLabel,
  whatsappLabel,
  direction = "down",
  fullWidth = false,
  onSelect,
}: ContactMenuButtonProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const whatsappHref = buildWhatsappUrl(whatsapp, whatsappText);
  const emailHref = buildGmailComposeUrl(email, emailSubject);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleOptionClick = () => {
    setOpen(false);
    if (onSelect) onSelect();
  };

  return (
    <div
      ref={containerRef}
      className={`relative ${fullWidth ? "w-full" : "w-full sm:w-auto"}`}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-accent px-6 text-sm font-semibold text-accent-foreground transition-transform duration-200 hover:opacity-95 active:scale-[0.98] ${
          fullWidth ? "w-full" : "w-full sm:w-auto"
        }`}
      >
        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{buttonLabel}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label={buttonLabel}
            initial={{ opacity: 0, y: direction === "down" ? -8 : 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: direction === "down" ? -6 : 6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: MOTION_EASE }}
            className={`absolute left-0 z-50 min-w-[240px] rounded-2xl border border-border bg-surface p-1.5 shadow-xl ${
              fullWidth ? "w-full" : "w-full sm:w-64"
            } ${direction === "down" ? "top-full mt-2" : "bottom-full mb-2"}`}
          >
            <a
              role="menuitem"
              href={emailHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOptionClick}
              className="flex min-h-[48px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-surface-elevated hover:text-accent active:bg-surface-elevated"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated text-accent">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{emailLabel}</span>
                <span className="block truncate font-mono text-[11px] text-muted">
                  {email}
                </span>
              </span>
            </a>

            <a
              role="menuitem"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOptionClick}
              className="mt-1 flex min-h-[48px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-surface-elevated hover:text-accent active:bg-surface-elevated"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/35 bg-accent-soft text-accent">
                <Whatsapp className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{whatsappLabel}</span>
                <span className="block truncate font-mono text-[11px] text-muted">
                  Respons cepat
                </span>
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}