import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#050608]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-zinc-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-medium text-zinc-300">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
          <p className="mt-1 text-zinc-500">
            {PROFILE.degree} · {PROFILE.university}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#skills" className="transition-colors hover:text-white">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a href="#resume" className="transition-colors hover:text-white">
            Resume
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="btn-outline-animated inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
