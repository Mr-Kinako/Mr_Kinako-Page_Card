// src/shared/lib/theme/applyTheme.ts

import {
  THEMES,
  THEME_LABELS,
  STORAGE_KEY,
  DEFAULT_THEME,
  Theme
} from "@/shared/config/theme";
import { storage } from "../storage";

export const applyTheme = {
  getAll(): readonly Theme[] {
    return THEMES;
  },

  getLabel(theme: Theme): string {
    return THEME_LABELS[theme];
  },

  getCurrent(): Theme {
    const saved = storage.get(STORAGE_KEY) as Theme | null;
    if (saved && THEMES.includes(saved)) return saved;
    return DEFAULT_THEME;
  },

  set(theme: Theme): void {
    if (!THEMES.includes(theme)) return;

    const html = document.documentElement;

    if (theme === "auto") {
      html.removeAttribute("data-theme");
    } else {
      html.setAttribute("data-theme", theme);
    }

    storage.set(STORAGE_KEY, theme);
  },

  init(): void {
    this.set(this.getCurrent());
  },

  isValid(theme: string): theme is Theme {
    return THEMES.includes(theme as Theme);
  },
};
