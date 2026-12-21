// PAGE 07 — JOURNEY: education, experience, certificates, and milestones.
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Calendar,
  Music,
  Trophy,
  X,
} from 'lucide-react';
import type { PageTheme } from '../utils/themeGlide';

export interface JourneyShowcaseProps {
  theme: PageTheme;
}

interface CertificatePreview {
  title: string;
  issuer: string;
  dateLabel: string;
  credentialId: string;
  details: string;
  imageSrc: string;
  imageAlt: string;
  verifyUrl?: string;
}

interface TimelineEntry {
  id: string;
  category: string;
  title: string;
  organization: string;
  dateLabel: string;
  note?: string;
  featured?: boolean;
  actionLabel?: string;
  verifyUrl?: string;
  certificate?: CertificatePreview;
}

const TORI_CERT: CertificatePreview = {
  title: 'Industrial Attachment Program at Tori IT',
  issuer: 'Tori IT',
  dateLabel: '04 October 2026',
  credentialId: 'Certificate No: TORI-IA-2026-0025 · Student ID: 0222220005101027',
  details:
    'Contributed to the project “Zapmor” as part of the “API Design” task during the Industrial Attachment Program at Tori IT.',
  imageSrc: '/assets/journey/tori-it-certificate.svg',
  imageAlt: 'Tori IT Certificate of Participation awarded to Bidhan Nath',
};

const OSTAD_CERT: CertificatePreview = {
  title: 'App Development with Flutter',
  issuer: 'OSTAD',
  dateLabel: '10th May 2026',
  credentialId: 'Certificate ID: C44362',
  details:
    'Completed the App Development with Flutter course and earned verified certification from OSTAD.',
  imageSrc: '/assets/journey/ostad-certificate.webp',
  imageAlt: 'OSTAD Certificate of Completion for App Development with Flutter',
  verifyUrl: 'https://ostad.app/share/certificate/c44362-bidhan-nath',
};

const TIMELINE_ENTRIES: readonly TimelineEntry[] = [
  {
    id: 'tori-it',
    category: 'EXPERIENCE & CERTIFICATION',
    title: 'Industrial Attachment Program at Tori IT',
    organization: 'Tori IT',
    dateLabel: '04 October 2026',
    featured: true,
    actionLabel: 'View certificate',
    certificate: TORI_CERT,
  },
  {
    id: 'ostad-flutter',
    category: 'CERTIFICATION',
    title: 'App Development with Flutter',
    organization: 'OSTAD',
    dateLabel: '10th May 2026',
    actionLabel: 'Verify certificate',
    verifyUrl: 'https://ostad.app/share/certificate/c44362-bidhan-nath',
    certificate: OSTAD_CERT,
  },
  {
    id: 'premier-bsc',
    category: 'EDUCATION',
    title: 'BSc in Computer Science & Engineering',
    organization: 'Premier University Chittagong',
    dateLabel: 'Nov 2022 - Present',
    note: 'Currently in the 4th year.',
  },
];

const ACHIEVEMENTS = [
  {
    id: 'cf-pupil',
    title: 'Codeforces Pupil',
    description: 'Reached the Pupil rank on Codeforces.',
    Icon: Trophy,
  },
  {
    id: 'flutter-cert',
    title: 'Certified in Flutter',
    description: 'App Development with Flutter — OSTAD.',
    Icon: BadgeCheck,
  },
  {
    id: 'industry',
    title: 'Industry exposure',
    description: 'Industrial Attachment Program at Tori IT.',
    Icon: Briefcase,
  },
  {
    id: 'beyond',
    title: 'Beyond the keyboard',
    description: 'Football to stay active, flute to stay creative.',
    Icon: Music,
  },
] as const;

