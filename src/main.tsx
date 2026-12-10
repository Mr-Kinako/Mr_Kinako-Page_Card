// src/main.tsx

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { I18nProvider } from "./shared/lib/i18n";
import { getStoredTheme } from "./shared/lib/theme";

import { Application } from "@/app/App.tsx";

import "@/shared/styles/_variables.scss";
import "@/shared/styles/_theme.scss";
import "@/app/styles/global.scss";

getStoredTheme();

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Failed to find the root element");
}

createRoot(rootElement).render(
  <StrictMode>
    <I18nProvider>
      <Application />
    </I18nProvider>
  </StrictMode>,
);
