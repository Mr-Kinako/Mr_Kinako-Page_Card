// src/pages/mc-configs-page/lib/changeStatus.ts

import type { ChangeAgeTypes } from "../mc-configs.types";

export type ChangeStatusKey = "fresh" | "actual" | "aged" | "base";

export interface ChangeStatusMeta {
  key: ChangeStatusKey;
  tier: ChangeAgeTypes;
  label: string;
}

const STATUS_MAP: Record<ChangeStatusKey, ChangeStatusMeta> = {
  fresh: {
    key: "fresh",
    tier: "fresh",
    label: "новое",
  },
  actual: {
    key: "actual",
    tier: "actual",
    label: "актуальное",
  },
  aged: {
    key: "aged",
    tier: "aged",
    label: "старое",
  },
  base: {
    key: "base",
    tier: "base",
    label: "базовое",
  },
};

export function resolveChangeStatus(
  status: ChangeStatusKey | string | undefined,
): ChangeStatusMeta | null {
  if (!status) {
    return null;
  }

  if (status in STATUS_MAP) {
    return STATUS_MAP[status as ChangeStatusKey];
  }

  return {
    key: "actual",
    tier: "actual",
    label: String(status),
  };
}
