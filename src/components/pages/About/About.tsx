import styles from './About.module.scss';
import { useAboutCards } from './About.data';
import { useEffect } from 'react';

// Define a local type for the click handler parameters
interface PartnerClickParams {
  discountId: string;
  categoryId: string;
  roleId: string;
}

export const About = () => {
  const handlePartnerClick = ({ discountId, categoryId, roleId }: PartnerClickParams) => {
    if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
      window.gtag('event', 'partner_click', {
        discount_id: discountId,
        category_id: categoryId,
        role_id: roleId,
      });
    }
  };

  const cards = useAboutCards();


  useEffect(()=>{
     handlePartnerClick({
                    discountId: 'DISCOUNT456',
                    categoryId: 'CAT002',
                    roleId: 'ROLE_B',
                  })

                  console.log("lol clicked")
  })

  return (
    <section className={styles.aboutStyled}>
      <ul className={styles.aboutList}>
        {cards.map(item => (
          <li key={item.id} className={styles.aboutItem}>
            <div className={styles.aboutCardIcon}>{item.icon}</div>
            <div className={styles.aboutCardContent}>
              <div className={styles.aboutCardTitle}>{item.title}</div>
              <div className={styles.aboutCardText}>{item.text}</div>

              <button
                onClick={() =>
                  handlePartnerClick({
                    discountId: 'DISCOUNT123',
                    categoryId: 'CAT001',
                    roleId: 'ROLE_A',
                  })
                }
              >
                Discount
              </button>

              <button
                onClick={() =>
                  handlePartnerClick({
                    discountId: 'DISCOUNT456',
                    categoryId: 'CAT002',
                    roleId: 'ROLE_B',
                  })
                }
              >
                Role
              </button>

              <button
                onClick={() =>
                  handlePartnerClick({
                    discountId: 'DISCOUNT789',
                    categoryId: 'CAT003',
                    roleId: 'ROLE_C',
                  })
                }
              >
                Category
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
