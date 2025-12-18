import './App.css';
import { Routes, Route } from 'react-router-dom';
import { routes } from './config/routes';
import { Home } from './pages/Home';
import ScrollToTop from './components/ui/ScrollToTop/ScrollToTop.component';
import { PublicOfferPage } from './pages/PublicOfferPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { Lead } from './components/pages/Lead';
import { Tripwire } from './components/pages/Tripwire/Tripwire';
import { MainOffer } from './components/pages/MainOffer/MainOffer';
import { Landings } from './components/pages/Landings/Landings';

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path={routes.home} element={<Home />} />
        <Route path={routes.publicOffer} element={<PublicOfferPage />} />
        <Route path={routes.privacyPolicy} element={<PrivacyPolicyPage />} />
        <Route path={routes.lead} element={<Lead />} />
        <Route path={routes.tripwire} element={<Tripwire />} />
        <Route path={routes.mainOffer} element={<MainOffer />} />
        <Route path={routes.landings} element={<Landings />} />
      </Routes>
    </>
  );
}

export default App;
