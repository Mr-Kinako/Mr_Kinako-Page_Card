// src/pages/mc-configs-page/data/index.ts

import type { McConfigFileData } from "../mc-configs.types";
import { serverPropertiesConfig } from "./server.properties";
import { iafCommonConfig } from "./iaf-common";
import { dndesiresServerConfig } from "./dndesires-server";
import { createServerConfig } from "./create-server";
import { createSifterServerConfig } from "./createsifter-server";

export const MC_CONFIG_FILES: McConfigFileData[] = [
  serverPropertiesConfig,
  iafCommonConfig,
  dndesiresServerConfig,
  createServerConfig,
  createSifterServerConfig,
];
