import {useEffect, useState} from 'react';
import {ArrowUp} from 'lucide-react';
import {AboutSection} from './components/AboutSection';
import {CapabilitiesSection} from './components/CapabilitiesSection';
import {ConnectSection} from './components/ConnectSection';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {JourneySection} from './components/JourneySection';
import {MarqueeSection} from './components/MarqueeSection';
import {MilestonesSection} from './components/MilestonesSection';
import {MilestoneModal, ProjectModal} from './components/Modals';
import {Navbar, smoothScrollTo} from './components/Navbar';
import {ProjectsSection} from './components/ProjectsSection';
import type {MilestoneItem, ProjectItem} from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedMilestone, setSelectedMilestone] = useState<MilestoneItem | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#6B0909] text-[#FFFFFF]">
      <Navbar />
      <main>
        <Hero />
        <MarqueeSection />
        <AboutSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <CapabilitiesSection />
        <JourneySection />
        <MilestonesSection onSelectMilestone={setSelectedMilestone} />
        <ConnectSection />
      </main>
      <Footer />

      {showBackToTop && (
        <button
          type="button"
          onClick={() => smoothScrollTo('top')}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-[#0A0A0C] text-[#FFFFFF] shadow-lg transition-colors duration-150 hover:bg-[#7A0B0B] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <MilestoneModal
        milestone={selectedMilestone}
        onClose={() => setSelectedMilestone(null)}
      />
    </div>
  );
}
