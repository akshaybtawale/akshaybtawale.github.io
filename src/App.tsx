import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AcademicSection } from './components/AcademicSection';
import { CvPreviewModal } from './components/CvPreviewModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PhenotypingStrip } from './components/PhenotypingStrip';
import { PublicationsSection } from './components/PublicationsSection';
import { ResearchThemes } from './components/ResearchThemes';
import { RootAnatomyPlayground } from './components/RootAnatomyPlayground';
import { Toast } from './components/Toast';
import type { PublicationCategory } from './data/portfolio';
import { INITIAL_METRICS } from './utils/academicSync';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });
  const [pubFilter, setPubFilter] = useState<PublicationCategory | 'all'>('all');
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const metrics = INITIAL_METRICS;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in private browsing contexts
    }
  }, [isDark]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleNotify = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  const handleJumpToPublications = useCallback(
    (filter: PublicationCategory | 'all') => {
      setPubFilter(filter);
      const target = document.getElementById('publications');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    []
  );

  return (
    <div className="soil-depth-canvas min-h-screen text-ink transition-colors duration-200 dark:text-ivory">
      <Navbar
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenCvPreview={() => setCvModalOpen(true)}
      />

      <main>
        <Hero onOpenCvPreview={() => setCvModalOpen(true)} />
        <AboutSection metrics={metrics} />
        <PhenotypingStrip />
        <RootAnatomyPlayground />
        <ResearchThemes onJumpToPublications={handleJumpToPublications} />
        <PublicationsSection
          activeFilter={pubFilter}
          onFilterChange={setPubFilter}
          onNotify={handleNotify}
          metrics={metrics}
        />
        <AcademicSection />
      </main>

      <Footer
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenCvPreview={() => setCvModalOpen(true)}
        onNotify={handleNotify}
      />

      <CvPreviewModal
        open={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
      />
      <Toast message={toastMessage} />
    </div>
  );
}
