// src/widgets/navigation/AppNavigation.tsx

import { Fragment } from "react";
import { NavLink } from "react-router";
import { useTranslation } from "@/shared/lib/i18n";

import cn from "classnames";
import styles from "./AppNavigation.module.scss";

export const AppNavigation = ({
  isMedia,
  isFoxyBoard,
  isKinland,
}: {
  isMedia: boolean,
  isFoxyBoard: boolean,
  isKinland: boolean,
}) => {
  const { t } = useTranslation();

  const NAV_LINKS: {
    to: string;
    label: string;
    isTrue: boolean;
    end?: boolean;
  }[] = [
    { to: "/kinland", label: t("nav.kinland"), isTrue: isKinland },
    { to: "/", label: t("nav.home"), isTrue: true, end: true },
    { to: "/foxyboard", label: t("nav.foxyboard"), isTrue: isFoxyBoard },
    { to: "/media", label: t("nav.media"), isTrue: isMedia },
  ].filter((link) => link.isTrue);

  return (
    <nav className={cn(styles.navigationContainer)}>
      <div className={styles.navBubble}>
        {NAV_LINKS.map(({ to, label, end }, index) => (
          <Fragment key={to}>
            {index > 0 && <span className={styles.separator} />}

            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(styles.link, {
                  [styles.active]: isActive,
                })
              }
            >
              {label}
            </NavLink>
          </Fragment>
        ))}
      </div>
    </nav>
  );
};
