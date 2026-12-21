// PAGE 04 — SKILLS: technical skills, grouped logos, and skill details.
import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import type { PageTheme } from '../utils/themeGlide';

export interface SkillsShowcaseProps {
  theme: PageTheme;
}

interface SkillItem {
  id: string;
  name: string;
  accent: string;
  logo: ReactNode;
}

const ROW_LTR: readonly SkillItem[] = [
  {
    id: 'flutter',
    name: 'Flutter',
    accent: '#54C5F8',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357z" fill="#54C5F8" />
        <path d="M14.314 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.386z" fill="#29B6F6" />
        <path d="M14.327 24l3.673-3.673-3.673-3.673-3.673 3.673L14.327 24z" fill="#01579B" />
        <path d="M14.327 16.654l3.673-3.673 3.7 3.686-3.7 3.66-3.673-3.673z" fill="#0277BD" opacity="0.88" />
      </svg>
    ),
  },
  {
    id: 'dart',
    name: 'Dart',
    accent: '#0175C2',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <path d="M4.105 4.105L18.42 1.158l-3.053 3.053L4.105 4.105z" fill="#00D2B8" />
        <path d="M4.105 4.105L1.158 18.42l3.053-3.053-.106-11.262z" fill="#55DDCA" />
        <path d="M4.105 4.105l11.262.106 7.475 7.475v7.474l-3.684 3.684h-7.474L4.21 15.368 4.105 4.105z" fill="#0175C2" />
        <path d="M15.368 4.21l7.474 7.475v7.474l-3.684 3.684-3.79-18.632z" fill="#29B6F6" />
        <path d="M11.684 22.842l-7.473-7.474 14.947 7.474h-7.474z" fill="#02569B" />
      </svg>
    ),
  },
  {
    id: 'firebase',
    name: 'Firebase',
    accent: '#FFA000',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <path d="M4.7 17.75L7.65 1.88a.55.55 0 0 1 1.03-.16l2.8 5.25 1.98-3.76a.55.55 0 0 1 .98.02l1.9 3.92 3.16-1.6a.55.55 0 0 1 .79.42L21.3 17.75l-7.85 4.35a1.9 1.9 0 0 1-1.85 0L4.7 17.75z" fill="#FFA000" />
        <path d="M4.7 17.75l6.78-10.78-2.8-5.25a.55.55 0 0 0-1.03.16L4.7 17.75z" fill="#F57C00" />
        <path d="M4.7 17.75l11.64-10.6 3.95 10.6-7.84 4.35a1.9 1.9 0 0 1-1.85 0L4.7 17.75z" fill="#FFCA28" />
      </svg>
    ),
  },
  {
    id: 'android-studio',
    name: 'Android Studio',
    accent: '#3DDC84',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="#1D2B36" />
        <path d="M12 4.5l-5.8 14h2.4l3.4-8.4 3.4 8.4h2.4L12 4.5z" fill="#3DDC84" />
        <circle cx="12" cy="11.2" r="2.2" fill="#4285F4" />
        <path d="M6.8 14.4a6.4 6.4 0 0 0 10.4 0" fill="none" stroke="#F4F6F8" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'provider',
    name: 'Provider',
    accent: '#29B6F6',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#0F2A3D" stroke="#29B6F6" strokeWidth="1.4" />
        <path d="M12 5.5l6 3.5v6L12 18.5 6 15V9l6-3.5z" fill="#29B6F6" fillOpacity="0.3" stroke="#54C5F8" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="2.5" fill="#54C5F8" />
      </svg>
    ),
  },
  {
    id: 'c',
    name: 'C',
    accent: '#A8B9CC',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <polygon points="12,1.5 21.5,7 21.5,17 12,22.5 2.5,17 2.5,7" fill="#283593" />
        <polygon points="12,1.5 21.5,7 21.5,17 12,12" fill="#3949AB" opacity="0.55" />
        <path d="M16.2 9.4a5.2 5.2 0 1 0 0 5.2l-2.3-1.35a2.6 2.6 0 1 1 0-2.5z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'cpp',
    name: 'C++',
    accent: '#00599C',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <polygon points="12,1.5 21.5,7 21.5,17 12,22.5 2.5,17 2.5,7" fill="#00599C" />
        <polygon points="12,1.5 21.5,7 21.5,17 12,12" fill="#004482" />
        <path d="M12.6 9.3a4.6 4.6 0 1 0 0 5.4l-1.9-1.2a2.4 2.4 0 1 1 0-3z" fill="#FFFFFF" />
        <path d="M14.5 11.4h3v1.2h-3zm1-1h1.2v3.2h-1.2zm3.2 1h2.8v1.2h-2.8zm.8-1h1.2v3.2h-1.2z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'python',
    name: 'Python',
    accent: '#FFD43B',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <path d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v2.7h4v.9H6.5S3 7 3 11.1s3.1 4 3.1 4h1.9v-2.1s-.1-3.1 3-3.1h4.1s2.8 0 2.8-2.7V4.6S18.3 2 11.9 2zm-2 1.6a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z" fill="#3776AB" />
        <path d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-2.7h-4v-.9h5.6s3.5.4 3.5-3.7-3.1-4-3.1-4h-1.9V11s.1 3.1-3 3.1H8.9s-2.8 0-2.8 2.7v2.6S5.7 22 12.1 22zm2-1.6a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z" fill="#FFD43B" />
      </svg>
    ),
  },
  {
    id: 'php',
    name: 'PHP',
    accent: '#777BB4',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="11.2" ry="6.6" fill="#777BB4" stroke="#B3B7DF" strokeWidth="0.6" />
        <text x="12" y="14.6" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="800" fontStyle="italic" fontSize="7.4" fill="#FFFFFF">php</text>
      </svg>
    ),
  },
  {
    id: 'laravel',
    name: 'Laravel',
    accent: '#FF2D20',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <path d="M3.5 6l4-2 4 2v7.8l4 2 4-2v-3.8l-4-2V6l4 2v7.8l-8 4-8-4V6z" fill="none" stroke="#FF2D20" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M7.5 4v7.8l4 2" fill="none" stroke="#FF2D20" strokeWidth="1.5" strokeLinejoin="round" opacity="0.7" />
      </svg>
    ),
  },
  {
    id: 'rest-api',
    name: 'REST API',
    accent: '#38BDF8',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="3" width="20" height="18" rx="4" fill="#0B2233" stroke="#38BDF8" strokeWidth="1.4" />
        <path d="M8.5 8.5L5.5 12l3 3.5M15.5 8.5l3 3.5-3 3.5M13.2 7.5l-2.4 9" fill="none" stroke="#38BDF8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    accent: '#F7DF1E',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3.2" fill="#F7DF1E" />
        <text x="13.5" y="18.2" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="900" fontSize="11" fill="#17130F">JS</text>
      </svg>
    ),
  },
];

