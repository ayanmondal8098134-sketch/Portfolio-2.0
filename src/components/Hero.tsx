import {ArrowDownRight, ArrowUpRight} from 'lucide-react';
import {HERO_PROFILE_IMAGE, PROOF_STATS} from '../data/portfolio';
import {FadeIn} from './motion/FadeIn';
import {Magnet} from './motion/Magnet';
import {smoothScrollTo} from './Navbar';
import {ResilientImage} from './ResilientImage';

export function Hero() {
  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    window.history.replaceState(null, '', `#${id}`);
    smoothScrollTo(id);
  };

  return (
    <section
      id="top"
      className="relative scroll-mt-20 overflow-hidden border-b border-white/10 bg-editorial-grid"
    >
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 md:pb-20 md:pt-16">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <FadeIn delay={0.05} y={20}>
                <p className="text-xs font-medium text-[#b8f244] sm:text-sm">
                  Open to collaborations · Hackathons · Tech communities
                </p>
              </FadeIn>

              <div className="overflow-hidden">
                <FadeIn as="h1" delay={0.15} y={40}>
                  <span className="mt-3 block max-w-2xl text-balance font-['Plus_Jakarta_Sans'] text-[2rem] font-bold leading-[1.1] tracking-tight text-[#f1f5f0] sm:mt-4 sm:text-5xl lg:text-[3.5rem]">
                    Building AI solutions, interactive web experiences, and driven communities.
                  </span>
                </FadeIn>
              </div>

              <FadeIn delay={0.35} y={20}>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#9aa89d] sm:mt-6 sm:text-lg">
                  Hi, I’m Ayan Mondal — a 1st-year B.Tech Computer Science &amp; AI student at Newton School of Technology, Rishihood University. I turn complex ideas into clean full-stack products, explore deep AI, and connect with curious builders.
                </p>
              </FadeIn>
            </div>

            <FadeIn delay={0.5} y={20}>
              <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Magnet padding={100} strength={4} className="w-full sm:w-auto">
                  <a
                    href="#projects"
                    onClick={(e) => handleAnchor(e, 'projects')}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#b8f244] px-6 py-3 text-sm font-semibold text-[#0d180e] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f244] sm:w-auto"
                  >
                    Explore My Projects
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Magnet>

                <Magnet padding={90} strength={4.5} className="w-full sm:w-auto">
                  <a
                    href="#connect"
                    onClick={(e) => handleAnchor(e, 'connect')}
                    className="inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-lg border border-white/15 bg-[#121a15] px-6 py-3 text-sm font-medium text-[#f1f5f0] transition-colors duration-150 hover:border-white/30 hover:bg-[#17211b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f244] sm:w-auto"
                  >
                    Make a Connection
                  </a>
                </Magnet>

                <a
                  href="https://github.com/ayanmondal8098134-sketch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap px-2 py-2 text-sm font-medium text-[#9aa89d] underline-offset-4 transition-colors hover:text-[#f1f5f0] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8f244] sm:justify-start"
                >
                  GitHub Profile
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.6} y={30} className="lg:col-span-5">
            <Magnet
              padding={150}
              strength={3}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
              className="h-full"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#121a15] sm:aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[380px]">
                <ResilientImage
                  src={HERO_PROFILE_IMAGE}
                  alt="Portrait of Ayan Mondal, Computer Science and AI student"
                  title="Ayan Mondal"
                  loading="eager"
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b110d]/95 via-[#0b110d]/60 to-transparent p-5 pt-16 sm:p-6">
                  <p className="text-xs font-medium text-[#b8f244]">Hello, world</p>
                  <p className="mt-1 font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#f1f5f0]">
                    Ayan Mondal
                  </p>
                  <p className="mt-1 text-xs text-[#d6dfd8]">
                    Sonipat, Haryana · Delhi NCR · CS &amp; AI ’30 · Curious by default
                  </p>
                </div>
              </div>
            </Magnet>
          </FadeIn>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 border-t border-white/10 pt-8 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {PROOF_STATS.map((stat, idx) => (
            <FadeIn
              key={stat.label}
              delay={0.15 + idx * 0.08}
              y={24}
              className="rounded-xl border border-white/10 bg-[#121a15] p-4 sm:p-5"
            >
              <p className="font-['JetBrains_Mono'] text-xl font-semibold tabular-nums text-[#b8f244] sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#f1f5f0] sm:mt-2">{stat.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#9aa89d]">{stat.detail}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
