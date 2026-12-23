// src/shared/lib/i18n/index.tsx

import { ru } from "./translations/ru";
import { en } from "./translations/en";
import type { Locale, TranslationSchema } from "./types";

export const translations: Record<Locale, TranslationSchema> = {
  ru,
  en,
};

export { type Locale, type TranslationSchema };
export { I18nContext, useI18n } from "./context";
export { useTranslation } from "./useTranslation";
