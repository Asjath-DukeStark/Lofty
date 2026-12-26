
import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import MobileBottomNav from './components/MobileBottomNav';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Booking from './pages/Booking';
import Treatment from './pages/Treatment';
import Gallery from './pages/GalleryPage';
import PageLoader from './components/PageLoader';
import { usePageMeta } from './pageMeta';

// The chat and its libraries are over half the site's code, so only load them on that page.
const AIConsultant = lazy(() => import('./pages/AIConsultant'));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AnimatedRoutes = () => {
  const location = useLocation();
  usePageMeta(location.pathname);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/treatments/:slug" element={<Treatment />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/ai-consultant" element={<Suspense fallback={<PageLoader label="Loading" />}><AIConsultant /></Suspense>} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/booking" element={<Booking />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

const App: React.FC = () => (
  <Router>
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-[#fcfaf7] selection:bg-[#3d2b1f] selection:text-[#fcfaf7]">
        <Navbar />
        <main className="flex-grow">
          <AnimatedRoutes />
        </main>
        <MobileBottomNav />
        <Footer />
      </div>
    </MotionConfig>
  </Router>
);

export default App;
