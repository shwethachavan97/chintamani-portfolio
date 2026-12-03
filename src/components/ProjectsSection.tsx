import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, FolderGit2, Sprout } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

type ProjectFilter = 'All' | ProjectItem['category'];

const PROJECT_FILTERS: ProjectFilter[] = ['All', 'Agriculture & Flora', 'Forest & Conservation'];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onPlaceholderRepo: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject, onPlaceholderRepo }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="border-t border-white/[0.07]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-400">
              <FolderGit2 className="h-4 w-4" />
              <span>04. Featured Projects</span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
              Applied AI &amp; software platforms for ecology and agriculture.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0B0E14] p-1 self-start md:self-auto"
          >
            {PROJECT_FILTERS.map((item) => {
              const isActive = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item)}
                  className={`min-h-[36px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : 'text-zinc-400 hover:text-white border border-transparent'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => {
            const hasFailed = failedImages[project.id];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0D12] transition-colors hover:border-emerald-500/35"
              >
                <div>
                  {/* 4:3 Image Container with CSS Fallback */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Inspect ${project.title} project details`}
                    className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-white/[0.08] bg-[#0E1218] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    {!hasFailed ? (
                      <img
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-start justify-end bg-gradient-to-br from-[#0F1B17] via-[#0B1014] to-[#07090D] p-6">
                        <Sprout className="mb-3 h-6 w-6 text-emerald-400" />
                        <span className="font-display text-lg font-semibold text-white">
                          {project.title}
                        </span>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D12]/70 via-transparent to-transparent" />
                  </button>

                  <div className="p-6">
                    {/* Clean unboxed metadata kicker */}
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <span className="font-mono text-emerald-400">{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                    </div>

                    <h3 className="font-display mt-2 text-xl font-semibold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">{project.summary}</p>

                    {/* Clean unboxed technology tags with middot separators */}
                    <p className="mt-4 text-xs leading-relaxed text-zinc-400">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 border-t border-white/[0.07] px-6 py-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="btn-accent-outline inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onPlaceholderRepo(project)}
                    className="btn-outline-animated inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    Repository
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
