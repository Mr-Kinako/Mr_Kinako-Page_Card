// src/shared/lib/theme/useTheme.ts

import { useState, useCallback, useEffect } from "react";
import {
  THEME_STORAGE_KEY,
  DEFAULT_THEME,
  THEMES,
  isTheme,
  type Theme,
} from "@/shared/config/theme";
import { applyTheme, getStoredTheme } from "./applyTheme";

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => getStoredTheme());

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== (THEME_STORAGE_KEY || "app-theme")) return;

      if (event.newValue === null) {
        setThemeState(DEFAULT_THEME);
        applyTheme(DEFAULT_THEME);
        return;
      }

      if (isTheme(event.newValue)) {
        setThemeState(event.newValue);
        if (typeof document !== "undefined") {
          document.documentElement.dataset.theme = event.newValue;
        }
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const setTheme = useCallback((nextTheme: Theme) => {
    applyTheme(nextTheme);
    setThemeState(nextTheme);
  }, []);

  return {
    theme,
    setTheme,
    themes: THEMES,
  };
}
