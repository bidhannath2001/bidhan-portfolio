import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, Facebook, Code2 } from 'lucide-react';
import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Navbar, PORTFOLIO_NAV_ITEMS } from './components/Navbar';
import { PortfolioSections } from './components/PortfolioSections';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from './data/projects';
import {
  applyScreenAction,
  createInitialGraphState,
  type MobileGraphState,
  type ScreenActionRegion,
} from './utils/androidAppState';
import type { PhonePartId } from './utils/mobileConfig';
import { getPageTheme } from './utils/themeGlide';

// The 3D canvas is split into its own bundle so the rest of the page can render first.
const MobileViewport = lazy(() =>
  import('./components/MobileViewport').then((module) => ({ default: module.MobileViewport })),
);

const CV_DOCUMENT_URL =
  'https://docs.google.com/document/d/13yf72BSa0m64S6oenVvWEj0s8l_DVTh5/';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showSplash, setShowSplash] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [graphState, setGraphState] = useState<MobileGraphState>(() =>
    createInitialGraphState()
  );
  const [selectedPart, setSelectedPart] = useState<PhonePartId | null>(null);
  const [activePhoneProject, setActivePhoneProject] = useState<PortfolioProject>(
    PORTFOLIO_PROJECTS[0]
  );

  const activeTheme = getPageTheme(activeSection);

  // Short first-visit brand reveal. Reduced-motion users skip the splash entirely.
  useEffect(() => {
    if (!showSplash) return;
    const timeoutId = window.setTimeout(() => setShowSplash(false), 860);
    return () => window.clearTimeout(timeoutId);
  }, [showSplash]);

  const scrollToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }, []);

  const handleScreenAction = useCallback(
    (region: ScreenActionRegion, elapsed: number) => {
      setGraphState((prev) => applyScreenAction(prev, region, elapsed));
      setSelectedPart(null);
    },
    []
  );

  const handleOpenPhoneProject = useCallback((project: PortfolioProject) => {
    const anchor = document.createElement('a');
    anchor.href = project.linkUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }, []);

  // Keep the active navigation item in sync without doing layout work on every scroll event.
  useEffect(() => {
    const sections = PORTFOLIO_NAV_ITEMS.map((item) => ({
      id: item.id,
      element: document.getElementById(item.id),
    }));
    let frameId = 0;

    const onScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const triggerY = window.innerHeight * 0.42;
        let current = 'home';
        for (const section of sections) {
          if (section.element && section.element.getBoundingClientRect().top <= triggerY) {
            current = section.id;
          }
        }
        setActiveSection((previous) => (previous === current ? previous : current));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  // Expose semantic state attributes on <body> for inspection/testing
  useEffect(() => {
    document.body.dataset.activeSection = activeSection;
    document.body.dataset.activeBg = activeTheme.bgHex;
    document.body.dataset.tab = graphState.tab;
    document.body.dataset.mlChart = graphState.mlChart;
    document.body.dataset.selectedPart = selectedPart ?? '';
  }, [activeSection, activeTheme.bgHex, graphState, selectedPart]);

  return (
    <div
      className="glide-transition min-h-screen w-full overflow-x-hidden"
      style={{
        backgroundColor: activeTheme.bgHex,
        color: activeTheme.textHex,
      }}
    >
      {showSplash && (
        <div
          className="portfolio-splash"
          role="status"
          aria-label="Loading Bidhan Nath portfolio"
        >
          <div className="portfolio-splash__content">
            <span className="portfolio-splash__mark">BKN</span>
            <span className="portfolio-splash__rule" aria-hidden="true" />
            <span className="portfolio-splash__name">BIDHAN NATH</span>
          </div>
        </div>
      )}

      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        {/* PAGE 01 · DARK ESPRESSO (#17130F) — Split Hero */}
        <section
          id="home"
          className="relative flex min-h-screen items-center overflow-hidden pt-16"
        >
          {/* Subtle warm champagne ambient halo behind the 3D phone */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[4%] top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(176,155,132,0.16)_0%,rgba(98,80,68,0.09)_46%,rgba(23,19,15,0)_74%)]"
          />

          <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-6 px-6 py-10 sm:px-8 lg:grid-cols-12 lg:gap-4 lg:py-6">
            {/* LEFT SIDE — exact requested elements only */}
            <div className="relative z-10 text-center lg:col-span-6 lg:pr-6 lg:text-left">
              <p
                className="glide-transition inline-flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.14em] sm:text-[13px]"
                style={{ color: activeTheme.mutedTextHex }}
              >
                <span
                  aria-hidden="true"
                  className="h-[1.5px] w-7 rounded-full bg-gradient-to-r from-[#F0E9DD] via-[#B09B84] to-[#625044]"
                />
                THINK . BUILD . LEARN
                <span
                  aria-hidden="true"
                  className="h-[1.5px] w-7 rounded-full bg-gradient-to-r from-[#F0E9DD] via-[#B09B84] to-[#625044]"
                />
                
              </p>

              <h1
                className="glide-transition mt-5 font-display text-5xl font-bold tracking-tight sm:text-6xl lg:text-[68px] lg:leading-[1.04]"
                style={{ color: activeTheme.textHex }}
              >
                Bidhan Nath
              </h1>

              <p
                className="glide-transition mt-4 text-lg font-medium sm:text-xl"
                style={{ color: activeTheme.isLight ? '#403126' : '#D6C6AF' }}
              >
                Software Engineer <span className="opacity-55">·</span> AI ML Enthusiast
              </p>

              <div className="mt-9 flex flex-nowrap items-center justify-center gap-3 sm:gap-4 lg:justify-start">
                <button
                  type="button"
                  onClick={() => scrollToSection('work')}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#F0E9DD] px-4 py-3 text-[13px] font-semibold text-[#17130F] shadow-[0_10px_28px_rgba(23,19,15,0.48)] transition-all hover:bg-[#D6C6AF] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#F0E9DD] sm:px-6 sm:text-sm"
                >
                  Explore My Work
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={CV_DOCUMENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open CV in Google Docs in a new tab"
                  className="glide-transition inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#B09B84]/38 bg-[#282019]/75 px-4 py-3 text-[13px] font-semibold text-[#F0E9DD] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#F0E9DD]/60 hover:bg-[#403126]/80 focus-visible:outline-2 focus-visible:outline-[#F0E9DD] sm:px-6 sm:text-sm"
                >
                  <Download className="h-4 w-4 text-[#D6C6AF]" aria-hidden="true" />
                  Download CV
                </a>
              </div>

              {/* SOCIAL LINKS — quick profile access below the primary actions. */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start" aria-label="Social profiles">
                <a href="https://github.com/bidhannath2001" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hero-social-link"><Github aria-hidden="true" /></a>
                <a href="https://linkedin.com/in/bidhan-nath-399b43239" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hero-social-link"><Linkedin aria-hidden="true" /></a>
                <a href="https://www.facebook.com/bidhannath2001" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hero-social-link"><Facebook aria-hidden="true" /></a>
                <a href="https://leetcode.com/Bidhan_KN" target="_blank" rel="noopener noreferrer" aria-label="LeetCode" className="hero-social-link hero-social-link--text">LC</a>
                <a href="https://codeforces.com/profile/-Bidhan-" target="_blank" rel="noopener noreferrer" aria-label="Codeforces" className="hero-social-link hero-social-link--text">CF</a>
              </div>
            </div>

            {/* RIGHT SIDE — 3D blue BKN Mobile Phone with jet-black AMOLED display */}
            <div className="relative h-[480px] w-full sm:h-[560px] lg:col-span-6 lg:h-[640px]">
              <div
                className="h-full w-full"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 64% 66% at 50% 50%, #000 62%, transparent 100%)',
                  maskImage:
                    'radial-gradient(ellipse 64% 66% at 50% 50%, #000 62%, transparent 100%)',
                }}
              >
                <Suspense
                  fallback={
                    <div
                      className="h-full w-full rounded-[2rem]"
                      aria-label="Loading interactive phone preview"
                      aria-busy="true"
                    />
                  }
                >
                  <MobileViewport
                    graphState={graphState}
                    onSelectPart={setSelectedPart}
                    onScreenAction={handleScreenAction}
                    onActiveProjectChange={setActivePhoneProject}
                    onProjectClick={handleOpenPhoneProject}
                  />
                </Suspense>
              </div>

              {/* Direct clickable link pill synced with the project shown on the 3D phone */}
              <a
                href={activePhoneProject.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group absolute bottom-3 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#F0E9DD]/18 bg-[#221a15]/82 px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.04em] text-[#F0E9DD]/90 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F0E9DD]/45 hover:bg-[#2c221b]/95 hover:text-white"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full transition-colors duration-500"
                  style={{ backgroundColor: activePhoneProject.tint }}
                />
                <span>Open {activePhoneProject.title}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-75 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <PortfolioSections activeSection={activeSection} />
      </main>
    </div>
  );
}
