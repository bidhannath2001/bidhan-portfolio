import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { getPageTheme, PAGE_THEMES, type PageTheme } from '../utils/themeGlide';

// PAGE 02 — ABOUT
const AboutShowcase = lazy(() => import('./AboutShowcase').then((module) => ({ default: module.AboutShowcase })));
// PAGE 03 — MY WORK
const WorkShowcase = lazy(() => import('./WorkShowcase').then((module) => ({ default: module.WorkShowcase })));
// PAGE 04 — SKILLS
const SkillsShowcase = lazy(() => import('./SkillsShowcase').then((module) => ({ default: module.SkillsShowcase })));
// PAGE 05 — COMPETITIVE PROGRAMMING
const CpShowcase = lazy(() => import('./CpShowcase').then((module) => ({ default: module.CpShowcase })));
// PAGE 06 — RESEARCH
const ResearchShowcase = lazy(() => import('./ResearchShowcase').then((module) => ({ default: module.ResearchShowcase })));
// PAGE 07 — JOURNEY
const JourneyShowcase = lazy(() => import('./JourneyShowcase').then((module) => ({ default: module.JourneyShowcase })));
// PAGE 08 — CONTACT
const ContactShowcase = lazy(() => import('./ContactShowcase').then((module) => ({ default: module.ContactShowcase })));

export interface PortfolioSectionsProps {
  activeSection: string;
}

interface DeferredPageProps {
  id: string;
  label: string;
  theme: PageTheme;
  renderContent: () => ReactNode;
}

/** Loads a page only as it approaches the viewport, then keeps it mounted. */
function DeferredPage({ id, label, theme, renderContent }: DeferredPageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (!('IntersectionObserver' in window)) {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '560px 0px' },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-label={label}
      className={`glide-transition flex scroll-mt-16 items-center border-t ${id === 'skills' ? 'min-h-0 py-10 sm:min-h-[calc(100vh-1rem)] sm:py-20' : 'min-h-[calc(100vh-1rem)] py-16 sm:py-20'}`}
      style={{ borderColor: theme.borderHex }}
    >
      {shouldRender ? (
        <Suspense
          fallback={
            <div
              className="mx-auto min-h-[45vh] w-full max-w-[1240px] px-6 sm:px-8"
              aria-label={`Loading ${label.toLowerCase()} section`}
              aria-busy="true"
            />
          }
        >
          {renderContent()}
        </Suspense>
      ) : (
        <div className="mx-auto min-h-[45vh] w-full max-w-[1240px] px-6 sm:px-8" aria-hidden="true" />
      )}
    </section>
  );
}

export function PortfolioSections({ activeSection }: PortfolioSectionsProps) {
  const activeTheme = getPageTheme(activeSection);

  return (
    <div className="relative z-10">
      {PAGE_THEMES.slice(1).map((page) => (
        <DeferredPage
          key={page.id}
          id={page.id}
          label={page.label}
          theme={activeTheme}
          renderContent={() => {
            switch (page.id) {
              case 'about':
                return <AboutShowcase theme={activeTheme} />;
              case 'work':
                return <WorkShowcase theme={activeTheme} />;
              case 'skills':
                return <SkillsShowcase theme={activeTheme} />;
              case 'cp':
                return <CpShowcase theme={activeTheme} />;
              case 'research':
                return <ResearchShowcase theme={activeTheme} />;
              case 'journey':
                return <JourneyShowcase theme={activeTheme} />;
              case 'contact':
                return <ContactShowcase theme={activeTheme} />;
              default:
                return null;
            }
          }}
        />
      ))}
    </div>
  );
}
