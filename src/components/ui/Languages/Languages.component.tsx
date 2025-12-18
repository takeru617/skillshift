import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import styles from './Languages.module.scss';
import { ArrowIcon } from '../../../assets/icons/languages/ArrowIcon';

import { type ReactNode } from 'react';

export interface Language {
  icon: ReactNode;
  locale: string;
  label: string;
  id: number;
}

export interface LanguagesProps {
  languages: Language[];
  value: string;
  onChange?: (locale: string) => void;
}

export interface ArrowProps extends React.SVGProps<SVGSVGElement> {
  isOpen: boolean;
}

export const Languages: React.FC<LanguagesProps> = ({ languages }) => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const currentLang = () => languages.find(({ locale }) => locale === i18n.language);

  const handleToggle = () => setIsOpen(prev => !prev);

  const handleLink = (locale: string) => () => {
    i18n.changeLanguage(locale);
    setIsOpen(false);
  };

  return (
    <div className={styles.languages}>
      <div className={styles.main} onClick={handleToggle}>
        <div className={styles.item}>
          <button className={styles.link}>
            <span className={styles.icon}>{currentLang()?.icon}</span>
            <span className={`${styles.label} ${styles.active}`}>{currentLang()?.label}</span>
          </button>

          <div className={`${styles.arrow} ${isOpen ? styles.open : ''}`}>
            <ArrowIcon />
          </div>
        </div>
      </div>

      {isOpen && (
        <>
          <div className={styles.overlaid} onClick={handleToggle}></div>
          <ul className={`${styles.list} ${styles.visible}`}>
            {languages.map(({ icon, id, label, locale }) => (
              <li key={id} className={styles.item} onClick={handleLink(locale)}>
                <button className={styles.link}>
                  <span className={styles.icon}>{icon}</span>
                  <span
                    className={`${styles.label} ${i18n.language === locale ? styles.active : ''}`}
                  >
                    {label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};
