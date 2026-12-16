import {useState} from 'react';
import {CAPABILITIES, type CapabilityGroup} from '../data/portfolio';
import {FadeIn} from './motion/FadeIn';

const CAPABILITY_TABS: {id: CapabilityGroup; label: string}[] = [
  {id: 'all', label: 'All Capabilities'},
  {id: 'ai', label: 'AI & ML'},
  {id: 'web', label: 'Web & Product'},
  {id: 'systems', label: 'Languages & Cloud'},
];

export function CapabilitiesSection() {
  const [selectedGroup, setSelectedGroup] = useState<CapabilityGroup>('all');

  const visibleCapabilities =
    selectedGroup === 'all'
      ? CAPABILITIES
      : CAPABILITIES.filter((cap) => cap.group === selectedGroup);

  return (
    <section
      id="skills"
      className="bg-crimson-editorial scroll-mt-20 border-b border-white/15 py-14 text-[#FFFFFF] sm:py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-['JetBrains_Mono'] text-xs font-medium tabular-nums text-[#FFFFFF]/80">
              02. Capabilities
            </p>
            <h2 className="mt-3 max-w-2xl text-balance font-['Cormorant_Garamond'] text-3xl font-semibold tracking-tight text-[#FFFFFF] sm:text-5xl">
              A builder’s toolkit, still expanding.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FFFFFF]/85 sm:text-base">
              I care about the whole path from a rough idea to a useful product — the interface, the logic behind it, and the reason someone would come back to it.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter capabilities by focus area"
            className="flex w-full items-center gap-1 overflow-x-auto rounded-xl border border-white/15 bg-[#0A0A0C]/85 p-1 md:w-auto"
          >
            {CAPABILITY_TABS.map((tab) => {
              const isActive = selectedGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedGroup(tab.id)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF] ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#0A0A0C]'
                      : 'text-[#FFFFFF]/80 hover:text-[#FFFFFF]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCapabilities.map((item, idx) => (
            <FadeIn
              key={item.index}
              delay={idx * 0.1}
              y={30}
              className="flex flex-col justify-between rounded-2xl border border-[#991B1B]/45 bg-gradient-to-br from-[#1C070A]/95 to-[#0D0506]/95 p-6 shadow-lg"
            >
              <div>
                <p className="font-['JetBrains_Mono'] text-xs font-medium tabular-nums text-[#F87171]">
                  {item.index}
                </p>
                <h3 className="mt-2 font-['Cormorant_Garamond'] text-2xl font-semibold text-[#FFFFFF]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E5D8D8]/80">{item.summary}</p>
              </div>

              <ul className="mt-6 space-y-2 border-t border-white/15 pt-5">
                {item.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-baseline gap-2.5 text-sm text-[#FFFFFF]"
                  >
                    <span className="text-[#F87171]" aria-hidden="true">
                      –
                    </span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
