// src/pages/mc-configs-page/lib/configTree.ts

import type { ChangeAgeTypes, ConfigBlockData, ConfigEntry } from "../mc-configs.types";

const normalizeComparableValue = (value: ConfigEntry["value"]): string =>
  Array.isArray(value) ? JSON.stringify(value) : JSON.stringify(value ?? null);

export function isEntryModifiedFromDefault(entry: ConfigEntry): boolean {
  if (entry.defaultValue !== undefined) {
    if (entry.status === "base") return false;
    return (
      normalizeComparableValue(entry.value) !==
      normalizeComparableValue(entry.defaultValue)
    );
  }

  return entry.status === "fresh" || entry.status === "actual" || entry.status === "aged";
}

export function filterConfigBlocksByModified(
  blocks: ConfigBlockData[],
  onlyModified: boolean,
): ConfigBlockData[] {
  if (!onlyModified) {
    return blocks;
  }

  const result: ConfigBlockData[] = [];

  for (const block of blocks) {
    const filteredEntries = (block.entries ?? []).filter(
      isEntryModifiedFromDefault
    );
    const filteredChildren = block.children?.length
      ? filterConfigBlocksByModified(block.children, true)
      : [];

    if (filteredEntries.length > 0 || filteredChildren.length > 0) {
      result.push({
        ...block,
        entries: filteredEntries,
        children: filteredChildren,
      });
    }
  }

  return result;
}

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

export function filterConfigBlocksByAge(
  blocks: ConfigBlockData[],
  filter: ChangeAgeTypes,
): ConfigBlockData[] {
  if (filter === "all") {
    return blocks;
  }

  const filterNode = (node: ConfigBlockData): ConfigBlockData | null => {
    const filteredEntries = node.entries?.filter(
      (entry) => entry.status === filter
    );
    const filteredChildren = node.children
      ?.map(filterNode)
      .filter((child): child is ConfigBlockData => child !== null);

    if (!filteredEntries?.length && !filteredChildren?.length) {
      return null;
    }

    return {
      ...node,
      entries: filteredEntries,
      children: filteredChildren,
    };
  };

  return blocks
    .map(filterNode)
    .filter((block): block is ConfigBlockData => block !== null);
}

export function countEntriesByStatus(
  blocks: ConfigBlockData[]
): Record<ChangeAgeTypes, number> {
  const result: Record<ChangeAgeTypes, number> = {
    all: 0,
    fresh: 0,
    actual: 0,
    aged: 0,
    base: 0,
  };

  const walk = (nodes: ConfigBlockData[]) => {
    for (const node of nodes) {
      for (const entry of node.entries ?? []) {
        result.all += 1;
        if (
          entry.status === "fresh" ||
          entry.status === "actual" ||
          entry.status === "aged" ||
          entry.status === "base"
        ) {
          result[entry.status] += 1;
        }
      }
      if (node.children?.length) {
        walk(node.children);
      }
    }
  };

  walk(blocks);
  return result;
}
