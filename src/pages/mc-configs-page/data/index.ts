// src/pages/mc-configs-page/data/index.ts

import type { McConfigFileData, McConfigGroup } from "../mc-configs.types";
import { MOD_CONFIG_FILES } from "./mods";
import { SERVER_CONFIG_FILES } from "./server";

export { SERVER_CONFIG_FILES } from "./server";
export { MOD_CONFIG_FILES } from "./mods";

export const MC_CONFIG_GROUPS: McConfigGroup[] = [
  {
    category: "server",
    label: "Серверные",
    files: SERVER_CONFIG_FILES,
  },
  {
    category: "mods",
    label: "Модовые",
    files: MOD_CONFIG_FILES,
  },
];

export const MC_CONFIG_FILES: McConfigFileData[] = [
  ...SERVER_CONFIG_FILES,
  ...MOD_CONFIG_FILES,
];
