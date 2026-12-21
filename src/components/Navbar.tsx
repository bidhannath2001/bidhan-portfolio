import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { EllipsisVertical, X } from 'lucide-react';
import { getPageTheme, PAGE_THEMES } from '../utils/themeGlide';
import {
  LiquidGlassContourNavigation,
  type ContourItem,
} from './ui/liquid-glass-contour-navigation';

// NAVIGATION CONFIGURATION — edit labels and section IDs here.
export interface NavItem {
  id: string;
  label: string;
}

export const PORTFOLIO_NAV_ITEMS: readonly NavItem[] = PAGE_THEMES.map((page) => ({
  id: page.id,
  label: page.label,
}));

const CONTOUR_ITEMS: ContourItem[] = PORTFOLIO_NAV_ITEMS.map((item) => ({
  id: item.id,
  href: `#${item.id}`,
  label: item.label === 'MY WORK' ? 'WORK' : item.label,
}));

export interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const theme = getPageTheme(activeSection);

  const handleContourNavigate = (
    item: ContourItem,
    event: MouseEvent<HTMLAnchorElement>,
  ) => {
    event.preventDefault();
    onNavigate(item.id);
  };

  // Close the compact menu on Escape or when the user taps outside it.
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    const closeOnOutsideTap = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOnOutsideTap);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOnOutsideTap);
    };
  }, [mobileMenuOpen]);

  const navigateFromMobileMenu = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6"
    >
      <div className="mx-auto flex h-12 max-w-[1320px] items-center justify-between gap-4">
        {/* BRAND — edit the short mark and name here. */}
        <button
          type="button"
          onClick={() => navigateFromMobileMenu('home')}
          className="glide-transition pointer-events-auto group flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2 text-left backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-current"
          style={{
            backgroundColor: theme.navBgHex,
            borderColor: theme.navBorderHex,
            color: theme.textHex,
            boxShadow: theme.isLight
              ? '0 10px 26px -14px rgba(23,19,15,0.28)'
              : '0 10px 26px -14px rgba(0,0,0,0.55)',
          }}
        >
          <span className="glide-transition font-display text-lg font-extrabold tracking-tight transition-transform duration-200 group-hover:scale-105">
            BKN
          </span>
          <span
            className="glide-transition hidden h-3.5 w-px sm:inline-block"
            style={{ backgroundColor: theme.borderHex }}
            aria-hidden="true"
          />
          <span
            className="glide-transition hidden text-xs font-semibold tracking-wide sm:inline-block"
            style={{ color: theme.mutedTextHex }}
          >
            Bidhan Nath
          </span>
        </button>

        {/* DESKTOP / TABLET NAVIGATION — original contour hover interaction is preserved. */}
        <div className="pointer-events-auto hidden min-w-0 flex-1 md:block lg:flex-initial">
          <LiquidGlassContourNavigation
            items={CONTOUR_ITEMS}
            activeId={activeSection}
            onNavigate={handleContourNavigate}
            label="Primary navigation"
            theme={theme.isLight ? 'light' : 'dark'}
            accent={theme.isLight ? '#282019' : '#D6C6AF'}
            contourHeight={0.95}
            effects={{ speed: 1.05, stretch: 0.58 }}
            glass={{
              blur: 10,
              opacity: theme.isLight ? 0.62 : 0.54,
              saturation: 1.45,
              tint: theme.isLight ? '#FAF6EF' : '#241C16',
              edge: 0.9,
              distortion: 14,
            }}
          />
        </div>

        {/* MOBILE MENU — tap replaces hover, with the same selected and focus feedback. */}
        <div className="pointer-events-auto relative md:hidden">
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-full border shadow-sm backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
            style={{
              backgroundColor: theme.navBgHex,
              borderColor: theme.navBorderHex,
              color: theme.textHex,
            }}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <EllipsisVertical className="h-6 w-6" aria-hidden="true" />
            )}
          </button>

          {mobileMenuOpen && (
            <nav
              id="mobile-primary-navigation"
              aria-label="Mobile navigation"
              className="absolute right-0 top-[calc(100%+10px)] z-50 w-[min(17rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border p-2 shadow-[0_18px_48px_-22px_rgba(0,0,0,0.48)] backdrop-blur-xl"
              style={{
                backgroundColor: theme.isLight
                  ? 'rgba(240,233,221,0.97)'
                  : 'rgba(34,28,23,0.97)',
                borderColor: theme.navBorderHex,
                color: theme.textHex,
              }}
            >
              {PORTFOLIO_NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => navigateFromMobileMenu(item.id)}
                    className="flex min-h-11 w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-semibold tracking-[0.06em] transition-all duration-200 hover:translate-x-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-current"
                    style={{
                      color: isActive ? theme.textHex : theme.mutedTextHex,
                      backgroundColor: isActive
                        ? theme.isLight
                          ? 'rgba(64,49,38,0.10)'
                          : 'rgba(240,233,221,0.10)'
                        : 'transparent',
                    }}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: theme.highlightHex }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          )}
        </div>

        {/* Right spacer balances the desktop header; mobile uses the three-dot menu. */}
        <div className="hidden w-[140px] shrink-0 xl:block" aria-hidden="true" />
      </div>
    </header>
  );
}
