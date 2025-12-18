import styles from './PrivacyPolicy.module.scss';
import { usePolicies } from './PrivacyPolicy.data';
import { useTranslation } from 'react-i18next';

export interface Policy {
  title: string;
  text: string[];
}

export const PrivacyPolicy = () => {
  const policies = usePolicies();
  const { t } = useTranslation();
  return (
    <div>
      <div className={styles.privacyStyled}>
        <div className={styles.privacyContainer}>
          <div className={styles.privacyInner}>
            <div className={styles.privacyHead}>
              <div className={styles.privacyHeadTitle}> {t('privacyPolicy.header.title')}</div>
              <div className={styles.privacyHeadText}>
                {t('privacyPolicy.header.date')}
                <br />
                {t('privacyPolicy.header.description')}
              </div>
            </div>
            <ul>
              {policies.map((policy, index) => (
                <li key={index} className={styles.privacyItem}>
                  <h3>{policy.title}</h3>
                  <ul>
                    {policy.text.map((line, i) => (
                      <li key={i} className={styles.privacyText}>
                        {line}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <div className={styles.privacyUpdatedAt}>{t('privacyPolicy.header.updatedAt')}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
