// src/pages/mc-configs-page/lib/configTree.ts

import type { ConfigBlockData } from "../mc-configs.types";

export function collectAllBlockIds(blocks: ConfigBlockData[]): string[] {
  const ids: string[] = [];

  const walk = (nodes: ConfigBlockData[]) => {
    for (const node of nodes) {
      ids.push(node.id);
      if (node.children?.length) {
        walk(node.children);
      }
    }
  };

  walk(blocks);
  return ids;
}

export function buildInitialBlockOpenMap(
  blocks: ConfigBlockData[]
): Record<string, boolean> {
  const map: Record<string, boolean> = {};

  const walk = (nodes: ConfigBlockData[]) => {
    for (const node of nodes) {
      map[node.id] = Boolean(node.defaultOpen);
      if (node.children?.length) {
        walk(node.children);
      }
    }
  };

  walk(blocks);
  return map;
}

export function countBlockEntriesRecursive(block: ConfigBlockData): number {
  const ownCount = block.entries?.length ?? 0;
  const childrenCount = (block.children ?? []).reduce(
    (sum, child) => sum + countBlockEntriesRecursive(child),
    0
  );
  return ownCount + childrenCount;
}
