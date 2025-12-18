import styles from './PublicOffer.module.scss';
import { useOffers } from './PublicOffer.data';
import { useTranslation } from 'react-i18next';

export interface Offer {
  title: string;
  text: string[];
}

export const PublicOffer = () => {
  const offers = useOffers();
  const { t } = useTranslation();

  return (
    <div className={styles.offersStyled}>
      <div className={styles.offersContainer}>
        <h1 className={styles.offerMainTitle}>{t('publicOffer.title')}</h1>
        <ul className={styles.offersList}>
          {offers.map((offer, index) => (
            <li key={index} className={styles.offersItem}>
              <div className={styles.offersTitle}>{offer.title}</div>
              <ul className={styles.offersText}>
                {offer.text.map((line, i) => (
                  <li key={i} className={styles.offersText}>
                    {line}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
