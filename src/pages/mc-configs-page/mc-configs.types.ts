// src/pages/mc-configs-page/mc-configs.types.ts

import type { ChangeStatusKey } from "./lib/changeStatus";

export type ConfigCategory = "server" | "mods";
export type ChangeAgeTypes = "all" | "fresh" | "actual" | "aged" | "base";

export type ConfigPrimitiveValue = string | number | boolean;
export type ConfigEntryValue = ConfigPrimitiveValue | ConfigPrimitiveValue[];

export interface McConfigGroup {
  category: ConfigCategory;
  label: string;
  files: McConfigFileData[];
}

export interface ConfigEntry {
  key: string;
  value: ConfigEntryValue;
  defaultValue?: ConfigEntryValue;
  range?: string;
  description?: string;
  status?: ChangeStatusKey;
}

export interface ConfigBlockData {
  id: string;
  title: string;
  subtitle?: string;
  entries?: ConfigEntry[];
  children?: ConfigBlockData[];
  defaultOpen?: boolean;
}

export interface McConfigFileData {
  id: string;
  fileName: string;
  title?: string;
  summary?: string;
  blocks: ConfigBlockData[];
}

export interface AgeFilterBarProps {
  value: ChangeAgeTypes;
  onChange: (next: ChangeAgeTypes) => void;
  counts: Record<ChangeAgeTypes, number>;
}
