// src/shared/lib/i18n/context.ts
import { createContext, useContext } from "react";
import type { translations, Locale } from "@/shared/lib/i18n";

export interface I18nContextValue {
  locale: Locale;
  t: (typeof translations)[Locale];
  setLocale: (locale: Locale) => void;
}

export const I18nContext = createContext<I18nContextValue | null>(null);

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
