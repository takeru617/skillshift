import { Main } from '../components/pages/Main/Main';
import { Footer } from '../layouts/Footer/Footer';
import { Header } from '../layouts/Header/Header';

export const Home: React.FC = () => {
  return (
    <>
      <Header />
      <Main />
      <Footer />
    </>
  );
};
