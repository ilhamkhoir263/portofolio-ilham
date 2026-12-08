"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { Locale } from "@/data/portfolio";

const STORAGE_KEY = "portfolio-locale";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (nextLocale: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function isSupportedLocale(value: string | null): value is Locale {
  return value === "id" || value === "en";
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("id");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang")?.toLowerCase() ?? null;

    if (isSupportedLocale(queryLang)) {
      setLocaleState(queryLang);
      window.localStorage.setItem(STORAGE_KEY, queryLang);
      document.documentElement.lang = queryLang;
      return;
    }

    const savedLang = window.localStorage.getItem(STORAGE_KEY);
    if (isSupportedLocale(savedLang)) {
      setLocaleState(savedLang);
      document.documentElement.lang = savedLang;
    }
  }, []);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    window.localStorage.setItem(STORAGE_KEY, nextLocale);
    document.documentElement.lang = nextLocale;

    // Sinkronkan ?lang=en di URL tanpa reload & tetap menjaga posisi #hash
    try {
      const url = new URL(window.location.href);
      if (nextLocale === "en") {
        url.searchParams.set("lang", "en");
      } else {
        url.searchParams.delete("lang");
      }
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Abaikan jika browser membatasi history API
    }
  }, []);

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale harus digunakan di dalam LocaleProvider.");
  }
  return context;
}