const ROW_RTL: readonly SkillItem[] = [
  {
    id: 'mysql',
    name: 'MySQL',
    accent: '#00758F',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="8" ry="3.2" fill="#00758F" />
        <path d="M4 6v6c0 1.77 3.58 3.2 8 3.2s8-1.43 8-3.2V6c0 1.77-3.58 3.2-8 3.2S4 7.77 4 6z" fill="#00618A" />
        <path d="M4 12v6c0 1.77 3.58 3.2 8 3.2s8-1.43 8-3.2v-6c0 1.77-3.58 3.2-8 3.2s-8-1.43-8-3.2z" fill="#F29111" />
      </svg>
    ),
  },
  {
    id: 'tensorflow',
    name: 'TensorFlow',
    accent: '#FF6F00',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <path d="M12 2L3 7.2v4.3l4.2-2.4v2.6l2.4-1.4v10.6L12 22.3l2.4-1.4V10.3l2.4 1.4V9.1l4.2 2.4V7.2L12 2z" fill="#FF6F00" />
        <path d="M12 2v20.3l2.4-1.4V10.3l2.4 1.4V9.1l4.2 2.4V7.2L12 2z" fill="#FFA000" opacity="0.88" />
      </svg>
    ),
  },
  {
    id: 'google-colab',
    name: 'Google Colab',
    accent: '#F9AB00',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <circle cx="8.5" cy="12" r="5" fill="none" stroke="#F9AB00" strokeWidth="3.2" />
        <circle cx="15.5" cy="12" r="5" fill="none" stroke="#E8710A" strokeWidth="3.2" />
        <path d="M12 8.2a5 5 0 0 1 0 7.6" fill="none" stroke="#F9AB00" strokeWidth="3.2" />
      </svg>
    ),
  },
  {
    id: 'llm-api',
    name: 'LLM API',
    accent: '#A78BFA',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#1E1833" stroke="#A78BFA" strokeWidth="1.3" />
        <path d="M12 5.2l1.6 4.4 4.4 1.6-4.4 1.6L12 17.2l-1.6-4.4-4.4-1.6 4.4-1.6L12 5.2z" fill="#C4B5FD" />
        <circle cx="17.5" cy="6.8" r="1.2" fill="#A78BFA" />
      </svg>
    ),
  },
  {
    id: 'git',
    name: 'Git',
    accent: '#F05032',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <path d="M21.6 10.9L13.1 2.4a1.5 1.5 0 0 0-2.2 0L9.1 4.2l2.3 2.3a1.8 1.8 0 0 1 2.3 2.3l2.2 2.2a1.8 1.8 0 1 1-1.1 1l-2-2v5.3a1.8 1.8 0 1 1-1.5 0V9.9a1.8 1.8 0 0 1-1-2.3L8.1 5.3 2.4 10.9a1.5 1.5 0 0 0 0 2.2l8.5 8.5a1.5 1.5 0 0 0 2.2 0l8.5-8.5a1.5 1.5 0 0 0 0-2.2z" fill="#F05032" />
      </svg>
    ),
  },
  {
    id: 'github',
    name: 'GitHub',
    accent: '#F0E9DD',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.8c.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" fill="#F0E9DD" />
      </svg>
    ),
  },
  {
    id: 'vscode',
    name: 'VS Code',
    accent: '#007ACC',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <path d="M17.5 2L8.2 10.6 4 7.4 2.5 8.5v7L4 16.6l4.2-3.2 9.3 8.6 4-2V4l-4-2zm0 5.1v9.8L11.4 12l6.1-4.9z" fill="#007ACC" />
        <path d="M17.5 2l4 2v16l-4 2V2z" fill="#1F9CF0" />
      </svg>
    ),
  },
  {
    id: 'postman',
    name: 'Postman',
    accent: '#FF6C37',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#FF6C37" />
        <path d="M15.8 7.6l-7.2 6.8 2.1 2.1 7.2-6.8-2.1-2.1z" fill="#FFFFFF" />
        <circle cx="15.4" cy="8.6" r="1.4" fill="#17130F" />
        <path d="M6.8 17.2l2.6-.7-1.9-1.9-.7 2.6z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'algorithm',
    name: 'Algorithm',
    accent: '#34D399',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#102921" stroke="#34D399" strokeWidth="1.2" />
        <circle cx="12" cy="6.5" r="2" fill="#34D399" />
        <circle cx="7" cy="15.5" r="2" fill="#6EE7B7" />
        <circle cx="17" cy="15.5" r="2" fill="#6EE7B7" />
        <path d="M10.8 8.2L8.2 13.8M13.2 8.2l2.6 5.6M9 15.5h6" stroke="#34D399" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    accent: '#FBBF24',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#2A2010" stroke="#FBBF24" strokeWidth="1.2" />
        <path d="M12 5.2a4.6 4.6 0 0 0-2.6 8.4V15h5.2v-1.4A4.6 4.6 0 0 0 12 5.2z" fill="#FBBF24" />
        <rect x="9.6" y="16.2" width="4.8" height="1.5" rx="0.7" fill="#FDE68A" />
        <rect x="10.4" y="18.3" width="3.2" height="1.2" rx="0.6" fill="#FDE68A" />
      </svg>
    ),
  },
  {
    id: 'software-design',
    name: 'Software Design',
    accent: '#60A5FA',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#122136" stroke="#60A5FA" strokeWidth="1.2" />
        <rect x="5.5" y="5.5" width="5.5" height="5.5" rx="1.2" fill="#60A5FA" />
        <rect x="13" y="5.5" width="5.5" height="5.5" rx="1.2" fill="#93C5FD" fillOpacity="0.65" />
        <rect x="5.5" y="13" width="13" height="5.5" rx="1.2" fill="#3B82F6" fillOpacity="0.85" />
      </svg>
    ),
  },
  {
    id: 'clean-architecture',
    name: 'Clean Architecture',
    accent: '#2DD4BF',
    logo: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#0F2625" stroke="#2DD4BF" strokeWidth="1.4" />
        <circle cx="12" cy="12" r="6.4" fill="none" stroke="#5EEAD4" strokeWidth="1.4" />
        <circle cx="12" cy="12" r="3.4" fill="#2DD4BF" fillOpacity="0.35" stroke="#99F6E4" strokeWidth="1.3" />
      </svg>
    ),
  },
];

