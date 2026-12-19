// src/pages/mc-configs-page/data/server/index.ts

import type { McConfigFileData } from "../../mc-configs.types";
import { bukkitYmlConfig } from "./bukkit.yml";
import { paperGlobalYmlConfig } from "./paper-global.yml";
import { paperWorldDefaultsYmlConfig } from "./paper-world-defaults.yml";
import { pufferfishYmlConfig } from "./pufferfish.yml";
import { purpurYmlConfig } from "./purpur.yml";
import { serverPropertiesConfig } from "./server.properties";
import { spigotYmlConfig } from "./spigot.yml";
import { youerYmlConfig } from "./youer.yml";

export const SERVER_CONFIG_FILES: McConfigFileData[] = [
  serverPropertiesConfig,
  bukkitYmlConfig,
  spigotYmlConfig,
  paperGlobalYmlConfig,
  paperWorldDefaultsYmlConfig,
  pufferfishYmlConfig,
  purpurYmlConfig,
  youerYmlConfig,
];
