import styles from './Footer.module.scss';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerMain}>
          <div className={styles.footerLeft}>
            <p>{t('footer.copyright')}</p>
            <Link to="https://aqmaral.offiwebsite.com">{t('footer.companySite')}</Link>
          </div>
          <div className={styles.footerRight}>
            <Link to="/public-offer">{t('footer.publicOffer')}</Link>
            <Link to="/privacy-policy">{t('footer.privacyPolicy')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
