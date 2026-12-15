import { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { RouterProvider, useRouter } from './router/Router';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import HeroWorld from './components/HeroWorld';
import HomeOverview from './components/HomeOverview';
import WorkspaceAbout from './components/WorkspaceAbout';
import SkillsSection from './components/SkillsSection';
import WorkshopProjects from './components/WorkshopProjects';
import TrophyRoom from './components/TrophyRoom';
import CertificationsSection from './components/CertificationsSection';
import FreelancingSection from './components/FreelancingSection';
import ContactDesk from './components/ContactDesk';
import PageFooter from './components/PageFooter';
import ResumeViewerModal from './components/ResumeViewerModal';

function PortfolioShell() {
  const [ready, setReady] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { path } = useRouter();
  const reduce = useReducedMotion();

  const onLoaded = useCallback(() => setReady(true), []);

  const handleExplore = useCallback(() => {
    document
      .getElementById('overview')
      ?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }, [reduce]);

  const renderPage = () => {
    switch (path) {
      case '/':
        return (
          <>
            <HeroWorld
              ready={ready}
              onExplore={handleExplore}
              onOpenResume={() => setResumeOpen(true)}
            />
            <HomeOverview />
          </>
        );
      case '/about':
        return <WorkspaceAbout onOpenResume={() => setResumeOpen(true)} />;
      case '/skills':
        return <SkillsSection />;
      case '/projects':
        return <WorkshopProjects />;
      case '/certificates':
        return <CertificationsSection />;
      case '/achievements':
        return <TrophyRoom />;
      case '/freelancing':
        return <FreelancingSection />;
      case '/contact':
        return <ContactDesk />;
    }
  };

  const isHome = path === '/';

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <AnimatePresence>{!ready && <Loader onDone={onLoaded} />}</AnimatePresence>

      <Navbar />

      <div className={`page-shell ${isHome ? 'page-shell--home' : 'page-shell--inner'}`}>
        <main id="main-content" className="page-shell__main">
          <AnimatePresence mode="wait">
            <motion.div
              key={path}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <PageFooter />
      </div>

      <ResumeViewerModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <PortfolioShell />
      </RouterProvider>
    </MotionConfig>
  );
}
