import {ArrowUpRight} from 'lucide-react';
import {MILESTONES, type MilestoneItem} from '../data/portfolio';
import {FadeIn} from './motion/FadeIn';

interface MilestonesSectionProps {
  onSelectMilestone: (milestone: MilestoneItem) => void;
}

export function MilestonesSection({onSelectMilestone}: MilestonesSectionProps) {
  return (
    <section
      id="achievements"
      className="bg-crimson-editorial scroll-mt-20 border-b border-white/15 py-14 text-[#FFFFFF] sm:py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn>
          <p className="font-['JetBrains_Mono'] text-xs font-medium tabular-nums text-[#FFFFFF]/80">
            04. Milestones
          </p>
          <h2 className="mt-3 max-w-2xl text-balance font-['Cormorant_Garamond'] text-3xl font-semibold tracking-tight text-[#FFFFFF] sm:text-5xl">
            Small wins. Real lessons. Meaningful participation.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FFFFFF]/85 sm:text-base">
            Credentials matter most for the work behind them: shipping under pressure, learning new tools, making decisions, and showing up for the community.
          </p>
        </FadeIn>

        <div className="mt-10 divide-y divide-white/15 rounded-2xl border border-[#991B1B]/45 bg-gradient-to-br from-[#1C070A]/95 to-[#0D0506]/95 shadow-xl">
          {MILESTONES.map((item, idx) => (
            <FadeIn
              key={item.id}
              delay={idx * 0.08}
              y={20}
              className="flex flex-col gap-4 p-6 transition-colors duration-150 hover:bg-[#131317] sm:flex-row sm:items-center sm:justify-between sm:px-8"
            >
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#F87171]">
                  {item.issuer} · <span className="tabular-nums">{item.date}</span>
                </p>
                <h3 className="mt-1.5 font-['Cormorant_Garamond'] text-2xl font-semibold text-[#FFFFFF]">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm text-[#E5D8D8]/80">{item.summary}</p>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectMilestone(item)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#7A0B0B] px-4 py-2 text-xs font-semibold text-[#FFFFFF] ring-1 ring-white/20 transition-colors duration-150 hover:bg-[#961010] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                >
                  View credential details
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
