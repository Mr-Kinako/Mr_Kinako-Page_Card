// src/pages/mc-configs-page/ui/ConfigSectionCard.tsx

import { useId, useState, type CSSProperties } from "react";
import { resolveChangeStatus } from "../lib/changeStatus";
import { countBlockEntriesRecursive } from "../lib/configTree";
import type { ConfigBlockData, ConfigEntry } from "../mc-configs.types";
import { ParamMenuButton } from "./ParamMenuButtons";
import { ParamActionMenu } from "./ParamActionMenu";

import styles from "../MCConfigsPage.module.scss";

interface ConfigBlockCardProps {
  block: ConfigBlockData;
  depth?: number;
  openMap: Record<string, boolean>;
  onToggle: (blockId: string) => void;
}

interface ConfigEntryRowProps {
  entry: ConfigEntry;
  formattedValue: string;
  formattedDefault?: string;
  isModified: boolean;
  status: ReturnType<typeof resolveChangeStatus>;
}

const formatConfigValue = (val: ConfigEntry["value"]): string =>
  Array.isArray(val) ? `[${val.join(", ")}]` : String(val);

const ConfigEntryRow = ({
  entry,
  formattedValue,
  formattedDefault,
  isModified,
  status,
}: ConfigEntryRowProps) => {
  const [menuPos, setMenuPos] = useState<{ x: number; y: number } | null>(null);

  return (
    <li
      className={styles.paramItem}
      data-status={status?.key}
      onContextMenu={(event) => {
        event.preventDefault();
        setMenuPos({ x: event.clientX, y: event.clientY });
      }}
    >
      <div className={styles.paramTopRow}>
        <div className={styles.paramAssign}>
          <code className={styles.paramKey}>{entry.key}</code>
          <span className={styles.paramEquals}>=</span>
          <code
            className={`${styles.paramValue} ${
              isModified ? styles.paramModified : ""
            }`}
          >
            {formattedValue}
          </code>
        </div>

        <div className={styles.paramActions}>
          {status && (
            <span
              className={styles.statusBadge}
              data-status={status.key}
              title={`Статус изменения: ${status.label}`}
            >
              {status.label}
            </span>
          )}
          <ParamMenuButton onOpen={setMenuPos} />
        </div>
      </div>

      {(entry.description || formattedDefault !== undefined || entry.range) && (
        <div className={styles.paramMeta}>
          {entry.description && (
            <p className={styles.paramDesc}>{entry.description}</p>
          )}
          <div className={styles.paramConstraints}>
            {formattedDefault !== undefined && (
              <span>Default: {formattedDefault}</span>
            )}
            {entry.range && <span>Range: {entry.range}</span>}
          </div>
        </div>
      )}

      <ParamActionMenu
        entry={entry}
        formattedValue={formattedValue}
        position={menuPos}
        onClose={() => setMenuPos(null)}
      />
    </li>
  )
}

export const ConfigBlockCard = ({
  block,
  depth = 0,
  openMap,
  onToggle,
}: ConfigBlockCardProps) => {
  const panelId = useId();
  const isOpen = Boolean(openMap[block.id]);
  const entries = block.entries ?? [];
  const children = block.children ?? [];
  const totalParams = countBlockEntriesRecursive(block);
  const hasChildren = children.length > 0;

  return (
    <article
      className={styles.blockCard}
      data-depth={depth}
      style={{ "--nest-depth": depth } as CSSProperties}
    >
      <h2 className={styles.blockHeading}>
        <button
          type="button"
          id={`${panelId}-trigger`}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className={styles.blockTrigger}
          onClick={() => onToggle(block.id)}
        >
          <span className={styles.blockTitleGroup}>
            <span className={styles.blockTitle}>
              <span className={styles.chevron} aria-hidden="true">
                {isOpen ? "[-]" : "[+]"}
              </span>
              {block.title}
            </span>
            {block.subtitle && (
              <span className={styles.blockSubtitle}>{block.subtitle}</span>
            )}
          </span>

          <span className={styles.blockMetaRight}>
            {hasChildren && (
              <span className={styles.subBlocksBadge}>
                {children.length} {children.length === 1 ? "block" : "blocks"}
              </span>
            )}
            <span className={styles.entryCount}>
              {totalParams} {totalParams === 1 ? "param" : "params"}
            </span>
          </span>
        </button>
      </h2>

      {isOpen && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={`${panelId}-trigger`}
          className={styles.blockBody}
        >
          {entries.length > 0 && (
            <ul className={styles.paramList}>
              {entries.map((entry) => {
                const formattedValue = formatConfigValue(entry.value);
                const formattedDefault =
                  entry.defaultValue !== undefined
                    ? formatConfigValue(entry.defaultValue)
                    : undefined;
                const isModified =
                  formattedDefault !== undefined &&
                  formattedValue !== formattedDefault;
                const status =
                  entry.status !== undefined
                    ? resolveChangeStatus(entry.status)
                    : null;

                return (
                  <ConfigEntryRow
                    key={entry.key}
                    entry={entry}
                    formattedValue={formattedValue}
                    formattedDefault={formattedDefault}
                    isModified={isModified}
                    status={status}
                  />
                );
              })}
            </ul>
          )}

          {hasChildren && (
            <div className={styles.childrenList}>
              {children.map((childBlock) => (
                <ConfigBlockCard
                  key={childBlock.id}
                  block={childBlock}
                  depth={depth + 1}
                  openMap={openMap}
                  onToggle={onToggle}
                />
              ))}
            </div>
          )}

          {entries.length === 0 && !hasChildren && (
            <p className={styles.emptyState}>В этом блоке нет параметров.</p>
          )}
        </div>
      )}
    </article>
  );
};
