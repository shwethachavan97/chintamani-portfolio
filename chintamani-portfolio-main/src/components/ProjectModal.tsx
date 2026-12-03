import { useEffect, useState } from 'react';
import { X, Sprout } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0B0D12] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/70 text-zinc-200 transition-colors hover:border-emerald-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#0E1218]">
          {!imageError ? (
            <img
              src={project.imageSrc}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-start justify-end bg-gradient-to-br from-[#0F1B17] via-[#0B1014] to-[#07090D] p-6">
              <Sprout className="mb-2 h-7 w-7 text-emerald-400" />
              <span className="font-display text-xl font-semibold text-white">{project.title}</span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-transparent to-transparent" />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <span className="font-mono text-emerald-400">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
          </div>

          <h3 id="project-modal-title" className="font-display mt-2 text-2xl font-bold text-white">
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
            {project.overview}
          </p>

          <div className="mt-6 border-t border-white/[0.08] pt-5">
            <h4 className="text-xs font-semibold tracking-wide text-zinc-400">Key Scope &amp; Focus</h4>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-white/[0.08] pt-5">
            <h4 className="text-xs font-semibold tracking-wide text-zinc-400">Technology Stack</h4>
            <p className="mt-2 text-sm text-zinc-200">{project.technologies.join(' · ')}</p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-white/[0.08] bg-[#080A0E] p-4 text-xs text-zinc-400 sm:grid-cols-2">
            <div>
              <p className="font-medium text-zinc-300">Source Repository</p>
              <p className="mt-1">{project.repoPlaceholder}</p>
            </div>
            <div>
              <p className="font-medium text-zinc-300">Live Deployment</p>
              <p className="mt-1">{project.demoPlaceholder}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
