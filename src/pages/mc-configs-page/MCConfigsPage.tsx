// src/pages/mc-configs-page/MCConfigsPage.tsx

import { useEffect, useMemo, useState } from "react";
import { MC_CONFIG_FILES, MC_CONFIG_GROUPS } from "./data";
import {
  buildInitialBlockOpenMap,
  collectAllBlockIds,
  countEntriesByStatus,
  filterConfigBlocksByAge,
  filterConfigBlocksByModified,
} from "./lib/configTree";
import type {
  ChangeAgeTypes,
  ConfigCategory,
  McConfigFileData,
} from "./mc-configs.types";
import { AgeFilterBar } from "./ui/AgeFilterBar";
import { ConfigBlockCard } from "./ui/ConfigBlockCard";
import styles from "./MCConfigsPage.module.scss";

export const MCConfigsPage = () => {
  const [highContrast, setHighContrast] = useState(false);
  const [category, setCategory] = useState<ConfigCategory>("server");
  const [onlyModified, setOnlyModified] = useState(false);

  const categoryFiles = useMemo(() => {
    const group = MC_CONFIG_GROUPS.find((item) => item.category === category);
    return group?.files ?? MC_CONFIG_FILES;
  }, [category]);

  const [selectedFileId, setSelectedFileId] = useState<string>(
    () => categoryFiles[0]?.id ?? ""
  );

  const activeFile: McConfigFileData | undefined = useMemo(
    () =>
      categoryFiles.find((file) => file.id === selectedFileId) ??
      categoryFiles[0],
    [categoryFiles, selectedFileId]
  );

  const blocks = activeFile?.blocks ?? [];

  const [ageFilter, setAgeFilter] = useState<ChangeAgeTypes>("all");
  const [openMap, setOpenMap] = useState<Record<string, boolean>>(() =>
    buildInitialBlockOpenMap(blocks)
  );

  const allBlockIds = useMemo(() => collectAllBlockIds(blocks), [blocks]);
  const statusCounts = useMemo(() => countEntriesByStatus(blocks), [blocks]);

  const visibleBlocks = useMemo(() => {
    const byAge = filterConfigBlocksByAge(blocks, ageFilter);
    return filterConfigBlocksByModified(byAge, onlyModified);
  }, [blocks, ageFilter, onlyModified]);

  const allExpanded = useMemo(
    () => allBlockIds.length > 0 && allBlockIds.every((id) => openMap[id]),
    [allBlockIds, openMap]
  );

  const handleCategoryChange = (nextCategory: ConfigCategory) => {
    if (nextCategory === category) return;
    setCategory(nextCategory);
    const nextFiles =
      MC_CONFIG_GROUPS.find((item) => item.category === nextCategory)?.files ??
      [];
    setSelectedFileId(nextFiles[0]?.id ?? "");
  };

  const handleToggleBlock = (blockId: string) => {
    setOpenMap((prev) => ({
      ...prev,
      [blockId]: !prev[blockId],
    }));
  };

  const handleToggleAll = () => {
    const nextState = !allExpanded;
    setOpenMap(Object.fromEntries(allBlockIds.map((id) => [id, nextState])));
  };

  useEffect(() => {
    setOpenMap(buildInitialBlockOpenMap(blocks));
  }, [blocks]);

  if (!activeFile) {
    return (
      <main className={styles["mc-configs-page"]}>
        <div className={styles.container}>
          <div className={styles.content}>
            <p className={styles.description}>Список конфигов пуст.</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      className={styles["mc-configs-page"]}
      data-contrast={highContrast ? "high" : "normal"}
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.statusBadge}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>{activeFile.fileName}</span>
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.actionBtn}
              onClick={handleToggleAll}
            >
              {allExpanded ? "Свернуть всё" : "Развернуть всё"}
            </button>

            <button
              type="button"
              className={styles.actionBtn}
              aria-pressed={highContrast}
              onClick={() => setHighContrast((prev) => !prev)}
            >
              {highContrast ? "Контраст: высокий" : "Контраст: обычный"}
            </button>
          </div>
        </header>

        <nav className={styles.categoryBar} aria-label="Тип конфигов">
          {MC_CONFIG_GROUPS.map((group) => {
            const isActive = group.category === category;
            return (
              <button
                key={group.category}
                type="button"
                aria-pressed={isActive}
                className={`${styles.categoryBtn} ${
                  isActive ? styles.categoryBtnActive : ""
                }`}
                onClick={() => handleCategoryChange(group.category)}
              >
                {group.label} ({group.files.length})
              </button>
            );
          })}
        </nav>

        <div className={styles.fileBar} role="tablist" aria-label="Файлы конфигов">
          {categoryFiles.map((file) => {
            const isSelected = file.id === activeFile.id;
            return (
              <button
                key={file.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`${styles.fileTab} ${
                  isSelected ? styles.fileTabActive : ""
                }`}
                onClick={() => setSelectedFileId(file.id)}
              >
                {file.fileName}
              </button>
            );
          })}
        </div>

        <section className={styles.content} aria-label="Параметры конфига">
          <div className={styles.pageIntro}>
            <h1 className={styles.title}>
              {activeFile.title
                ? `${activeFile.title} — ${activeFile.fileName}`
                : activeFile.fileName}
            </h1>
            {activeFile.summary && (
              <p className={styles.description}>{activeFile.summary}</p>
            )}

            <div className={styles.legend} aria-label="Легенда статусов параметров">
              <span className={styles.legendTitle}>Давность изменений:</span>
              <span className={styles.legendItem} data-status="fresh">
                <i aria-hidden="true" /> новое
              </span>
              <span className={styles.legendItem} data-status="actual">
                <i aria-hidden="true" /> актуальные
              </span>
              <span className={styles.legendItem} data-status="aged">
                <i aria-hidden="true" /> старое
              </span>
              <span className={styles.legendItem} data-status="base">
                <i aria-hidden="true" /> база
              </span>
            </div>
          </div>

          <div className={styles.controlsRow}>
            <AgeFilterBar
              value={ageFilter}
              onChange={setAgeFilter}
              counts={statusCounts}
            />

            <button
              type="button"
              aria-pressed={onlyModified}
              className={`${styles.modifiedToggleBtn} ${
                onlyModified ? styles.modifiedToggleBtnActive : ""
              }`}
              onClick={() => setOnlyModified((prev) => !prev)}
            >
              Только изменённые от базы
            </button>
          </div>

          {visibleBlocks.length === 0 ? (
            <div className={styles.emptyFilterState}>
              <p>Нет параметров с выбранным статусом.</p>
              <button
                type="button"
                className={styles.resetFilterBtn}
                onClick={() => {
                  setAgeFilter("all");
                  setOnlyModified(false);
                }}
              >
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <div className={styles.blocksList}>
              {visibleBlocks.map((block) => (
                <ConfigBlockCard
                  key={block.id}
                  block={block}
                  depth={0}
                  openMap={openMap}
                  onToggle={handleToggleBlock}
                />
              ))}
            </div>
          )}
        </section>

        <footer className={styles.footer}>
          <span>
            <strong>Файлов:</strong> {MC_CONFIG_FILES.length} ·{" "}
            <strong>Блоков (всего):</strong> {allBlockIds.length}
          </span>
          <span>
            <strong>Kinland &copy; {new Date().getFullYear()}</strong>
          </span>
        </footer>
      </div>
    </main>
  );
};
