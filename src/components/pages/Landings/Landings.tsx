import { Link } from 'react-router-dom';
import { landings } from './Landings.data';
import styles from './Landings.module.scss';
import { LogoIcon } from '../../../assets/icons/header/LogoIcon';
import { Languages } from '../../ui/Languages/Languages.component';
import { useState } from 'react';
import { languages } from '../../ui/Languages/Languages.data';

export const Landings = () => {
  const [locale, setLocale] = useState('en');
  return (
    <div className={styles.landingsStyled}>
      <div className={styles.landingsHeader}>
        <div className={styles.logo}>
          <LogoIcon />
        </div>
        <Languages languages={languages} value={locale} onChange={setLocale} />
      </div>
      <div className={styles.container}>
        <div className={styles.inner}>
          <div className={styles.title}>Лендинги</div>
          <ul>
            {landings.landings.map(item => (
              <Link key={item.id} to={item.link}>
                <li>{item.name}</li>
              </Link>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
