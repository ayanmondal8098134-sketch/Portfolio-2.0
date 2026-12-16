import {ArrowUpRight} from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-[#520606] py-10 text-[#FFFFFF]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <a
            href="#top"
            className="font-['Cormorant_Garamond'] text-xl font-semibold tracking-wide text-[#FFFFFF] hover:opacity-80"
          >
            Ayan Mondal
          </a>
          <p className="mt-1 text-xs text-[#E5D8D8]/80">
            Designed around curiosity. Built with intent. © 2026
          </p>
        </div>

        <a
          href="https://github.com/ayanmondal8098134-sketch"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#FFFFFF]/90 underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:underline"
        >
          Follow the work on GitHub
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
