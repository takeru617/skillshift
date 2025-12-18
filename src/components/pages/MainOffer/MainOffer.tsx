import styles from './MainOffer.module.scss';
import mainOfferImage from '../../../assets/images/mainOfferImage.png';
import { LogoIcon } from '../../../assets/icons/header/LogoIcon';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export const MainOffer = () => {
  const { t } = useTranslation();
  const [checked, setChecked] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleClick = () => {
    if (!checked) {
      setShowError(true);
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div className={styles.mainOfferStyled}>
      <div className={styles.mainOfferInner}>
        <div className={styles.logo}>
          <Link to="/">
            <LogoIcon />
          </Link>
        </div>
        <div className={styles.container}>
          <h1 className={styles.title}>
            <span className={styles.titleHead}>
              {t('mainOffer.titleStart')} <span className={styles.titleBlue}>Flutter</span>
              {t('mainOffer.titleMiddle')}
            </span>
            <br />
            {t('mainOffer.subtitle')}
          </h1>

          <div>
            <img src={mainOfferImage} alt="Flutter logo" />
          </div>

          <button className={styles.button} onClick={handleClick}>
            {t('mainOffer.button')}
          </button>

          <label className={styles.checkboxWrapper}>
            <input
              type="checkbox"
              checked={checked}
              onChange={() => {
                setChecked(!checked);
                if (showError) setShowError(false);
              }}
              className={styles.checkbox}
            />
            <div className={styles.text}>
              Я ознакомлен/а с{' '}
              <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
                Политикой Конфиденциальности
              </a>{' '}
              и{' '}
              <a href="/public-offer" target="_blank" rel="noopener noreferrer">
                Публичной оффертой
              </a>
            </div>
          </label>

          {showError && (
            <div className={styles.errorMessage}>
              Пожалуйста, подтвердите согласие с условиями перед продолжением.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
