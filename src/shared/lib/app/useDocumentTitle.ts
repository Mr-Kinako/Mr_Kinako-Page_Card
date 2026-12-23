// src/shared/lib/app/useDocumentTitle.ts

import { useEffect } from "react";
import { appData } from "@/shared/config/app";

const BASE_TITLE = appData.appName;

export const useDocumentTitle = (title: string) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    return () => {
      // Возвращаем заголовок только если следующий экран ещё не поставил свой
      if (document.title === title) {
        document.title = previousTitle || BASE_TITLE;
      }
    };
  }, [title]);
};
