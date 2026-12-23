// scripts/validate-mc-configs.ts

import { MC_CONFIG_FILES } from "../src/pages/mc-configs-page/data";
import type {
  ConfigBlockData,
  McConfigFileData,
} from "../src/pages/mc-configs-page/mc-configs.types";

const VALID_STATUSES = new Set(["fresh", "actual", "aged", "base"]);

let errors = 0;
let warnings = 0;

const checkBlock = (block: ConfigBlockData, fileName: string, seenBlockIds: Set<string>) => {
  if (!block.id || typeof block.id !== "string") {
    console.error(`[${fileName}] Блок без строкового id.`);
    errors += 1;
  } else if (seenBlockIds.has(block.id)) {
    console.error(`[${fileName}] Дублирующийся id блока: "${block.id}".`);
    errors += 1;
  } else {
    seenBlockIds.add(block.id);
  }

  const seenKeys = new Set<string>();
  for (const entry of block.entries ?? []) {
    if (!entry.key || typeof entry.key !== "string") {
      console.error(`[${fileName}:${block.id ?? "?"}] Параметр без key.`);
      errors += 1;
      continue;
    }

    if (seenKeys.has(entry.key)) {
      console.error(
        `[${fileName}:${block.id}] Дублирующийся ключ "${entry.key}" в одном блоке.`,
      );
      errors += 1;
    }
    seenKeys.add(entry.key);

    if (entry.status !== undefined && !VALID_STATUSES.has(entry.status)) {
      console.error(
        `[${fileName}:${block.id}.${entry.key}] Неизвестный status: "${String(entry.status)}".`,
      );
      errors += 1;
    }

    if (
      entry.defaultValue !== undefined &&
      Array.isArray(entry.value) !== Array.isArray(entry.defaultValue)
    ) {
      console.error(
        `[${fileName}:${block.id}.${entry.key}] Несовпадение типа value и defaultValue (массив vs примитив).`,
      );
      errors += 1;
    }

    if (!entry.description) {
      warnings += 1;
    }
  }

  for (const child of block.children ?? []) {
    checkBlock(child, fileName, seenBlockIds);
  }
};

const checkFile = (file: McConfigFileData) => {
  const seenBlockIds = new Set<string>();
  for (const block of file.blocks ?? []) {
    checkBlock(block, file.fileName || file.id, seenBlockIds);
  }
};

for (const file of MC_CONFIG_FILES) {
  checkFile(file);
}

console.log(
  `Проверка завершена: ошибок — ${errors}, предупреждений (пустые description) — ${warnings}.`,
);

if (errors > 0) {
  process.exit(1);
}
