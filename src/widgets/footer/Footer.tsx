// src/widgets/footer/Footer.tsx

import { appData } from "@/shared/config/app";
import { useTranslation } from "@/shared/lib/i18n";
import { MangoIcon } from "@/shared/ui/icons";
import styles from "./Footer.module.scss";

export const Footer = () => {
  const { t } = useTranslation();
  const years: string = `${new Date().getFullYear()}`;
  const ownerNickname: string = "Mr_Kinako";

  return (
    <footer className={styles.footer}>
      <p className={styles.copyright}>
        &copy; {years} {ownerNickname}
      </p>

      <p className={styles.madeWith}>
        {t("footer.madeWith").replace("🥭", "").trim()}{" "}
        <span className={styles.mangoIcon} aria-label="mango">
          <MangoIcon customStyle={styles.mangoSvg} />
        </span>
      </p>

      <p className={styles.license}>
        {t("footer.license")} •{" "}
        <a
          className={styles.sourceCode}
          href={appData.githubLink}
          target="_blank"
          rel="noreferrer"
        >
          {t("footer.sourceCode")}
        </a>
      </p>
    </footer>
  );
};
