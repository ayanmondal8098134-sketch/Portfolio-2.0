import {useEffect} from 'react';
import {ArrowUpRight, Award, X} from 'lucide-react';
import type {MilestoneItem, ProjectItem} from '../data/portfolio';
import {ResilientImage} from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({project, onClose}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/20 bg-[#0A0A0C] text-[#FFFFFF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/15 bg-[#0A0A0C]/95 px-6 py-4 backdrop-blur-sm">
          <span className="font-['JetBrains_Mono'] text-xs font-medium tabular-nums text-[#F87171]">
            {project.index} · {project.badge}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project case study"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-[#131317] text-[#FFFFFF] transition-colors hover:border-[#F87171] hover:text-[#F87171] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="aspect-[16/9] w-full border-b border-white/15">
          <ResilientImage
            src={project.image}
            alt={`${project.title} showcase`}
            title={project.title}
            wrapperClassName="h-full w-full"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <h3
            id="project-modal-title"
            className="font-['Cormorant_Garamond'] text-3xl font-semibold text-[#FFFFFF] sm:text-4xl"
          >
            {project.title}
          </h3>
          <p className="mt-1.5 text-base font-medium text-[#FFFFFF]/95">{project.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-[#E5D8D8]/85">{project.description}</p>

          <div className="mt-6 border-t border-white/15 pt-5">
            <h4 className="text-xs font-semibold text-[#F87171]">Key engineering highlights</h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((point) => (
                <li key={point} className="flex items-baseline gap-2.5 text-sm text-[#FFFFFF]">
                  <span className="text-[#F87171]" aria-hidden="true">
                    –
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
            <p className="text-xs font-medium text-[#E5D8D8]/75">{project.tags.join(' · ')}</p>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#7A0B0B] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] ring-1 ring-white/20 transition-colors duration-150 hover:bg-[#961010]"
            >
              Launch Live Demo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface MilestoneModalProps {
  milestone: MilestoneItem | null;
  onClose: () => void;
}

export function MilestoneModal({milestone, onClose}: MilestoneModalProps) {
  useEffect(() => {
    if (!milestone) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [milestone, onClose]);

  if (!milestone) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="milestone-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/20 bg-[#0A0A0C] text-[#FFFFFF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/15 bg-[#0A0A0C]/95 px-6 py-4 backdrop-blur-sm">
          <span className="text-xs font-medium text-[#F87171]">
            {milestone.category} · <span className="tabular-nums">{milestone.date}</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close credential details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-[#131317] text-[#FFFFFF] transition-colors hover:border-[#F87171] hover:text-[#F87171] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {milestone.image ? (
          <div className="border-b border-white/15 bg-[#131317] p-4">
            <ResilientImage
              src={milestone.image}
              alt={`${milestone.title} credential`}
              title={milestone.title}
              wrapperClassName="mx-auto max-h-[380px] w-full overflow-hidden rounded-lg"
              className="mx-auto max-h-[380px] w-full object-contain"
            />
          </div>
        ) : (
          <div className="bg-crimson-editorial flex flex-col items-center justify-center gap-3 border-b border-white/15 px-6 py-10 text-center">
            <Award className="h-9 w-9 text-[#FFFFFF]" aria-hidden="true" />
            <p className="text-xs font-medium text-[#FFFFFF]/85">{milestone.issuer}</p>
            <p className="font-['Cormorant_Garamond'] text-2xl font-semibold text-[#FFFFFF]">
              {milestone.title}
            </p>
          </div>
        )}

        <div className="p-6 sm:p-8">
          <p className="text-xs font-medium text-[#F87171]">{milestone.issuer}</p>
          <h3
            id="milestone-modal-title"
            className="mt-1 font-['Cormorant_Garamond'] text-3xl font-semibold text-[#FFFFFF]"
          >
            {milestone.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#E5D8D8]/85">{milestone.summary}</p>

          <div className="mt-6 border-t border-white/15 pt-5">
            <h4 className="text-xs font-semibold text-[#F87171]">Key takeaways</h4>
            <ul className="mt-3 space-y-2">
              {milestone.takeaways.map((takeaway) => (
                <li key={takeaway} className="flex items-baseline gap-2.5 text-sm text-[#FFFFFF]">
                  <span className="text-[#F87171]" aria-hidden="true">
                    –
                  </span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