function SkillMarqueeRow({
  items,
  direction,
  onSelect,
}: {
  items: readonly SkillItem[];
  direction: 'ltr' | 'rtl';
  onSelect: (skill: SkillItem) => void;
}) {
  const track = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden py-2 sm:py-3"
      style={{
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)',
        maskImage:
          'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%)',
      }}
    >
      <div
       className={`flex w-max items-center gap-3 sm:gap-5 ${
          direction === 'ltr' ? 'skills-marquee-ltr' : 'skills-marquee-rtl'
        }`}
      >
        {track.map((skill, idx) => (
          <button
            key={`${skill.id}-${idx}`}
            type="button"
            onClick={() => onSelect(skill)}
            aria-label={skill.name}
            title={skill.name}
            className="group flex h-[76px] min-w-[84px] shrink-0 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#F0E9DD]/18 bg-[#221a15]/75 px-3 py-2 shadow-[0_14px_30px_-14px_rgba(12,9,7,0.58)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:scale-105 hover:border-[#F0E9DD]/45 hover:bg-[#2c221b]/90 focus-visible:outline-2 focus-visible:outline-[#F0E9DD] sm:h-28 sm:min-w-[124px] sm:gap-2 sm:px-5 sm:py-3"
          >
            <div className="h-8 w-8 transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12">
              {skill.logo}
            </div>
            <span className="whitespace-nowrap font-mono text-[10px] font-medium tracking-[0.04em] text-[#F0E9DD]/90">
              {skill.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function SkillsShowcase({ theme }: SkillsShowcaseProps) {
  const [selected, setSelected] = useState<SkillItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8">
      <h2
        className="glide-transition font-display text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl lg:text-5xl"
        style={{ color: theme.textHex }}
      >
        SKILLS
      </h2>

      <div className="mt-6 space-y-1 sm:mt-14 sm:space-y-8">
        {/* Part 1: Left → Right continuous marquee */}
        <SkillMarqueeRow items={ROW_LTR} direction="ltr" onSelect={setSelected} />

        {/* Part 2: Right → Left continuous marquee */}
        <SkillMarqueeRow items={ROW_RTL} direction="rtl" onSelect={setSelected} />
      </div>

      {/* Skill Logo Popup with Name beneath */}
      {selected && typeof document !== 'undefined'
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={selected.name}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-6 backdrop-blur-sm"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="skill-popup-card relative flex w-full max-w-[300px] flex-col items-center rounded-3xl border bg-[#221a15] px-8 py-10 text-center shadow-[0_32px_70px_rgba(0,0,0,0.68)]"
                style={{ borderColor: `${selected.accent}66` }}
              >
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close popup"
                  className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F0E9DD]/75 transition-colors hover:bg-white/15 hover:text-[#F0E9DD]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>

                <div
                  className="flex h-24 w-24 items-center justify-center rounded-2xl p-4 shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
                  style={{
                    backgroundColor: `${selected.accent}1f`,
                    boxShadow: `inset 0 0 0 1px ${selected.accent}55, 0 16px 36px rgba(0,0,0,0.45)`,
                  }}
                >
                  {selected.logo}
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#F0E9DD]">
                  {selected.name}
                </h3>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
