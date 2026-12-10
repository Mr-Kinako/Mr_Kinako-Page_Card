// src/shared/lib/storage/storage.ts

export const storage = {
  get(key: string): string | null {
    try {
      if (typeof window === "undefined") return null;
      return localStorage.getItem(key);
    } catch (e) {
      console.warn(`localStorage is not accessible:`, e);
      return null;
    }
  },

  set(key: string, value: string): void {
    try {
      if (typeof window === "undefined") return;
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn(`localStorage is not writable:`, e);
    }
  },

  remove(key: string): void {
    try {
      if (typeof window === "undefined") return;
      localStorage.removeItem(key);
    } catch (e) {
      console.warn(`localStorage is not removable:`, e);
    }
  },
};
