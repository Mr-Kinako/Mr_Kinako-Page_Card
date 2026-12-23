// src/shared/lib/theme/applyTheme.ts

import type { Theme } from "@/shared/config/theme";
import { THEME_STORAGE_KEY, DEFAULT_THEME, isTheme } from "@/shared/config/theme";
import { storage } from "@/shared/lib/storage";

export function getStoredTheme(): Theme {
  const saved = storage.get(THEME_STORAGE_KEY);
  return isTheme(saved) ? saved : DEFAULT_THEME;
}

export function applyTheme(theme: Theme): void {
  if (!isTheme(theme)) return;

  storage.set(THEME_STORAGE_KEY, theme);

  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = theme;
  }
}
