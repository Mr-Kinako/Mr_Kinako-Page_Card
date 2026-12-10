export type Theme =
  "dark" | "deep-teal" | "deep-violet" | "orange" | "red" | "green" | "mint" | "auto";

export const THEMES: Theme[] = [
  "dark",
  "deep-teal",
  "deep-violet",
  "orange",
  "red",
  "green",
  "mint",
  "auto",
];
export const STORAGE_KEY = "app-theme";
export const DEFAULT_THEME: Theme = "auto";

export const THEME_LABELS: Record<Theme, string> = {
  dark: "Dark",
  "deep-teal": "Deep Teal",
  "deep-violet": "Deep Violet",
  orange: "Orange",
  red: "Red",
  green: "Green",
  mint: "Mint",
  auto: "Auto",
};
