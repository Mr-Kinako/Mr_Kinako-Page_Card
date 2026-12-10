import { useState, useCallback, useEffect } from "react";
import { applyTheme } from "./applyTheme";
import { STORAGE_KEY, Theme } from "@/shared/config/theme";

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => applyTheme.getCurrent());

  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === (STORAGE_KEY || "app-theme") && e.newValue) {
        setThemeState(e.newValue as Theme);
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const setTheme = useCallback((t: Theme) => {
    applyTheme.set(t);
    setThemeState(t);
  }, []);

  return { theme, setTheme, themes: applyTheme.getAll() };
}
