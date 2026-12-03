import { useState } from 'react';
import { motion } from 'motion/react';
import { Layers } from 'lucide-react';
import { SKILLS, type SkillItem } from '../data/portfolioData';

type SkillFilter = 'All' | SkillItem['category'];

const FILTERS: SkillFilter[] = ['All', 'Languages', 'Core CS & Data', 'Web'];

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('All');

  const visibleSkills =
    activeFilter === 'All' ? SKILLS : SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <section id="skills" className="border-t border-white/[0.07] bg-[#07090D]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-400">
              <Layers className="h-4 w-4" />
              <span>03. Technical Skills</span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
              Core languages, data foundations, and web engineering.
            </h2>
          </div>

          {/* Interactive category filter tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0B0E14] p-1 self-start md:self-auto"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[36px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : 'text-zinc-400 hover:text-white border border-transparent'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleSkills.map((skill, idx) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-white/[0.08] bg-[#0B0D12] p-6 transition-colors hover:border-white/[0.16]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-white">{skill.name}</h3>
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <span>{skill.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-400">{skill.focusLabel}</span>
                </div>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{skill.description}</p>

              {/* Animated skill indicator bar (compositor-only scaleX transform) */}
              <div className="mt-5">
                <div
                  className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]"
                  aria-hidden="true"
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: skill.indicatorRatio }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{ duration: 0.7, delay: 0.1 + idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: 'left' }}
                    className="h-full w-full rounded-full bg-gradient-to-r from-emerald-500/80 via-emerald-400 to-teal-300"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
