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
      className="scroll-mt-20 border-b border-white/10 py-14 sm:py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn>
          <p className="font-['JetBrains_Mono'] text-xs font-medium tabular-nums text-[#b8f244]">
            04. Milestones
          </p>
          <h2 className="mt-3 max-w-2xl text-balance font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#f1f5f0] sm:text-4xl">
            Small wins. Real lessons. Meaningful participation.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9aa89d] sm:text-base">
            Credentials matter most for the work behind them: shipping under pressure, learning new tools, making decisions, and showing up for the community.
          </p>
        </FadeIn>

        <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/12 bg-[#121a15]">
          {MILESTONES.map((item, idx) => (
            <FadeIn
              key={item.id}
              delay={idx * 0.08}
              y={20}
              className="flex flex-col gap-4 p-6 transition-colors duration-150 hover:bg-[#17211b]/60 sm:flex-row sm:items-center sm:justify-between sm:px-8"
            >
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#9aa89d]">
                  {item.issuer} · <span className="tabular-nums">{item.date}</span>
                </p>
                <h3 className="mt-1.5 font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#f1f5f0]">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm text-[#9aa89d]">{item.summary}</p>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectMilestone(item)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-[#17211b] px-4 py-2 text-xs font-semibold text-[#f1f5f0] transition-colors duration-150 hover:border-[#b8f244]/60 hover:text-[#b8f244] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f244]"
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
