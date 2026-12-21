// PAGE 03 — MY WORK: project list, technologies, and project previews.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject, type ToolName } from '../data/projects';
import type { PageTheme } from '../utils/themeGlide';
import { FrostedFolderLookbook } from './ui/frosted-folder-lookbook';

export interface WorkShowcaseProps {
  theme: PageTheme;
}

function ToolLogo({ name }: { name: ToolName }): ReactNode {
  switch (name) {
    case 'Flutter':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" aria-hidden="true">
          <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357z" fill="#54C5F8" />
          <path d="M14.314 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.386z" fill="#29B6F6" />
          <path d="M14.327 24l3.673-3.673-3.673-3.673-3.673 3.673L14.327 24z" fill="#01579B" />
          <path d="M14.327 16.654l3.673-3.673 3.7 3.686-3.7 3.66-3.673-3.673z" fill="#0277BD" opacity="0.85" />
        </svg>
      );
    case 'Dart':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" aria-hidden="true">
          <path d="M4.105 4.105L18.42 1.158l-3.053 3.053L4.105 4.105z" fill="#00D2B8" />
          <path d="M4.105 4.105L1.158 18.42l3.053-3.053-.106-11.262z" fill="#55DDCA" />
          <path d="M4.105 4.105l11.262.106 7.475 7.475v7.474l-3.684 3.684h-7.474L4.21 15.368 4.105 4.105z" fill="#0175C2" />
          <path d="M15.368 4.21l7.474 7.475v7.474l-3.684 3.684-3.79-18.632z" fill="#29B6F6" />
          <path d="M11.684 22.842l-7.473-7.474 14.947 7.474h-7.474z" fill="#02569B" />
        </svg>
      );
    case 'Firebase':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" aria-hidden="true">
          <path
            d="M4.7 17.75L7.65 1.88a.55.55 0 0 1 1.03-.16l2.8 5.25 1.98-3.76a.55.55 0 0 1 .98.02l1.9 3.92 3.16-1.6a.55.55 0 0 1 .79.42L21.3 17.75l-7.85 4.35a1.9 1.9 0 0 1-1.85 0L4.7 17.75z"
            fill="#FFA000"
          />
          <path d="M4.7 17.75l6.78-10.78-2.8-5.25a.55.55 0 0 0-1.03.16L4.7 17.75z" fill="#F57C00" />
          <path
            d="M4.7 17.75l11.64-10.6 3.95 10.6-7.84 4.35a1.9 1.9 0 0 1-1.85 0L4.7 17.75z"
            fill="#FFCA28"
          />
        </svg>
      );
    case 'PHP':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-5 shrink-0" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="11.5" ry="6.5" fill="#777BB4" />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fontFamily="system-ui, sans-serif"
            fontWeight="800"
            fontStyle="italic"
            fontSize="7.4"
            fill="#FFFFFF"
          >
            php
          </text>
        </svg>
      );
    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="8" ry="3.2" fill="#00758F" />
          <path d="M4 6v6c0 1.77 3.58 3.2 8 3.2s8-1.43 8-3.2V6c0 1.77-3.58 3.2-8 3.2S4 7.77 4 6z" fill="#00618A" />
          <path d="M4 12v6c0 1.77 3.58 3.2 8 3.2s8-1.43 8-3.2v-6c0 1.77-3.58 3.2-8 3.2s-8-1.43-8-3.2z" fill="#F29111" />
        </svg>
      );
    case 'HTML':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" aria-hidden="true">
          <path d="M3 2l1.64 18.2L12 22l7.36-1.8L21 2H3z" fill="#E34F26" />
          <path d="M12 3.6v16.8l5.95-1.46L19.35 3.6H12z" fill="#EF652A" />
          <path
            d="M12 9.4H8.6l-.2-2.2H12V5H6l.6 6.6H12V9.4zm0 6.2l-.02.01-2.5-.68-.16-1.8H7.1l.3 3.45 4.58 1.27H12v-2.25z"
            fill="#EBEBEB"
          />
          <path
            d="M12 9.4v2.2h3.1l-.3 3.33-2.8.68v2.25l4.6-1.27.6-7.19H12zm0-4.4v2.2h5.7l.2-2.2H12z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'CSS':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" aria-hidden="true">
          <path d="M3 2l1.64 18.2L12 22l7.36-1.8L21 2H3z" fill="#1572B6" />
          <path d="M12 3.6v16.8l5.95-1.46L19.35 3.6H12z" fill="#33A9DC" />
          <path
            d="M12 9.4H8.1l-.2-2.2H12V5H5.8l.6 6.6H12V9.4zm0 6.2l-2.5-.68-.16-1.8H7.1l.3 3.45 4.6 1.27V15.6z"
            fill="#EBEBEB"
          />
          <path
            d="M12 9.4v2.2h3.1l-.3 3.33-2.8.68v2.25l4.6-1.27.6-7.19H12zm0-4.4v2.2h5.7l.2-2.2H12z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'Bootstrap':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#7952B3" />
          <text
            x="12"
            y="16.4"
            textAnchor="middle"
            fontFamily="system-ui, sans-serif"
            fontWeight="800"
            fontSize="12.8"
            fill="#FFFFFF"
          >
            B
          </text>
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <text
            x="13.5"
            y="18.2"
            textAnchor="middle"
            fontFamily="system-ui, sans-serif"
            fontWeight="900"
            fontSize="11"
            fill="#17130F"
          >
            JS
          </text>
        </svg>
      );
    case 'Laravel 11':
      return (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" aria-hidden="true">
          <path
            d="M4 5.5l4-2 4 2v8l4 2 4-2v-4l-4-2v-4l4 2v8l-8 4-8-4v-8z"
            fill="none"
            stroke="#FF2D20"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="8" cy="13.5" r="1.5" fill="#FF2D20" />
        </svg>
      );
  }
}

