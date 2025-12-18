import type { ReactNode } from 'react';
import { Header } from '../Header/Header';
import styles from './Layout.module.scss';
import { Footer } from '../Footer/Footer';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Header />
      <div className={styles.wrapper}>
        <div className={styles.content}>{children}</div>
        <div className={styles.footerWrapper}>
          <Footer />
        </div>
      </div>
    </>
  );
};
