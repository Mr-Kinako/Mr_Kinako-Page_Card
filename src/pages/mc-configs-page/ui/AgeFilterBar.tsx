// src/pages/mc-configs-page/ui/AgeFilterBar.tsx

import { AgeFilterBarProps, ChangeAgeTypes } from "../mc-configs.types";
import styles from "../MCConfigsPage.module.scss";

const AGE_FILTER_OPTIONS: Array<{ id: ChangeAgeTypes; label: string }> = [
  { id: "all", label: "все" },
  { id: "fresh", label: "новое" },
  { id: "actual", label: "актуальное" },
  { id: "aged", label: "старое" },
  { id: "base", label: "базовое" },
];

export const AgeFilterBar = ({
  value,
  onChange,
  counts,
}: AgeFilterBarProps) => (
  <div className={styles.filterBar} role="group" aria-label="Фильтр по статусу">
    {AGE_FILTER_OPTIONS.map((opt) => {
      const active = value === opt.id;
      return (
        <button
          key={opt.id}
          type="button"
          className={`${styles.filterBtn} ${active ? styles.filterBtnActive : ""}`}
          aria-pressed={active}
          onClick={() => onChange(opt.id)}
        >
          {opt.label}{" "}
          <span className={styles.blockCount}>({counts[opt.id]})</span>
        </button>
      );
    })}
  </div>
);
