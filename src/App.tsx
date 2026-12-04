import { lazy, Suspense, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import LearningCategories from './components/LearningCategories';
import type { LearningCategory } from './data/curriculum';

// Lazy-load heavy below-the-fold sections for fast initial render & Core Web Vitals
const PracticalLab = lazy(() => import('./components/PracticalLab'));
const McqAndInterview = lazy(() => import('./components/McqAndInterview'));
const PortfolioProjects = lazy(() => import('./components/PortfolioProjects'));
const ResourcesAndTools = lazy(() => import('./components/ResourcesAndTools'));
const RoadmapSection = lazy(() => import('./components/RoadmapSection'));
const FounderAndFaq = lazy(() => import('./components/FounderAndFaq'));
const Footer = lazy(() => import('./components/Footer'));

function SectionFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="h-44 rounded-2xl border border-indigo-400/10 bg-[#0B122E]/60" />
    </div>
  );
}

export default function App() {
  const [activeLesson, setActiveLesson] = useState<LearningCategory | null>(null);
  const [activeLabId, setActiveLabId] = useState<string>('seo-optimizer');

  // Sync canonical URL & og:url dynamically to the confirmed runtime origin
  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', canonicalUrl);
    }
    let ogUrlEl = document.querySelector('meta[property="og:url"]');
    if (!ogUrlEl) {
      ogUrlEl = document.createElement('meta');
      ogUrlEl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlEl);
    }
    ogUrlEl.setAttribute('content', canonicalUrl);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenLab = (labId: string) => {
    setActiveLabId(labId);
    scrollToSection('practice');
  };

  return (
    <div className="min-h-screen bg-[#060B1E] text-[#F8FAFC] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#7C3AED] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onStartLearning={() => scrollToSection('courses')} />

      <main id="main-content" className="flex-1">
        <HeroSection
          onStartLearning={() => scrollToSection('courses')}
          onOpenCategoryLesson={(cat) => setActiveLesson(cat)}
          onJumpToPractice={() => scrollToSection('practice')}
        />

        <LearningCategories
          activeLesson={activeLesson}
          onSelectLesson={setActiveLesson}
          onOpenLab={handleOpenLab}
        />

        <Suspense fallback={<SectionFallback />}>
          <PracticalLab activeLabId={activeLabId} onChangeLabId={setActiveLabId} />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <McqAndInterview />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <PortfolioProjects />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <ResourcesAndTools />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <RoadmapSection onJumpToPractice={() => scrollToSection('practice')} />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <FounderAndFaq onStartLearning={() => scrollToSection('courses')} />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
