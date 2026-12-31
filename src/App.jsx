import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import MobileApps from './pages/MobileApps';
import RPSPrivacy from './pages/RPSPrivacy';
import SortaPrivacy from './pages/SortaPrivacy';
import SortaSupport from './pages/SortaSupport';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-linear-to-br from-dark-900 via-dark-800 to-dark-900">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mobile-apps" element={<MobileApps />} />
            <Route path="/mobile-apps/rps/privacy" element={<RPSPrivacy />} />
            <Route path="/mobile-apps/sorta/privacy" element={<SortaPrivacy />} />
            <Route path="/mobile-apps/sorta/support" element={<SortaSupport />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
