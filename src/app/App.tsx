// src/App.tsx

import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router";

// import { Home } from "@/pages/Home";
import { Media } from "@/pages/Media";
import { FoxyBoard } from "@/pages/FoxyBoard";
import {
  Kinland,
  KinlandProfile,
  // KinlandMembersList,
  DiscordCallback,
  KinlandLayout,
} from "@/pages/DiscordServers/Kinland";

// import { AppNavigation } from "@/widgets/navigation/AppNavigation";
// import { LanguageSwitcher } from "./features/switch-language/LanguageSwitcher";

import { KinlandAuthProvider } from "@/pages/DiscordServers/Kinland";
import { TempFreeze } from "@/pages/TempFreeze";
import { isMedia, isFoxyBoard, isKinland } from "./tumblers";
import { MCConfigsPage } from "@/pages/mc-configs-page";

import styles from "./App.module.scss";

const MainLayout = () => {
  return (
    <>
      {/* <AppNavigation
        isMedia={isMedia}
        isFoxyBoard={isFoxyBoard}
        isKinland={isKinland}
      /> */}
      {/* <LangSwitcher /> */}

      <main className={styles.appContent}>
        <Outlet />
      </main>
    </>
  );
};

const KinlandMainLayout = () => {
  return (
    <>
      <main className={styles.appContent}>
        <Outlet />
      </main>
    </>
  );
};

export function Application() {
  return (
    <div className={styles.appWrapper}>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/">
              {/* <Route index element={<Home />} /> */}
              <Route index element={<TempFreeze />} />

              {isFoxyBoard && (
                <Route path="foxyboard" element={<FoxyBoard isTrue={isFoxyBoard} />} />
              )}
              {isMedia && <Route path="media" element={<Media isTrue={isMedia} />} />}
            </Route>

            <Route path="mc-configs" element={<MCConfigsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" />} />

          <Route element={<KinlandMainLayout />}>
            {isKinland && (
              <Route
                path="/kinland"
                element={
                  <KinlandAuthProvider>
                    <KinlandLayout />
                  </KinlandAuthProvider>
                }
              >
                <Route index element={<Kinland isTrue={isKinland} />} />

                {/* Поддержка обеих вариаций URI редиректа */}
                <Route path="auth/callback" element={<DiscordCallback />} />
                <Route path="callback" element={<DiscordCallback />} />

                {/* Роуты профиля и участников */}
                <Route path="profile" element={<KinlandProfile />} />
                <Route path="profile/:id" element={<KinlandProfile />} />
                {/* <Route path="members" element={<KinlandMembersList />} /> */}
              </Route>
            )}
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}