export function WorkShowcase({ theme }: WorkShowcaseProps) {
  const [openId, setOpenId] = useState<PortfolioProject['id'] | null>(null);
  const projectRefs = useRef<Record<string, HTMLElement | null>>({});

  // Keep an expanded project aligned below the fixed navbar on both desktop and mobile.
  useEffect(() => {
    if (!openId) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let settleTimer = 0;
    const alignOpenedProject = () => {
      const article = projectRefs.current[openId];
      if (!article) return;
      const top = article.getBoundingClientRect().top + window.scrollY - 104;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
    };

    // Align once after React commits, then correct after the book's 500ms layout
    // transition. This prevents the second/third project from appearing to jump
    // when the opened book changes the height of its grid row.
    const frameId = window.requestAnimationFrame(() => {
      alignOpenedProject();
      settleTimer = window.setTimeout(alignOpenedProject, reduceMotion ? 0 : 540);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(settleTimer);
    };
  }, [openId]);

  return (
    <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8">
      <h2
        className="glide-transition font-display text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl lg:text-5xl"
        style={{ color: theme.textHex }}
      >
        MY WORK
      </h2>

      {/* Keep project books in a stable, ordered grid while each book opens in place. */}
      <div className="mt-8 grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:mt-10 xl:grid-cols-3 xl:gap-7">
        {PORTFOLIO_PROJECTS.map((project) => {
          const isOpen = openId === project.id;

          return (
            // Keep every project in its original grid cell when a book opens.
            // Expanding a card across columns caused later projects to reflow
            // and appear out of order on tablet and desktop layouts.
            <article
              key={project.id}
              ref={(element) => { projectRefs.current[project.id] = element; }}
              className="scroll-mt-28 flex min-w-0 flex-col self-start"
            >
              {/* Interactive Opening Hardcover Book — cover shows only project name & tools */}
              <div
                className="overflow-hidden rounded-3xl border shadow-[0_24px_60px_-24px_rgba(12,9,7,0.55)] transition-[border-color,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  borderColor: isOpen
                    ? `${project.tint}66`
                    : theme.isLight
                      ? 'rgba(23,19,15,0.14)'
                      : 'rgba(214,198,175,0.18)',
                  backgroundColor: isOpen ? 'rgba(20,16,13,0.44)' : 'rgba(20,16,13,0.22)',
                }}
              >
                <FrostedFolderLookbook
                  title={project.title}
                  subtitle={project.coverTools}
                  line=""
                  footer=""
                  wordmark=""
                  tint={project.tint}
                  baseColor={project.baseColor}
                  photoBg={project.photoBg}
                  imageFit={project.imageFit}
                  background="transparent"
                  openLabel={`Open ${project.title}`}
                  closeLabel={`Close ${project.title}`}
                  open={isOpen}
                  onOpenChange={(next) => setOpenId(next ? project.id : null)}
                  height={isOpen ? '600px' : '380px'}
                  sheets={project.sheets}
                />
              </div>

              {/* Project details below book */}
              <div className="mt-5 w-full">
                <div className="flex items-center gap-3">
                  {project.logoSrc ? (
                    <img decoding="async" loading="lazy"
                      src={project.logoSrc}
                      alt={`${project.title} logo`}
                      className="h-10 w-10 shrink-0 rounded-xl bg-white object-contain p-1 shadow-[0_8px_20px_rgba(12,9,7,0.28)]"
                    />
                  ) : (
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-base font-bold text-[#fbf7f2] shadow-[0_8px_20px_rgba(12,9,7,0.28)]"
                      style={{ backgroundColor: project.tint }}
                      aria-hidden="true"
                    >
                      {project.monogram}
                    </span>
                  )}
                  <h3
                    className="glide-transition font-display text-xl font-bold tracking-tight sm:text-2xl"
                    style={{ color: theme.textHex }}
                  >
                    {project.title}
                  </h3>
                </div>

                <p
                 className="glide-transition mt-3.5 text-justify text-[14.5px] leading-[1.68] hyphens-auto"
                  style={{ color: theme.textHex }}
                >
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {project.tools.map((tool) => (
                    <div
                      key={tool}
                      className="glide-transition inline-flex items-center gap-2 rounded-lg border px-3 py-1.5"
                      style={{
                        borderColor: theme.isLight
                          ? 'rgba(23,19,15,0.18)'
                          : 'rgba(214,198,175,0.24)',
                        backgroundColor: theme.isLight
                          ? 'rgba(240,233,221,0.55)'
                          : 'rgba(23,19,15,0.42)',
                        color: theme.textHex,
                      }}
                    >
                      <ToolLogo name={tool} />
                      <span className="font-mono text-[11px] font-medium tracking-[0.03em]">
                        {tool}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5">
                  <a
                    href={project.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-[#fbf7f2] shadow-[0_10px_22px_rgba(12,9,7,0.32)] transition-all hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[#F0E9DD] sm:text-sm"
                    style={{ backgroundColor: project.tint }}
                  >
                    {project.linkLabel}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
