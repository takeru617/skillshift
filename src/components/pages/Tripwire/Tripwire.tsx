import styles from './Tripwire.module.scss';
import tripwireImage from '../../../assets/images/tripwireImage.png';
import { LogoIcon } from '../../../assets/icons/header/LogoIcon';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export const Tripwire = () => {
  const { t } = useTranslation();
  const [checked, setChecked] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleClick = () => {
    if (!checked) {
      setShowError(true);
    } else {
      window.location.href = 'https://wa.me/77009009798';
    }
  };

  return (
    <div className={styles.tripwireStyled}>
      <div className={styles.tripwireInner}>
        <div className={styles.logo}>
          <Link to="/">
            <LogoIcon />
          </Link>
        </div>
        <div className={styles.container}>
          <h1 className={styles.title}>
            {t('tripwire.titleStart')} <span>Flutter</span>
            {t('tripwire.titleMiddle')}
            <span>
              <strong>{t('tripwire.price')}</strong>
            </span>
          </h1>
          <div>
            <img src={tripwireImage} alt="Flutter logo" />
          </div>

          <button className={styles.button} onClick={handleClick}>
            {t('tripwire.button')}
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
