// src/pages/mc-configs-page/ui/ParamMenuButtons.tsx

import type { MouseEvent } from "react";

import styles from "../MCConfigsPage.module.scss";

interface ParamMenuButtonProps {
  onOpen: (coords: { x: number; y: number }) => void;
  label?: string;
}

export const ParamMenuButton = ({
  onOpen,
  label = "Действия с параметром",
}: ParamMenuButtonProps) => {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    const rect = event.currentTarget.getBoundingClientRect();
    onOpen({
      x: Math.round(rect.left),
      y: Math.round(rect.bottom + 4),
    });
  };

  return (
    <button
      type="button"
      className={styles.paramMenuBtn}
      aria-label={label}
      title={label}
      onClick={handleClick}
    >
      ...
    </button>
  );
};
