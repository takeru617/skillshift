import styles from './Lead.module.scss';
import { timeSlots } from './Lead.data';
import { LogoIcon } from '../../../assets/icons/header/LogoIcon';
import leadImage from '../../../assets/images/leadImage.png';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export const Lead = () => {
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
    <div className={styles.leadStyled}>
      <div className={styles.leadContainer}>
        <div className={styles.leadInner}>
          <div className={styles.leadLogo}>
            <Link to="/">
              <LogoIcon />
            </Link>
          </div>
          <div className={styles.leadBlock}>
            <div className={styles.leadTitle}>
              {t('lead.title')} <span>Flutter</span> {t('lead.subtitle')}
            </div>
            <div className={styles.leadImage}>
              <img src={leadImage} alt="Lead" />
            </div>
            <div className={styles.leadInfo}>{t('lead.info')}</div>
            <ul className={styles.timeButtons}>
              {timeSlots.map(slot => (
                <li key={slot}>
                  <button className={styles.timeButton} onClick={handleClick}>
                    {slot}
                  </button>
                </li>
              ))}
            </ul>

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
    </div>
  );
};
