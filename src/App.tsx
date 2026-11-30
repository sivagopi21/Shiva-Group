import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { InquiryModal } from './components/InquiryModal';
import { FloatingContactButton } from './components/FloatingContactButton';
import { BrandLogo } from './components/BrandLogo';
import { HomePage } from './pages/HomePage';
import { VerticalPage } from './pages/VerticalPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import type { ServiceName } from './data/siteData';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);
  return null;
}

function IntroLoader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return !reduced;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 580);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative flex h-20 w-20 items-center justify-center">
              <div className="absolute inset-0 animate-spin rounded-full border-2 border-[#EAF3FF] border-t-[#258BEE]" />
              <BrandLogo variant="dark" size="md" showWordmark={false} />
            </div>
            <span className="font-display text-sm font-bold tracking-[0.18em] text-[#0B1F46]">
              SHIVA GROUP
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AppShell() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState<ServiceName>('Design & Marketing');
  const [modalSubTopic, setModalSubTopic] = useState<string>('');

  const handleOpenInquiry = useCallback((service?: ServiceName, subTopic?: string) => {
    if (service) setModalService(service);
    setModalSubTopic(subTopic ?? '');
    setModalOpen(true);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0B1F46]">
      <IntroLoader />
      <ScrollToTop />
      <Navbar onOpenInquiry={handleOpenInquiry} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenInquiry={handleOpenInquiry} />} />
          <Route path="/about" element={<AboutPage onOpenInquiry={handleOpenInquiry} />} />
          <Route path="/services" element={<ServicesPage onOpenInquiry={handleOpenInquiry} />} />
          <Route
            path="/design-marketing"
            element={<VerticalPage verticalId="design-marketing" onOpenInquiry={handleOpenInquiry} />}
          />
          <Route
            path="/real-estate"
            element={<VerticalPage verticalId="real-estate" onOpenInquiry={handleOpenInquiry} />}
          />
          <Route
            path="/interiors"
            element={<VerticalPage verticalId="interiors" onOpenInquiry={handleOpenInquiry} />}
          />
          <Route
            path="/study-abroad"
            element={<VerticalPage verticalId="study-abroad" onOpenInquiry={handleOpenInquiry} />}
          />
          <Route
            path="/education-loans"
            element={<VerticalPage verticalId="education-loans" onOpenInquiry={handleOpenInquiry} />}
          />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogArticlePage onOpenInquiry={handleOpenInquiry} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<LegalPage mode="privacy" />} />
          <Route path="/terms" element={<LegalPage mode="terms" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

      <FloatingContactButton onClick={handleOpenInquiry} />

      <InquiryModal
        open={modalOpen}
        service={modalService}
        subTopic={modalSubTopic}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
