import styles from './About.module.scss';
import { useAboutCards } from './About.data';

export const About = () => {
  const cards = useAboutCards();
  return (
    <section className={styles.aboutStyled}>
      <ul className={styles.aboutList}>
        {cards.map(item => (
          <li key={item.id} className={styles.aboutItem}>
            <div className={styles.aboutCardIcon}>{item.icon}</div>
            <div className={styles.aboutCardContent}>
              <div className={styles.aboutCardTitle}>{item.title}</div>
              <div className={styles.aboutCardText}>{item.text}</div>
              <button>Discount</button>
              <button>Category</button>
              <button>Role</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
