
// PAGE 02 — ABOUT: portrait left, professional introduction right.
import type { PageTheme } from '../utils/themeGlide';

export interface AboutShowcaseProps {
  theme: PageTheme;
}

export function AboutShowcase({ theme }: AboutShowcaseProps) {
  return (
    <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
      <h2
        className="glide-transition font-display text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl lg:text-5xl"
        style={{ color: theme.textHex }}
      >
        ABOUT
      </h2>

      {/* Portrait LEFT — Introduction RIGHT */}
      <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-14">

        {/* LEFT — Portrait */}
        <div className="order-1 flex justify-center lg:col-span-5 lg:justify-start">
          <img
            decoding="async"
            loading="lazy"
            src="/assets/portrait/bidhan-nath.webp"
            alt="Bidhan Nath"
            draggable={false}
            className="block h-[320px] w-auto select-none object-contain object-bottom sm:h-[390px] lg:h-[460px]"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)',
            }}
          />
        </div>

        {/* RIGHT — Introduction and professional summary */}
        <div
          className="glide-transition order-2 space-y-6 text-left text-[17px] leading-[1.78] sm:text-[19px] lg:col-span-7"
          style={{ color: theme.textHex }}
        >
          <p>
            I am currently a CSE Graduate from Premier University, Chittagong.
            I have a strong base in programming, algorithms, and software design.
          </p>

          <p style={{ color: theme.isLight ? '#282019' : '#D6C6AF' }}>
            I focus on writing clean and efficient code. I enjoy learning new
            things and improving my skills through real projects.
          </p>
        </div>

      </div>
    </div>
  );
}
