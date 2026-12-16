import {ArrowDownRight, ArrowUpRight} from 'lucide-react';
import {HERO_PROFILE_IMAGE, PROOF_STATS} from '../data/portfolio';
import {CodeRainCanvas} from './motion/CodeRainCanvas';
import {FadeIn} from './motion/FadeIn';
import {InteractivePortraitCanvas} from './motion/InteractivePortraitCanvas';
import {Magnet} from './motion/Magnet';
import {smoothScrollTo} from './Navbar';

export function Hero() {
  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    window.history.replaceState(null, '', `#${id}`);
    smoothScrollTo(id);
  };

  return (
    <section
      id="top"
      className="relative scroll-mt-20 overflow-hidden border-b border-white/15 bg-[#0B0506] text-[#FFFFFF]"
    >
      {/* Falling Digital Code Rain Backdrop */}
      <CodeRainCanvas opacityClass="opacity-50" fadeColor="rgba(11, 5, 6, 0.1)" />

      {/* Crimson + Black Editorial Blend Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 72% 72% at 24% 44%, rgba(122, 11, 11, 0.74) 0%, rgba(72, 6, 7, 0.62) 50%, rgba(11, 5, 6, 0.78) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 md:pb-16 md:pt-14">
        {/* Top Hero Stage: Left Editorial Typography + Bottom-Right Corner Interactive Cutout Portrait */}
        <div className="relative grid items-end gap-8 border-b border-white/20 lg:min-h-[540px] lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Editorial White Serif Name Only + Role After It */}
          <div className="pb-6 sm:pb-10 lg:col-span-7 lg:pb-12">
            <FadeIn delay={0.05} y={18}>
              <p className="text-xs font-medium tracking-[0.2em] text-[#FFFFFF]/90 uppercase sm:text-sm">
                Building AI solutions &amp; web experiences
              </p>
            </FadeIn>

            <div className="overflow-hidden">
              <FadeIn as="h1" delay={0.15} y={36}>
                <span className="mt-5 block font-['Cormorant_Garamond'] text-[4.5rem] font-normal uppercase leading-[0.86] tracking-[-0.02em] text-[#FFFFFF] sm:mt-6 sm:text-[6.25rem] lg:text-[7.5rem]">
                  Ayan
                  <br />
                  Mondal
                </span>
              </FadeIn>
            </div>

            <FadeIn delay={0.28} y={18}>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-4 text-xs font-semibold tracking-[0.18em] text-[#FFFFFF] uppercase sm:max-w-xl sm:text-sm">
                <span>Computer Science &amp; AI</span>
                <span>Portfolio</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.38} y={18}>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#FFFFFF]/90 sm:text-base">
                1st-year B.Tech student at Newton School of Technology, Rishihood University. Turning complex ideas into clean full-stack products, interactive interfaces, and practical AI pipelines.
              </p>
            </FadeIn>

            <FadeIn delay={0.48} y={18}>
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Magnet padding={90} strength={4} className="w-full sm:w-auto">
                  <a
                    href="#projects"
                    onClick={(e) => handleAnchor(e, 'projects')}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0B0506] px-6 py-3 text-sm font-semibold text-[#FFFFFF] ring-1 ring-white/25 transition-colors duration-150 hover:bg-[#7A0B0B] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF] sm:w-auto"
                  >
                    Explore My Projects
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Magnet>

                <Magnet padding={80} strength={4.5} className="w-full sm:w-auto">
                  <a
                    href="#connect"
                    onClick={(e) => handleAnchor(e, 'connect')}
                    className="inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-lg border border-white/35 bg-[#19080A]/65 px-6 py-3 text-sm font-semibold text-[#FFFFFF] backdrop-blur-sm transition-colors duration-150 hover:bg-[#FFFFFF] hover:text-[#0B0506] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF] sm:w-auto"
                  >
                    Make a Connection
                  </a>
                </Magnet>

                <a
                  href="https://github.com/ayanmondal8098134-sketch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap px-2 py-2 text-sm font-medium text-[#FFFFFF]/90 underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF] sm:justify-start"
                >
                  GitHub Profile
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Right Corner: Interactive Light-Green Shirt Cutout Portrait with Colorful Cursor Disperse & Reassemble */}
          <FadeIn
            delay={0.25}
            y={30}
            className="flex justify-end self-end lg:col-span-5"
          >
            <InteractivePortraitCanvas
              src={HERO_PROFILE_IMAGE}
              alt="Interactive cutout portrait of Ayan Mondal in a light green shirt"
              className="ml-auto w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[440px]"
            />
          </FadeIn>
        </div>

        {/* Quantitative Proof Strip */}
        <div className="mt-8 grid grid-cols-1 gap-3 pt-2 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {PROOF_STATS.map((stat, idx) => (
            <FadeIn
              key={stat.label}
              delay={0.1 + idx * 0.08}
              y={24}
              className="rounded-xl border border-[#991B1B]/45 bg-[#140708]/90 p-4 shadow-lg backdrop-blur-sm sm:p-5"
            >
              <p className="font-['JetBrains_Mono'] text-xl font-semibold tabular-nums text-[#FFFFFF] sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#FFFFFF] sm:mt-2">{stat.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#EADADA]/85">{stat.detail}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