export function JourneyShowcase({ theme }: JourneyShowcaseProps) {
  const [activeCert, setActiveCert] = useState<CertificatePreview | null>(null);

  useEffect(() => {
    if (!activeCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCert]);

  return (
    <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8">
      <h2
        className="glide-transition font-display text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl lg:text-5xl"
        style={{ color: theme.textHex }}
      >
        JOURNEY
      </h2>

      <div className="mt-3">
        <h3
          className="glide-transition font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl"
          style={{ color: theme.textHex }}
        >
          Education &amp; achievements
        </h3>
        <p
          className="glide-transition mt-2 max-w-2xl text-sm leading-relaxed sm:text-base"
          style={{ color: theme.mutedTextHex }}
        >
          Academic milestones, certifications and hands-on experience, newest first.
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 items-start gap-8 lg:mt-8 lg:grid-cols-[1.48fr_1fr] lg:gap-10">
        {/* Left Column: Timeline */}
        <div>
          <div
            className="glide-transition mb-4 flex items-center gap-2.5 font-mono text-sm font-medium tracking-[0.06em]"
            style={{ color: theme.mutedTextHex }}
          >
            <Calendar className="h-4 w-4 opacity-85" aria-hidden="true" />
            <span>Timeline</span>
          </div>

          <div className="relative pl-6 sm:pl-7">
            {/* Vertical timeline rail */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-[5px] top-3 w-[2px] rounded-full"
              style={{
                background:
                  'linear-gradient(180deg, rgba(40,32,25,0.68) 0%, rgba(98,80,68,0.42) 60%, rgba(98,80,68,0.12) 100%)',
              }}
            />

            {/* Active node indicator on newest milestone */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-9 h-3 w-3 rounded-full border-2 border-[#403126] bg-[#F7F2E9] shadow-[0_0_0_4px_rgba(64,49,38,0.14)]"
            />

            <div className="space-y-4">
              {TIMELINE_ENTRIES.map((entry) => (
                <article
                  key={entry.id}
                  className={`group relative overflow-hidden rounded-3xl border bg-[#F7F2E9]/92 p-5 shadow-[0_16px_38px_-18px_rgba(23,19,15,0.22)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#FAF6EF] hover:shadow-[0_22px_46px_-18px_rgba(23,19,15,0.28)] sm:px-6 sm:py-5 ${
                    entry.featured
                      ? 'border-[#625044]/45 ring-1 ring-[#625044]/15'
                      : 'border-[#282019]/12'
                  }`}
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#625044]">
                        {entry.category}
                      </p>

                      <h4 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-[#17130F] sm:text-xl">
                        {entry.title}
                      </h4>

                      <p className="mt-1 text-sm font-medium text-[#403126]/85">
                        {entry.organization}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#403126]/20 bg-[#EAE0D0] px-3 py-1 font-mono text-[11px] font-medium text-[#282019]">
                          <Calendar className="h-3 w-3 opacity-80" aria-hidden="true" />
                          <span>{entry.dateLabel}</span>
                        </span>

                        {entry.verifyUrl ? (
                          <a
                            href={entry.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 border-b border-dashed border-[#403126]/45 pb-0.5 text-sm font-medium text-[#282019] transition-colors hover:border-[#17130F] hover:text-[#17130F]"
                          >
                            <span>{entry.actionLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : entry.certificate ? (
                          <button
                            type="button"
                            onClick={() => setActiveCert(entry.certificate ?? null)}
                            className="inline-flex cursor-pointer items-center gap-1 border-b border-dashed border-[#403126]/45 pb-0.5 text-sm font-medium text-[#282019] transition-colors hover:border-[#17130F] hover:text-[#17130F]"
                          >
                            <span>{entry.actionLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        ) : null}
                      </div>

                      {entry.note ? (
                        <p className="mt-3.5 text-sm text-[#403126]/85">{entry.note}</p>
                      ) : null}
                    </div>

                    {entry.certificate ? (
                      <button
                        type="button"
                        onClick={() => setActiveCert(entry.certificate ?? null)}
                        aria-label={`Preview ${entry.title} certificate`}
                        className="relative aspect-[1.414/1] w-full shrink-0 cursor-pointer overflow-hidden rounded-xl border border-[#282019]/15 bg-white shadow-[0_10px_24px_-10px_rgba(23,19,15,0.28)] transition-transform duration-300 group-hover:scale-[1.03] sm:w-[168px]"
                      >
                        <img decoding="async"
                          src={entry.certificate.imageSrc}
                          alt={entry.certificate.imageAlt}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <span className="pointer-events-none absolute inset-0 bg-[#17130F]/0 transition-colors duration-300 group-hover:bg-[#17130F]/5" />
                      </button>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Achievements */}
        <div>
          <div
            className="glide-transition mb-4 flex items-center gap-2.5 font-mono text-sm font-medium tracking-[0.06em]"
            style={{ color: theme.mutedTextHex }}
          >
            <Trophy className="h-4 w-4 opacity-85" aria-hidden="true" />
            <span>Achievements</span>
          </div>

          <div className="space-y-3.5">
            {ACHIEVEMENTS.map(({ id, title, description, Icon }) => (
              <div
                key={id}
                className="flex items-center gap-4 rounded-3xl border border-[#282019]/12 bg-[#F7F2E9]/92 p-4 shadow-[0_14px_32px_-18px_rgba(23,19,15,0.2)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FAF6EF] hover:shadow-[0_18px_38px_-18px_rgba(23,19,15,0.26)] sm:px-5 sm:py-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#403126]/16 bg-[#E9DECC] text-[#282019]">
                  <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-display text-base font-bold tracking-tight text-[#17130F]">
                    {title}
                  </h4>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#403126]/85">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {activeCert && typeof document !== 'undefined'
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={activeCert.title}
              onClick={() => setActiveCert(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-[#17130F]/75 p-4 backdrop-blur-sm sm:p-6"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="skill-popup-card relative flex max-h-[calc(100vh-2rem)] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#D6C6AF]/35 bg-[#F7F2E9] shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
              >
                <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#282019]/12 px-6 py-4 sm:px-7">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#625044]">
                      {activeCert.issuer} · {activeCert.dateLabel}
                    </p>
                    <h4 className="mt-1 font-display text-lg font-bold tracking-tight text-[#17130F] sm:text-xl">
                      {activeCert.title}
                    </h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
                    aria-label="Close certificate preview"
                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#282019]/15 bg-[#EAE0D0] text-[#282019] transition-colors hover:bg-[#DFD2BD]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="min-h-0 flex-1 overflow-auto bg-[#EAE0D0]/65 p-4 sm:p-5">
                  <div className="overflow-hidden rounded-2xl border border-[#282019]/12 bg-white shadow-[0_18px_42px_-16px_rgba(23,19,15,0.3)]">
                    <img decoding="async" loading="lazy"
                      src={activeCert.imageSrc}
                      alt={activeCert.imageAlt}
                      className="mx-auto max-h-[56vh] w-full object-contain"
                    />
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-3 border-t border-[#282019]/12 px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-medium text-[#625044]">
                      {activeCert.credentialId}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#403126]/85">
                      {activeCert.details}
                    </p>
                  </div>

                  {activeCert.verifyUrl ? (
                    <a
                      href={activeCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#282019] px-4 py-2.5 text-sm font-medium text-[#F0E9DD] transition-colors hover:bg-[#17130F]"
                    >
                      <span>Verify on {activeCert.issuer}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
