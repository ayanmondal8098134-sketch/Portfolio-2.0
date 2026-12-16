import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {FadeIn} from './motion/FadeIn';

const NAV_LINKS = [
  {href: '#projects', id: 'projects', label: 'Projects'},
  {href: '#skills', id: 'skills', label: 'Skills'},
  {href: '#journey', id: 'journey', label: 'Journey'},
  {href: '#achievements', id: 'achievements', label: 'Achievements'},
  {href: '#connect', id: 'connect', label: 'Connect'},
];

export function smoothScrollTo(targetId: string) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (targetId === 'top') {
    window.scrollTo({top: 0, behavior: prefersReduced ? 'auto' : 'smooth'});
    return;
  }
  const el = document.getElementById(targetId);
  if (el) {
    el.scrollIntoView({behavior: prefersReduced ? 'auto' : 'smooth', block: 'start'});
  }
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');

  useEffect(() => {
    const sectionIds = ['top', ...NAV_LINKS.map((l) => l.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5]}
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    window.history.replaceState(null, '', `#${id}`);
    window.requestAnimationFrame(() => smoothScrollTo(id));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#991B1B]/45 bg-[#120608]/92 backdrop-blur-md">
      <FadeIn
        delay={0}
        y={-20}
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:gap-8 sm:px-6 sm:py-4"
      >
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, 'top')}
          className="shrink-0 whitespace-nowrap font-['Cormorant_Garamond'] text-2xl font-semibold tracking-wide text-[#FFFFFF] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF]"
        >
          Ayan Mondal
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#E5D8D8] md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#FFFFFF] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFFFF] ${
                  isActive ? 'text-[#FFFFFF] underline' : ''
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#connect"
            onClick={(e) => handleNavClick(e, 'connect')}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#7A0B0B] px-4 py-2 text-sm font-semibold text-[#FFFFFF] ring-1 ring-white/20 transition-colors duration-150 hover:bg-[#961010] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF] md:inline-flex"
          >
            Let’s Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-[#131317] text-[#FFFFFF] transition-colors hover:border-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </FadeIn>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/15 bg-[#0A0A0C] px-4 py-4 sm:px-6 md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#6B0909] text-[#FFFFFF]'
                      : 'text-[#E5D8D8] hover:bg-[#131317] hover:text-[#FFFFFF]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#connect"
              onClick={(e) => handleNavClick(e, 'connect')}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#7A0B0B] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF]"
            >
              Let’s Connect
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
