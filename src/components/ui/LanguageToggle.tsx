"use client";

import { useLocale } from "@/components/providers/LocaleProvider";
import type { Locale } from "@/data/portfolio";

const OPTIONS: { code: Locale; label: string; ariaLabel: string }[] = [
  { code: "id", label: "ID", ariaLabel: "Bahasa Indonesia" },
  { code: "en", label: "EN", ariaLabel: "English" },
];

export function LanguageToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <div
      role="group"
      aria-label="Pilih bahasa / Switch language"
      className="inline-flex h-11 items-center rounded-lg border border-border bg-surface p-1 font-mono text-xs"
    >
      {OPTIONS.map((option) => {
        const active = locale === option.code;

        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLocale(option.code)}
            aria-label={option.ariaLabel}
            aria-pressed={active}
            className={`inline-flex h-full min-w-[34px] cursor-pointer items-center justify-center rounded-md px-2 font-medium transition-colors duration-200 ${
              active
                ? "bg-foreground text-background"
                : "text-muted hover:text-foreground"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}