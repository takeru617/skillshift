import styles from './Header.module.scss';
import { LogoIcon } from '../../assets/icons/header/LogoIcon';
import { WhatsAppIcon } from '../../assets/icons/header/WhatsAppIcon';
import { TelegramIcon } from '../../assets/icons/header/TelegramIcon';
import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <header className={styles.headerStyled}>
      <div className={styles.headerContainer}>
        <div className={styles.headerInner}>
          <div className={styles.headerLogo}>
            <Link to="/">
              <LogoIcon />
            </Link>
          </div>

          <div className={styles.headerContent}>
            <div className={styles.headerContacts}>
              <Link to="https://wa.me/77009009798">
                <WhatsAppIcon />
              </Link>
              <Link to="https://t.me/info_offiwebsite">
                <TelegramIcon />
              </Link>
              <Link
                target="_blank"
                rel="noopener noreferrer"
                to="tel:+77009009798"
                className={styles.headerPhoneNumber}
              >
                +7 700 900 9798
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
