// src/pages/mc-configs-page/data/mods/index.ts

import type { McConfigFileData } from "../../mc-configs.types";
import { createServerConfig } from "./create-server";
import { createSifterServerConfig } from "./createsifter-server";
import { dndesiresServerConfig } from "./dndesires-server";
import { iafCommonConfig } from "./iaf-common";

export const MOD_CONFIG_FILES: McConfigFileData[] = [
  iafCommonConfig,
  dndesiresServerConfig,
  createServerConfig,
  createSifterServerConfig,
];
