// PAGE 05 — COMPETITIVE PROGRAMMING: problem-solving record and related work.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import type { PageTheme } from '../utils/themeGlide';

export interface CpShowcaseProps {
  theme: PageTheme;
}

interface JudgeStat {
  id: string;
  name: string;
  target: number;
  suffix: string;
  url: string;
  accent: string;
  logo: ReactNode;
}

const PRIMARY_JUDGES: readonly JudgeStat[] = [
  {
    id: 'leetcode',
    name: 'LeetCode',
    target: 120,
    suffix: '+',
    url: 'https://leetcode.com/Bidhan_KN',
    accent: '#FFA116',
    logo: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 shrink-0" aria-hidden="true">
        <path
          d="M13.48 2.86a1.1 1.1 0 0 0-1.56 0L4.4 10.38a4.9 4.9 0 0 0 0 6.93l2.29 2.29a4.9 4.9 0 0 0 6.93 0l2.14-2.14a1.1 1.1 0 0 0-1.56-1.56l-2.14 2.14a2.7 2.7 0 0 1-3.82 0l-2.29-2.29a2.7 2.7 0 0 1 0-3.82l7.52-7.52a1.1 1.1 0 0 0 0-1.55z"
          fill="#FFA116"
        />
        <path
          d="M10.4 13.85h8.2a1.1 1.1 0 1 0 0-2.2h-8.2a1.1 1.1 0 1 0 0 2.2z"
          fill="#17130F"
        />
        <path
          d="M16.15 4.8a1.1 1.1 0 0 0-1.56 0L12.1 7.28a1.1 1.1 0 0 0 1.55 1.56l2.5-2.48a1.1 1.1 0 0 0 0-1.56z"
          fill="#17130F"
        />
      </svg>
    ),
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    target: 520,
    suffix: '+',
    url: 'https://codeforces.com/profile/-Bidhan-',
    accent: '#1F8ACB',
    logo: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect x="2.5" y="9" width="5" height="12" rx="1.4" fill="#FFC107" />
        <rect x="9.5" y="3.5" width="5" height="17.5" rx="1.4" fill="#1F8ACB" />
        <rect x="16.5" y="11" width="5" height="10" rx="1.4" fill="#D32F2F" />
      </svg>
    ),
  },
  {
    id: 'beecrowd',
    name: 'beecrowd',
    target: 120,
    suffix: '+',
    url: 'https://judge.beecrowd.com/en/profile/776064',
    accent: '#C98A00',
    logo: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 shrink-0" aria-hidden="true">
        <polygon points="12,2 20.5,6.9 20.5,17.1 12,22 3.5,17.1 3.5,6.9" fill="#F5A623" />
        <path d="M8.5 9.8h7v1.7h-7zm-1 3.1h9v1.7h-9zm2 3.1h5v1.6h-5z" fill="#17130F" />
      </svg>
    ),
  },
];

const OTHER_PLATFORMS = [
  {
    name: 'HackerRank',
    url: 'https://www.hackerrank.com/',
    logo: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
        <polygon points="12,1.8 21,7 21,17 12,22.2 3,17 3,7" fill="#00EA64" />
        <path d="M8.8 7.5h2.2v3.6h2V7.5h2.2v9h-2.2v-3.5h-2v3.5H8.8v-9z" fill="#17130F" />
      </svg>
    ),
  },
  {
    name: 'AtCoder',
    url: 'https://atcoder.jp/',
    logo: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#17130F" />
        <circle cx="12" cy="12" r="6.2" fill="none" stroke="#F0E9DD" strokeWidth="1.6" />
        <text x="12" y="15.2" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="800" fontSize="9.2" fill="#F0E9DD">A</text>
      </svg>
    ),
  },
  {
    name: 'CodeChef',
    url: 'https://www.codechef.com/',
    logo: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#5B4638" />
        <path d="M7.5 13.5a4.5 4.5 0 0 1 9 0v1.8h-9v-1.8zm-1.2 2.4h11.4v1.5H6.3v-1.5z" fill="#F0E9DD" />
        <circle cx="10.2" cy="9.4" r="2.2" fill="#F0E9DD" />
        <circle cx="13.8" cy="9.4" r="2.2" fill="#F0E9DD" />
      </svg>
    ),
  },
];

function AnimatedCount({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }
    const duration = 1400;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Smooth easeOutQuart
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(Math.round(eased * target));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return (
    <span className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export function CpShowcase({ theme }: CpShowcaseProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="mx-auto w-full max-w-[1280px] px-6 sm:px-8">
      <h2
        className="glide-transition font-display text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl lg:text-5xl"
        style={{ color: theme.textHex }}
      >
        CP
      </h2>

      <h3
        className="glide-transition mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl"
        style={{ color: theme.textHex }}
      >
        Competitive programming
      </h3>

      {/* Primary judge stat boxes with animated 0 → target count-up & live profile links */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {PRIMARY_JUDGES.map((judge) => (
          <a
            key={judge.id}
            href={judge.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-3xl border border-[#17130F]/14 bg-[#F0E9DD]/88 p-7 shadow-[0_20px_48px_-22px_rgba(23,19,15,0.45)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#17130F]/28 hover:bg-[#F7F2EA] focus-visible:outline-2 focus-visible:outline-[#17130F]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-[0_6px_16px_rgba(23,19,15,0.1)]">
                  {judge.logo}
                </div>
                <span className="font-display text-xl font-bold text-[#17130F]">
                  {judge.name}
                </span>
              </div>
              <ExternalLink
                className="h-4 w-4 text-[#17130F]/55 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#17130F]"
                aria-hidden="true"
              />
            </div>

            <div className="mt-8">
              <p className="font-display text-5xl font-extrabold tracking-tight text-[#17130F] sm:text-6xl">
                <AnimatedCount target={judge.target} suffix={judge.suffix} active={inView} />
              </p>
              <p className="mt-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#403126]">
                problem solved
              </p>
            </div>
          </a>
        ))}
      </div>

      {/* Other platforms box */}
      <div className="mt-6 rounded-3xl border border-[#17130F]/14 bg-[#F0E9DD]/78 p-7 shadow-[0_18px_42px_-22px_rgba(23,19,15,0.4)] backdrop-blur-sm sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h4 className="font-display text-xl font-bold text-[#17130F]">
              Other platforms
            </h4>
            <p className="mt-1.5 text-sm text-[#403126]">
              Practice and contests across more judges.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {OTHER_PLATFORMS.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-2xl border border-[#17130F]/14 bg-[#FBF8F3] px-4 py-3 text-sm font-semibold text-[#17130F] shadow-[0_6px_16px_rgba(23,19,15,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#17130F]/30 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#17130F]"
              >
                {platform.logo}
                <span>{platform.name}</span>
                <ExternalLink
                  className="h-3.5 w-3.5 text-[#17130F]/45 transition-colors group-hover:text-[#17130F]"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
