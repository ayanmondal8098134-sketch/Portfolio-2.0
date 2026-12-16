import {ArrowUpRight} from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b110d] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
        <div>
          <a
            href="#top"
            className="font-['Plus_Jakarta_Sans'] text-base font-bold tracking-tight text-[#f1f5f0] hover:text-[#b8f244]"
          >
            Ayan Mondal
          </a>
          <p className="mt-1 text-xs text-[#9aa89d]">
            Designed around curiosity. Built with intent. © 2026
          </p>
        </div>

        <a
          href="https://github.com/ayanmondal8098134-sketch"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#9aa89d] underline-offset-4 transition-colors hover:text-[#f1f5f0] hover:underline"
        >
          Follow the work on GitHub
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
