import { Intro } from '../Intro/Intro';
import { About } from '../About/About';
import { Services } from '../Services/Services';
import { Last } from '../Last/Last';
import styles from './Main.module.scss';

export const Main = () => {
  return (
    <div className={styles.mainStyled}>
      <div className={styles.mainContainer}>
        <div className={styles.mainInner}>
          <Intro></Intro>
          <About></About>
          <Services></Services>
          <Last></Last>
        </div>
      </div>
    </div>
  );
};
