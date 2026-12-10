// src/shared/config/theme.ts

export const THEMES = [
  "dark",
  "deep-teal",
  "deep-violet",
  "orange",
  "red",
  "green",
  "mint",
  "auto",
] as const;

// const THEME_LABELS: Record<Theme, string> = {
//   dark: "Dark",
//   "deep-teal": "Deep Teal",
//   "deep-violet": "Deep Violet",
//   orange: "Orange",
//   red: "Red",
//   green: "Green",
//   mint: "Mint",
//   auto: "Auto",
// };

export type Theme = (typeof THEMES)[number];

export const THEME_STORAGE_KEY = "app-theme";
export const DEFAULT_THEME: Theme = "auto";

export function isTheme(value: unknown): value is Theme {
  return typeof value === "string" && (THEMES as readonly string[]).includes(value);
}
