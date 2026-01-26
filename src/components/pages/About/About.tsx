import styles from './About.module.scss';
import { useAboutCards } from './About.data';

export const About = () => {
  const handlePartnerClick = (discountId, categoryId, roleId) => {   window.gtag('event', 'partner_click', { discount_id: discountId, category_id: categoryId, role_id: roleId, }); };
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
 <button onClick={() => handlePartnerClick('DISCOUNT123', 'CAT001', 'ROLE_A')}>
        Discount
      </button>

      <button onClick={() => handlePartnerClick('DISCOUNT456', 'CAT002', 'ROLE_B')}>
        Role
      </button>

      <button onClick={() => handlePartnerClick('DISCOUNT789', 'CAT003', 'ROLE_C')}>
        Category
      </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
