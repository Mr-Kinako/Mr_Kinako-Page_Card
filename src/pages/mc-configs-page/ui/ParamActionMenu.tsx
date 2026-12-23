// src/pages/mc-configs-page/ui/ParamActionMenu.tsx

import { useEffect } from "react";
import type { ConfigEntry } from "../mc-configs.types";

import styles from "../MCConfigsPage.module.scss";

interface ParamActionMenuProps {
  entry: ConfigEntry;
  formattedValue: string;
  position: { x: number; y: number } | null;
  onClose: () => void;
  onCopied?: (message: string) => void;
}

const copyText = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_error) {
    // fallback is below
  }

  try {
    const textarea = document.createElement("textarea");

    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";

    document.body.appendChild(textarea);
    textarea.select();

    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);

    return ok;
  } catch (_error) {
    return false;
  }
};

export const ParamActionMenu = ({
  entry,
  formattedValue,
  position,
  onClose,
  onCopied,
}: ParamActionMenuProps) => {
  useEffect(() => {
    if (!position) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [position, onClose]);

  if (!position) return null;

  const handleCopy = async (text: string, label: string) => {
    const ok = await copyText(text);
    onClose();
    if (ok && onCopied) {
      onCopied(label);
    }
  };

  return (
    <>
      <div
        className={styles.menuBackdrop}
        onClick={onClose}
        onContextMenu={(event) => {
          event.preventDefault();
          onClose();
        }}
      />

      <div
        className={styles.actionMenu}
        role="menu"
        style={{ top: position.y, left: position.x }}
      >
        <button
          type="button"
          role="menuitem"
          className={styles.actionMenuItem}
          onClick={() =>
            void handleCopy(formattedValue, `Скопировано значение: ${formattedValue}`)
          }
        >
          Копировать значение
        </button>

        <button
          type="button"
          role="menuitem"
          className={styles.actionMenuItem}
          onClick={() => {
            const fullLine = `${entry.key} = ${formattedValue}`;
            void handleCopy(fullLine, `Скопировано: ${fullLine}`);
          }}
        >
          Копировать свойство ({entry.key} = ...)
        </button>
      </div>
    </>
  );
};
