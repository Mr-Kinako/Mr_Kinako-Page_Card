// src/shared/ui/Overlay/Overlay.tsx

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import cn from "classnames";

import s from "./Overlay.module.scss";

export interface OverlayProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  showCloseButton?: boolean;
  className?: string;
  contentClassName?: string;
  zIndex?: number;
}

const CLOSE_ANIMATION_MS = 300;

export const Overlay = ({
  isOpen,
  onClose,
  children,
  showCloseButton = false,
  className,
  contentClassName,
  zIndex,
}: OverlayProps) => {
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  const [isRendered, setIsRendered] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);

  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);

    if (isOpen) {
      setIsRendered(true);
      setIsClosing(false);

    } else if (isRendered) {
      setIsClosing(true);
    }
  };

  useEffect(() => {
    if (!isClosing) return;

    const timer = window.setTimeout(() => {
      setIsRendered(false);
      setIsClosing(false);
    }, CLOSE_ANIMATION_MS);

    return () => window.clearTimeout(timer);
  }, [isClosing]);

  // Закрытие по клавише Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isRendered) return null;

  return createPortal(
    <div
      className={cn(s.overlay, isClosing ? s.fadeOut : s.fadeIn, className)}
      style={zIndex ? { zIndex } : undefined}
      onClick={onClose}
    >
      <div className={cn(s.content, contentClassName)} onClick={(e) => e.stopPropagation()}>
        {showCloseButton && (
          <button type="button" className={s.closeBtn} onClick={onClose} aria-label="Close">
            ×
          </button>
        )}
        {children}
      </div>
    </div>,
    document.body,
  );
};
