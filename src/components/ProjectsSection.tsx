import {useRef, useState} from 'react';
import {type MotionValue, motion, useReducedMotion, useScroll, useTransform} from 'framer-motion';
import {ArrowUpRight, Maximize2} from 'lucide-react';
import {PROJECTS, type ProjectCategory, type ProjectItem} from '../data/portfolio';
import {FadeIn} from './motion/FadeIn';
import {Magnet} from './motion/Magnet';
import {ResilientImage} from './ResilientImage';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_TABS: {id: ProjectCategory; label: string}[] = [
  {id: 'all', label: 'All Work'},
  {id: 'fullstack', label: 'Full-Stack & UI'},
  {id: 'agritech', label: 'Agritech'},
  {id: 'algorithms', label: 'AI & Algorithms'},
];

interface StickyProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  enableStacking: boolean;
  onSelectProject: (project: ProjectItem) => void;
}

function StickyProjectCard({
  project,
  index,
  progress,
  range,
  targetScale,
  enableStacking,
  onSelectProject,
}: StickyProjectCardProps) {
  const prefersReduced = useReducedMotion();
  const scale = useTransform(progress, range, [1, targetScale]);

  const cardBody = (
    <article className="group grid overflow-hidden rounded-[28px] border border-white/15 bg-[#121a15] shadow-2xl transition-colors duration-150 hover:border-white/30 lg:grid-cols-12">
      <button
        type="button"
        onClick={() => onSelectProject(project)}
        aria-label={`Inspect ${project.title} preview and case study`}
        className="relative block aspect-[16/9] w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#b8f244] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]"
      >
        <ResilientImage
          src={project.image}
          alt={`${project.title} interactive interface preview`}
          title={project.title}
          wrapperClassName="h-full w-full"
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </button>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-8 lg:col-span-5">
        <div>
          <span className="font-['JetBrains_Mono'] text-xs font-medium tabular-nums text-[#b8f244]">
            {project.index} · {project.badge}
          </span>

          <h3 className="mt-3 font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#f1f5f0] sm:text-3xl">
            {project.title}
          </h3>

          <p className="mt-1.5 text-sm font-medium text-[#d8e3da]">{project.tagline}</p>

          <p className="mt-3 text-sm leading-relaxed text-[#9aa89d]">{project.description}</p>

          <p className="mt-5 text-xs font-medium text-[#9aa89d]">{project.tags.join(' · ')}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-[#17211b] px-4 py-2 text-xs font-semibold text-[#f1f5f0] transition-colors hover:border-[#b8f244]/50 hover:text-[#b8f244] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f244]"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            Case Study
          </button>

          <Magnet padding={70} strength={5}>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#b8f244] px-4 py-2 text-xs font-semibold text-[#0d180e] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f244]"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </Magnet>
        </div>
      </div>
    </article>
  );

  if (!enableStacking || prefersReduced) {
    return <div>{cardBody}</div>;
  }

  return (
    <div className="lg:flex lg:min-h-[72vh] lg:items-start lg:justify-center">
      <motion.div
        style={{
          scale,
          top: `calc(5.5rem + ${index * 24}px)`,
          willChange: 'transform',
        }}
        className="w-full lg:sticky"
      >
        {cardBody}
      </motion.div>
    </div>
  );
}

export function ProjectsSection({onSelectProject}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const stackContainerRef = useRef<HTMLDivElement | null>(null);

  const {scrollYProgress} = useScroll({
    target: stackContainerRef,
    offset: ['start start', 'end end'],
  });

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const enableStacking = activeFilter === 'all' && filteredProjects.length > 1;

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-white/10 py-14 sm:py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-['JetBrains_Mono'] text-xs font-medium tabular-nums text-[#b8f244]">
              01. Selected Work
            </p>
            <h2 className="mt-3 max-w-2xl text-balance font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#f1f5f0] sm:text-4xl">
              Ideas made tangible. Products made useful.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9aa89d] sm:text-base">
              From 8-hour hackathon sprints to search-ranking simulations, these projects explore how thoughtful design and solid engineering make complex systems intuitive.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex w-full items-center gap-1 overflow-x-auto rounded-xl border border-white/10 bg-[#121a15] p-1 md:w-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f244] ${
                    isActive
                      ? 'bg-[#b8f244] text-[#0d180e]'
                      : 'text-[#9aa89d] hover:text-[#f1f5f0]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </FadeIn>

        <div
          ref={stackContainerRef}
          className="mt-10 flex flex-col gap-8 lg:gap-10"
        >
          {filteredProjects.map((project, index) => {
            const targetScale = 1 - (filteredProjects.length - 1 - index) * 0.03;
            const start = index / filteredProjects.length;
            return (
              <StickyProjectCard
                key={project.id}
                project={project}
                index={index}
                totalCards={filteredProjects.length}
                progress={scrollYProgress}
                range={[start, 1]}
                targetScale={targetScale}
                enableStacking={enableStacking}
                onSelectProject={onSelectProject}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
