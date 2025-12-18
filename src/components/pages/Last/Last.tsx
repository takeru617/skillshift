import styles from './Last.module.scss';
import ImageLast from '../../../assets/images/girl2.png';
import ArrowLast from '../../../assets/images/arrow.png';
import { Link } from 'react-router-dom';
import { ArrowIconLast } from '../../../assets/icons/last/ArrowIconLast';
import { ArrowIconTablet } from '../../../assets/icons/last/ArrowIconTablet';
import { useTranslation, Trans } from 'react-i18next';

export const Last = () => {
  const { t } = useTranslation();

  return (
    <section className={styles.lastStyled}>
      <div className={styles.lastContent}>
        <div className={styles.lastTitle}>
          <Trans i18nKey="last.title">
            Сделай первый шаг к карьере <span>Flutter-разработчика</span>
          </Trans>
        </div>

        <div className={styles.lastText}>{t('last.text')}</div>

        <Link to="https://wa.me/77009009798">
          <button className={styles.lastButton}>{t('last.button')}</button>
        </Link>

        <img src={ArrowLast} alt="Arrow" className={styles.lastArrowImage} />
        <div className={styles.lastArrowImageSmall}>
          <ArrowIconLast />
        </div>
        <div className={styles.lastArrowImageTablet}>
          <ArrowIconTablet />
        </div>
      </div>

      <div className={styles.lastImage}>
        <img src={ImageLast} alt="Girl" />
      </div>
    </section>
  );
};
