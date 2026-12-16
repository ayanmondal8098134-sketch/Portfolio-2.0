import {ArrowDownRight} from 'lucide-react';
import {AnimatedText} from './motion/AnimatedText';
import {CodeRainCanvas} from './motion/CodeRainCanvas';
import {FadeIn} from './motion/FadeIn';
import {Magnet} from './motion/Magnet';
import {smoothScrollTo} from './Navbar';

export function AboutSection() {
  const handleConnect = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.history.replaceState(null, '', '#connect');
    smoothScrollTo('connect');
  };

  return (
    <section
      aria-label="About Ayan Mondal"
      className="relative flex min-h-[70vh] items-center justify-center overflow-hidden border-b border-white/15 bg-[#0B0506] px-4 py-20 text-[#FFFFFF] sm:px-6 sm:py-28"
    >
      <CodeRainCanvas opacityClass="opacity-28" fadeColor="rgba(11, 5, 6, 0.1)" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 75% 70% at 50% 50%, rgba(122, 11, 11, 0.78) 0%, rgba(76, 6, 6, 0.72) 55%, rgba(11, 5, 6, 0.85) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-10 text-center sm:gap-12 md:gap-14">
        <FadeIn delay={0} y={40}>
          <p className="font-['JetBrains_Mono'] text-xs font-medium tracking-[0.2em] text-[#FFFFFF]/85 uppercase">
            Approach &amp; Intent
          </p>
          <h2 className="mt-3 font-['Cormorant_Garamond'] text-4xl font-semibold tracking-tight text-[#FFFFFF] sm:text-6xl">
            From rough ideas to products people return to.
          </h2>
        </FadeIn>

        <AnimatedText
          text="I care about the whole path from a first sketch to a working product — the interface, the AI and engineering logic behind it, and the clarity that makes complex tools feel effortless. Whether it is an 8-hour hackathon sprint or a long-term build, let's create something genuinely useful together."
          className="max-w-2xl text-center text-lg font-medium leading-relaxed text-[#FFFFFF] sm:text-xl md:text-2xl"
        />

        <FadeIn delay={0.15} y={24}>
          <Magnet padding={100} strength={4}>
            <a
              href="#connect"
              onClick={handleConnect}
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B0506] px-6 py-3 text-sm font-semibold text-[#FFFFFF] ring-1 ring-white/25 transition-colors duration-150 hover:bg-[#7A0B0B] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
            >
              Start a Conversation
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Magnet>
        </FadeIn>
      </div>
    </section>
  );
}
