// src/pages/DiscordServers/Kinland/KinlandAuthContext.tsx

import React, { useState, useCallback, useEffect } from "react";
import { useNavigate } from "react-router";
import { kinlandApi } from "./api/kinlandApi";
import type { DiscordUser } from "./api/types";
import { KinlandAuthContext } from "./useKinlandAuth";

export const KinlandAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<DiscordUser | null>(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [isAuthOverlayOpen, setIsAuthOverlayOpen] = useState(false);
  const navigate = useNavigate();

  const isAuthenticated = !!user;

  const refreshUser = useCallback(async () => {
    setIsLoadingUser(true);
    try {
      const userData = await kinlandApi.getMe();
      setUser(userData);
      return userData;
    } catch {
      setUser(null);
      return null;
    } finally {
      setIsLoadingUser(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    kinlandApi
      .getMe()
      .then((userData) => {
        if (cancelled) return;
        setUser(userData);
      })
      .catch(() => {
        if (!cancelled) return;
        setUser(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoadingUser(false);
      });

      return () => {
        cancelled = true;
      };
  }, []);

  const openAuthModal = useCallback(() => {
    if (!isAuthenticated) {
      setIsAuthOverlayOpen(true);
    }
  }, [isAuthenticated]);

  const closeAuthModal = useCallback(() => {
    setIsAuthOverlayOpen(false);
  }, []);

  const executeWithAuth = useCallback(
    (action: () => void) => {
      if (isAuthenticated) {
        action();
      } else {
        setIsAuthOverlayOpen(true);
      }
    },
    [isAuthenticated],
  );

  const logout = useCallback(async () => {
    try {
      await kinlandApi.logout();
      setUser(null);
      setIsAuthOverlayOpen(false);
      navigate("/kinland", { replace: true });
    } catch (err) {
      console.error("[Logout Error]:", err);
    }
  }, [navigate]);

  return (
    <KinlandAuthContext.Provider
      value={{
        user,
        isLoadingUser,
        isAuthenticated,
        isAuthOverlayOpen,
        openAuthModal,
        closeAuthModal,
        executeWithAuth,
        setUser,
        refreshUser,
        logout,
      }}
    >
      {children}
    </KinlandAuthContext.Provider>
  );
};
