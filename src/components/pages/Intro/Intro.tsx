import styles from './Intro.module.scss';
import ImageIntro from '../../../assets/images/girl1.png';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const Intro = () => {
  const { t } = useTranslation();
  return (
    <section className={`${styles.introStyled}`}>
      <div className={styles.introContent}>
        <div className={styles.introTitle}>{t('intro.title')}</div>
        <div className={styles.introText}>{t('intro.text')}</div>
        <Link to="https://wa.me/77009009798">
          <button className={styles.introButton}>{t('intro.button')}</button>
        </Link>
      </div>
      <div className={styles.introImage}>
        <img src={ImageIntro} alt="girl_image" />
      </div>
      <div className={styles.introInfo}>{t('intro.info')}</div>
    </section>
  );
};
