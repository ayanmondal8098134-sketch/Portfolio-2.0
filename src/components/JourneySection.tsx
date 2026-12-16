import {BEYOND_CODE, EDUCATION} from '../data/portfolio';
import {FadeIn} from './motion/FadeIn';
import {ResilientImage} from './ResilientImage';

export function JourneySection() {
  return (
    <section
      id="journey"
      className="bg-black-crimson-mix scroll-mt-20 border-b border-white/15 py-14 text-[#FFFFFF] sm:py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn>
          <p className="font-['JetBrains_Mono'] text-xs font-medium tabular-nums text-[#F87171]">
            03. The Journey
          </p>
          <h2 className="mt-3 max-w-2xl text-balance font-['Cormorant_Garamond'] text-3xl font-semibold tracking-tight text-[#FFFFFF] sm:text-5xl">
            Learning in public. Growing beyond the screen.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#EADADA]/85 sm:text-base">
            Computer science is the focus, but community, music, sport, and curiosity are what keep the journey grounded.
          </p>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EDUCATION.map((edu, idx) => (
            <FadeIn
              key={edu.code}
              as="article"
              delay={idx * 0.12}
              x={idx === 0 ? -40 : 40}
              y={0}
              duration={0.85}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#991B1B]/45 bg-gradient-to-br from-[#21080B] to-[#110607]"
            >
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/15">
                <ResilientImage
                  src={edu.image}
                  alt={edu.institution}
                  title={edu.institution}
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="font-['JetBrains_Mono'] text-xs font-medium tabular-nums text-[#F87171]">
                    {edu.code} · {edu.period}
                  </p>
                  <h3 className="mt-2 font-['Cormorant_Garamond'] text-2xl font-semibold text-[#FFFFFF]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#FFFFFF]/90">{edu.institution}</p>
                  <p className="mt-1 text-xs text-[#EADADA]/75">{edu.location}</p>
                </div>

                <p className="mt-5 border-t border-white/15 pt-4 text-sm leading-relaxed text-[#EADADA]/85">
                  {edu.note}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-12 border-t border-white/15 pt-10">
          <FadeIn>
            <h3 className="font-['Cormorant_Garamond'] text-2xl font-semibold text-[#FFFFFF]">
              Life beyond code
            </h3>
          </FadeIn>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BEYOND_CODE.map((interest, idx) => (
              <FadeIn
                key={interest.title}
                delay={idx * 0.1}
                y={24}
                className="rounded-xl border border-[#991B1B]/45 bg-gradient-to-br from-[#21080B] to-[#110607] p-6"
              >
                <h4 className="font-['Cormorant_Garamond'] text-xl font-semibold text-[#FFFFFF]">
                  {interest.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#EADADA]/85">
                  {interest.description}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
