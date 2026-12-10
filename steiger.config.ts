// steiger.config.ts

import { defineConfig } from "steiger";
import fsd from "@feature-sliced/steiger-plugin";

export default defineConfig([
  ...fsd.configs.recommended,
  {
    rules: {
      "fsd/insignificant-slice": "off",
      "fsd/no-segmentless-slices": "off",
    },
  },
  {
    files: ["src/shared/assets/**", "src/shared/styles/**"],
    rules: {
      "fsd/public-api": "off",
    },
  },
  {
    files: ["src/app/providers/**"],
    rules: {
      "fsd/segments-by-purpose": "off",
    },
  },
]);
