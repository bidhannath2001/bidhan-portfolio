// PAGE 06 — RESEARCH: applied research topics and technical process.
import { BrainCircuit, Smartphone, Sparkles, Terminal } from 'lucide-react';
import type { PageTheme } from '../utils/themeGlide';

export interface ResearchShowcaseProps {
  theme: PageTheme;
}

const FOCUS_AREAS = [
  {
    id: 'vision',
    title: 'Deep learning for vision',
    description:
      'Handwritten text recognition with TensorFlow — preprocessing, training and optimising the model for accuracy.',
    Icon: BrainCircuit,
  },
  {
    id: 'llm',
    title: 'LLM-powered applications',
    description:
      'A Flutter chatbot that talks to LLM APIs for real-time conversations, built with Provider state management.',
    Icon: Sparkles,
  },
  {
    id: 'mobile-ai',
    title: 'Applied AI on mobile',
    description:
      'Bringing ML ideas into polished, production-minded apps with clean architecture.',
    Icon: Smartphone,
  },
] as const;

const PIPELINE_STEPS = [
  { step: '01', title: 'Image preprocessing', detail: 'Clean & normalise inputs' },
  { step: '02', title: 'Model training', detail: 'TensorFlow on Google Colab' },
  { step: '03', title: 'Optimisation', detail: 'Tune to improve accuracy' },
  { step: '04', title: 'Digital text', detail: 'Handwriting → text output' },
] as const;

export function ResearchShowcase({ theme }: ResearchShowcaseProps) {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8">
      <div className="flex flex-wrap items-center gap-3">
        <h2
          className="glide-transition font-display text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl lg:text-5xl"
          style={{ color: theme.textHex }}
        >
          RESEARCH
        </h2>
        <span
          className="glide-transition inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em]"
          style={{ color: theme.mutedTextHex }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
          <span>05 / LAB.IPYNB</span>
        </span>
      </div>

      <h3
        className="glide-transition mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl"
        style={{ color: theme.textHex }}
      >
        Research &amp; AI/ML
      </h3>
      <p
        className="glide-transition mt-2 max-w-2xl text-sm leading-relaxed sm:text-base"
        style={{ color: theme.mutedTextHex }}
      >
        Where I explore how machines learn, from vision models to language-model apps.
      </p>

      <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:mt-10 lg:grid-cols-[1fr_1.06fr] lg:gap-8">
        {/* Left Column: 3 AI/ML Focus Cards */}
        <div className="space-y-4">
          {FOCUS_AREAS.map(({ id, title, description, Icon }) => (
            <article
              key={id}
              className="group flex items-start gap-4 rounded-3xl border border-[#282019]/12 bg-[#F7F2E9]/92 p-5 shadow-[0_16px_38px_-18px_rgba(23,19,15,0.24)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#FAF6EF] hover:shadow-[0_22px_46px_-18px_rgba(23,19,15,0.3)] sm:p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#403126]/16 bg-[#E9DECC] text-[#282019] transition-transform duration-300 group-hover:scale-105">
                <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h4 className="font-display text-base font-bold tracking-tight text-[#17130F] sm:text-[17px]">
                  {title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#403126]/90">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Right Column: Applied ML Pipeline + Dark research.log terminal */}
        <div className="space-y-5">
          {/* Pipeline card */}
          <div className="rounded-3xl border border-[#282019]/12 bg-[#F7F2E9]/94 p-6 shadow-[0_16px_38px_-18px_rgba(23,19,15,0.24)] backdrop-blur-sm sm:p-7">
            <div className="flex items-start gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#403126]">
              <span
                className="mt-1.5 h-2 w-2 shrink-0 rounded-[2px] bg-[#0284C7]"
                aria-hidden="true"
              />
              <span>APPLIED ML PIPELINE · HANDWRITTEN TEXT RECOGNITION</span>
            </div>

            <ol className="relative mt-6 space-y-5">
              {/* Vertical dashed connector line */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 left-[19px] top-5 w-px border-l border-dashed border-[#403126]/35"
              />

              {PIPELINE_STEPS.map(({ step, title, detail }) => (
                <li key={step} className="relative flex items-center gap-4">
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#403126]/28 bg-[#FAF6EF] font-mono text-xs font-bold text-[#17130F] shadow-[0_6px_14px_-6px_rgba(23,19,15,0.2)]">
                    {step}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[#17130F] sm:text-[15px]">
                      {title}
                    </p>
                    <p className="text-xs text-[#625044] sm:text-[13px]">{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Dark Terminal research.log */}
          <div className="overflow-hidden rounded-3xl border border-[#282019]/25 bg-[#11151B] shadow-[0_22px_50px_-18px_rgba(10,12,16,0.65)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3 font-mono text-[11px] text-[#94A3B8]">
              <Terminal className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>research.log</span>
            </div>

            <div className="space-y-2 px-5 py-4 font-mono text-[12px] leading-relaxed text-[#CBD5E1] sm:text-[13px]">
              <p className="flex flex-wrap gap-x-1.5">
                <span className="text-[#34D399]">✓</span>
                <span className="text-[#94A3B8]">project</span>
                <span className="font-semibold text-[#7DD3FC]">HandWritten to Text</span>
                <span className="text-[#64748B]">// Python, TensorFlow, Google Colab</span>
              </p>
              <p className="flex flex-wrap gap-x-1.5">
                <span className="text-[#34D399]">✓</span>
                <span className="text-[#94A3B8]">project</span>
                <span className="font-semibold text-[#7DD3FC] underline decoration-[#7DD3FC]/40 underline-offset-4">
                  AI ChatBot
                </span>
                <span className="text-[#64748B]">// Flutter, Dart, OpenRouter API, Provider</span>
              </p>
              <p className="text-[#64748B]">// publications: none yet — on the roadmap</p>
              <p className="flex flex-wrap items-center gap-1 pt-0.5 text-[#E2E8F0]">
                <span className="font-semibold text-[#38BDF8]">goals</span>
                <span>=</span>
                <span className="text-[#FDE68A]">
                  [&quot;Grow in AI &amp; ML&quot;, &quot;Publish research papers&quot;]
                </span>
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-[#38BDF8]"
                />
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
