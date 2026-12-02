import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {BackToTop} from './components/BackToTop';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {useDocumentHead, useRouter} from './hooks/useRouter';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {LearningApproachPage} from './pages/LearningApproachPage';
import {MathematicsPage} from './pages/MathematicsPage';
import {SatsPreparationPage} from './pages/SatsPreparationPage';
import {SubjectsPage} from './pages/SubjectsPage';

export default function App() {
  const {currentRoute, queryParams, navigate} = useRouter();
  const prefersReducedMotion = useReducedMotion();

  useDocumentHead(currentRoute);

  const renderPage = () => {
    switch (currentRoute) {
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/subjects':
        return (
          <SubjectsPage
            initialSubject={queryParams.get('subject')}
            onNavigate={navigate}
          />
        );
      case '/mathematics-tuition':
        return <MathematicsPage onNavigate={navigate} />;
      case '/year-6-sats-preparation':
        return <SatsPreparationPage onNavigate={navigate} />;
      case '/learning-approach':
        return <LearningApproachPage onNavigate={navigate} />;
      case '/contact':
        return (
          <ContactPage preselectedSubject={queryParams.get('interest')} />
        );
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F1] text-[#303735]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#244D40] focus:text-[#FAF8F1] focus:rounded-md focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar currentRoute={currentRoute} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRoute + queryParams.toString()}
            initial={prefersReducedMotion ? false : {opacity: 0, y: 6}}
            animate={{opacity: 1, y: 0}}
            exit={prefersReducedMotion ? undefined : {opacity: 0}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />
      <BackToTop />
    </div>
  );
}
