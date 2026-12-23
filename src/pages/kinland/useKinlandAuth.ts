// src/pages/DiscordServers/Kinland/useKinlandAuth.ts

import type React from "react";
import { createContext, useContext } from "react";
import type { DiscordUser } from "./api/types";

export interface KinlandAuthContextType {
  user: DiscordUser | null;
  isLoadingUser: boolean;
  isAuthenticated: boolean;
  isAuthOverlayOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  executeWithAuth: (action: () => void) => void;
  setUser: React.Dispatch<React.SetStateAction<DiscordUser | null>>;
  refreshUser: () => Promise<DiscordUser | null>;
  logout: () => Promise<void>;
}

export const KinlandAuthContext = createContext<KinlandAuthContextType | undefined>(undefined);

export const useKinlandAuth = () => {
  const context = useContext(KinlandAuthContext);
  if (!context) {
    throw new Error("useKinlandAuth должен использоваться внутри KinlandAuthProvider");
  }
  return context;
};
