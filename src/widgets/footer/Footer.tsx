import { useTranslation } from "@/shared/lib/i18n";
import styles from "./Footer.module.scss";
import { appData } from "@/shared/config/app";
import { MangoIcon } from "@/shared/ui/icons";

export const Footer = () => {
  const { t } = useTranslation();
  const rel: string = "noreferrer";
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
        <a className={styles.sourceCode} href={appData.githubLink} target="_blank" rel={rel}>
          {t("footer.sourceCode")}
        </a>
      </p>
    </footer>
  );
};
