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
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b110d]/90 backdrop-blur-md">
      <FadeIn
        delay={0}
        y={-20}
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:gap-8 sm:px-6 sm:py-4"
      >
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, 'top')}
          className="shrink-0 whitespace-nowrap font-['Plus_Jakarta_Sans'] text-lg font-bold tracking-tight text-[#f1f5f0] transition-colors hover:text-[#b8f244] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8f244]"
        >
          Ayan Mondal
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#9aa89d] md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-[#f1f5f0] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8f244] ${
                  isActive ? 'text-[#b8f244] underline' : ''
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
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#b8f244] px-4 py-2 text-sm font-semibold text-[#0d180e] transition-transform duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f244] md:inline-flex"
          >
            Let’s Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/12 bg-[#121a15] text-[#f1f5f0] transition-colors hover:border-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8f244] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </FadeIn>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#0b110d] px-4 py-4 sm:px-6 md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors hover:bg-[#17211b] ${
                    isActive ? 'bg-[#17211b] text-[#b8f244]' : 'text-[#f1f5f0]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#connect"
              onClick={(e) => handleNavClick(e, 'connect')}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#b8f244] px-4 py-2.5 text-sm font-semibold text-[#0d180e]"
            >
              Let’s Connect
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
