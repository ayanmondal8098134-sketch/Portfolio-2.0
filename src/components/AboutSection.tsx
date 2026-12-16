import {ArrowDownRight} from 'lucide-react';
import {AnimatedText} from './motion/AnimatedText';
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
      className="relative flex min-h-[75vh] items-center justify-center border-b border-white/10 bg-[#0b110d] px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-10 text-center sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <p className="font-['JetBrains_Mono'] text-xs font-medium tabular-nums text-[#b8f244]">
            Approach &amp; Intent
          </p>
          <h2 className="mt-3 font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-tight text-[#f1f5f0] sm:text-5xl">
            From rough ideas to products people return to.
          </h2>
        </FadeIn>

        <AnimatedText
          text="I care about the whole path from a first sketch to a working product — the interface, the AI and engineering logic behind it, and the clarity that makes complex tools feel effortless. Whether it is an 8-hour hackathon sprint or a long-term build, let's create something genuinely useful together."
          className="max-w-2xl text-center text-lg font-medium leading-relaxed text-[#f1f5f0] sm:text-xl md:text-2xl"
        />

        <FadeIn delay={0.15} y={24}>
          <Magnet padding={100} strength={4}>
            <a
              href="#connect"
              onClick={handleConnect}
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#b8f244] px-6 py-3 text-sm font-semibold text-[#0d180e] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f244]"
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
