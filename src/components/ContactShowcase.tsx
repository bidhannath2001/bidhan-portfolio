// PAGE 08 — CONTACT: contact methods and closing call to action.
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import type { PageTheme } from '../utils/themeGlide';

export interface ContactShowcaseProps {
  theme: PageTheme;
}

interface SocialLink {
  id: string;
  name: string;
  handle: string;
  url: string;
  accent: string;
  logo: ReactNode;
}

const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@bidhannath2001',
    url: 'https://github.com/bidhannath2001',
    accent: '#24292F',
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.8c.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"
          fill="#17130F"
        />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'in/bidhan-nath',
    url: 'https://linkedin.com/in/bidhan-nath-399b43239',
    accent: '#0A66C2',
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
        <path
          d="M7.6 9.8v7.6M7.6 6.8v.1M11.6 17.4v-7.6M11.6 12.6c0-1.7 1.2-2.9 2.8-2.9 1.6 0 2.5 1.1 2.5 3v4.7"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'bidhannath2001',
    url: 'https://www.facebook.com/bidhannath2001',
    accent: '#1877F2',
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <circle cx="12" cy="12" r="10.2" fill="#1877F2" />
        <path
          d="M13.5 22v-8.4h2.8l.42-3.2h-3.22V8.35c0-.92.26-1.55 1.6-1.55h1.7V3.95c-.3-.04-1.32-.13-2.5-.13-2.48 0-4.18 1.51-4.18 4.29v2.29H7.3v3.2h2.82V22h3.38z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: 'Bidhan_KN',
    url: 'https://leetcode.com/Bidhan_KN',
    accent: '#FFA116',
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          d="M13.48 2.42a1.2 1.2 0 0 1 1.7 0l1.1 1.1a1.2 1.2 0 0 1 0 1.7l-7.2 7.2a1.4 1.4 0 0 0 0 1.98l4.15 4.15a1.4 1.4 0 0 0 1.98 0l2.15-2.15a1.2 1.2 0 1 1 1.7 1.7l-2.15 2.15a3.8 3.8 0 0 1-5.38 0l-4.15-4.15a3.8 3.8 0 0 1 0-5.38l6.1-6.1z"
          fill="#FFA116"
        />
        <path
          d="M9.6 13.4a1.1 1.1 0 0 1 1.1-1.1h9.1a1.1 1.1 0 1 1 0 2.2h-9.1a1.1 1.1 0 0 1-1.1-1.1z"
          fill="#17130F"
        />
      </svg>
    ),
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    handle: '-Bidhan-',
    url: 'https://codeforces.com/profile/-Bidhan-',
    accent: '#1F8ACB',
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <rect x="2.5" y="9" width="5" height="11.5" rx="1.2" fill="#F4C430" />
        <rect x="9.5" y="3.5" width="5" height="17" rx="1.2" fill="#1F8ACB" />
        <rect x="16.5" y="12" width="5" height="8.5" rx="1.2" fill="#D93B3B" />
      </svg>
    ),
  },
];

export function ContactShowcase({ theme }: ContactShowcaseProps) {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col justify-between px-6 sm:px-8">
      <div>
        <h2
          className="glide-transition font-display text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl lg:text-5xl"
          style={{ color: theme.textHex }}
        >
          CONTACT
        </h2>

        <h3
          className="glide-transition mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl"
          style={{ color: theme.textHex }}
        >
          Let&apos;s connect
        </h3>
        <p
          className="glide-transition mt-2 max-w-xl text-sm leading-relaxed sm:text-base"
          style={{ color: theme.mutedTextHex }}
        >
          Find me across code repositories, professional profiles and competitive programming judges.
        </p>

        {/* 5 Real-Logo Profile Cards */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-8 lg:grid-cols-5">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex min-h-[116px] flex-col justify-between rounded-2xl border border-[#282019]/12 bg-[#FAF7F2] p-3.5 shadow-[0_12px_28px_-18px_rgba(23,19,15,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#282019]/28 hover:bg-white hover:shadow-[0_18px_36px_-18px_rgba(23,19,15,0.22)] focus-visible:outline-2 focus-visible:outline-[#17130F] sm:min-h-[124px] sm:p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#282019]/10 bg-[#F0E9DD]/75 transition-transform duration-300 group-hover:scale-110"
                  style={{ boxShadow: `inset 0 0 0 1px ${item.accent}1a` }}
                >
                  {item.logo}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#625044] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#17130F]"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-4">
                <h4 className="font-display text-sm font-bold tracking-tight text-[#17130F] sm:text-[15px]">
                  {item.name}
                </h4>
                <p className="mt-0.5 truncate font-mono text-[11px] font-medium text-[#625044]">
                  {item.handle}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Footer credit */}
      <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-[#282019]/14 pt-6 sm:mt-20 sm:flex-row">
        <p className="font-mono text-xs font-medium tracking-[0.04em] text-[#625044]">
          © {new Date().getFullYear()} Bidhan Nath
        </p>

        {/* <a
          href="https://www.linkedin.com/in/rahib-irtiza-abir-4a712b3a1/"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full border border-[#282019]/14 bg-[#FAF7F2] px-4 py-2 text-xs font-medium text-[#403126] shadow-[0_8px_20px_-12px_rgba(23,19,15,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A66C2]/45 hover:bg-white hover:text-[#17130F]"
        > */}
          {/* <span>Made by</span> */}
          {/* <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
            <path
              d="M7.6 9.8v7.6M7.6 6.8v.1M11.6 17.4v-7.6M11.6 12.6c0-1.7 1.2-2.9 2.8-2.9 1.6 0 2.5 1.1 2.5 3v4.7"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg> */}
          {/* <span className="font-semibold text-[#17130F]">Rahib Irtiza Abir</span>
          <ArrowUpRight className="h-3.5 w-3.5 opacity-65 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /> */}
        {/* </a> */}
      </footer>
    </div>
  );
}
