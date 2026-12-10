// src/main.tsx

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { I18nProvider } from "./shared/lib/i18n/I18nProvider.tsx";
import { getStoredTheme } from "./shared/lib/theme/applyTheme.ts";

import "@/styles/_variables.scss";
import "@/styles/_theme.scss";
import "./main.scss";
import { Application } from "./app/App.tsx";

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
