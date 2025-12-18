import styles from './Services.module.scss';
import { useServices } from './Services.data';

export const Services = () => {
  const services = useServices();
  return (
    <section className={styles.servicesStyled}>
      <div className={styles.servicesHead}>
        <h1 className={styles.servicesTitle}>
          Как работает наш <span>курс</span>
        </h1>
        <div className={styles.servicesSubtitle}>
          3 простых шага, чтобы стать готовым к поступлению и начать карьеру в IT
        </div>
      </div>
      <div className={styles.servicesContent}>
        <ul className={styles.contentList}>
          {services.map(service => (
            <li key={service.id} className={styles.contentItem}>
              <div className={styles.contentIcon}>{service.icon}</div>
              <div className={styles.contentCard}>
                <div className={styles.contentTitle}>{service.title}</div>
                <div className={styles.contentText}>{service.text}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
