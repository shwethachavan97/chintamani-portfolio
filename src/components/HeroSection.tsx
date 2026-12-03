import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onDownloadResume: () => void;
  onPlaceholderLink: (platform: 'GitHub' | 'LinkedIn', placeholderUrl: string) => void;
}

export function HeroSection({ onDownloadResume, onPlaceholderLink }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className="relative border-b border-white/[0.07]">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6 lg:px-8 lg:pt-16 lg:pb-14">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-sm font-medium tracking-wide text-emerald-400">
                {PROFILE.degree} · {PROFILE.university}
              </p>

              <h1 className="font-display mt-4 text-4xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                {PROFILE.name}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {PROFILE.intro}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToProjects}
                className="btn-accent-outline inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                className="btn-outline-animated inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <Download className="h-4 w-4 text-emerald-400" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => onPlaceholderLink('GitHub', PROFILE.placeholders.githubUrlPlaceholder)}
                className="btn-outline-animated inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                title="GitHub profile placeholder"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </button>

              <button
                type="button"
                onClick={() => onPlaceholderLink('LinkedIn', PROFILE.placeholders.linkedinUrlPlaceholder)}
                className="btn-outline-animated inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                title="LinkedIn profile placeholder"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </button>
            </div>
          </motion.div>

          {/* Right Editorial Visual Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-64 overflow-hidden rounded-2xl border border-white/10 bg-[#0D1016] sm:h-80 lg:h-full lg:min-h-[340px]">
              {!imageError ? (
                <img
                  src="/src/assets/images/hero_ml_visual_1796306046160.jpg"
                  alt="Architectural glass prisms refracting light beams over matte black metal, symbolizing optical computing and machine learning"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-end bg-gradient-to-br from-[#0F171A] via-[#0B0E14] to-[#060709] p-6">
                  <p className="font-display text-xl font-semibold text-white">
                    Applied AI &amp; Machine Learning
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">
                    REVA University · {PROFILE.semester}
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060709]/80 via-transparent to-transparent" />
              <div className="absolute right-5 bottom-4 left-5 flex items-center justify-between text-xs text-zinc-300">
                <span>AI &amp; ML Engineering</span>
                <span className="font-mono text-emerald-300">{PROFILE.semester}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width overview strip below the split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-zinc-500">Program</p>
            <p className="font-display mt-1 text-base font-semibold text-white">B.Tech AI &amp; ML</p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500">University</p>
            <p className="font-display mt-1 text-base font-semibold text-white">{PROFILE.university}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500">Current Standing</p>
            <p className="font-display font-mono mt-1 text-base font-semibold text-white tabular-nums">
              {PROFILE.semester}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500">Featured Portfolio</p>
            <p className="font-display font-mono mt-1 text-base font-semibold text-emerald-300 tabular-nums">
              3 Applied Projects
            </p>
          </div>
        </div>
      </div>

      {/* Subtle marquee divider */}
      <div className="overflow-hidden border-t border-white/[0.06] bg-[#080A0E] py-3">
        <div className="animate-marquee text-xs font-medium tracking-wider text-zinc-500">
          <span className="mx-6">Artificial Intelligence &amp; Machine Learning</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">AgritrustAI</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">GrowMate</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Vanarakshak</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Data Structures &amp; DBMS</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Web Development</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Artificial Intelligence &amp; Machine Learning</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">AgritrustAI</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">GrowMate</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Vanarakshak</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Data Structures &amp; DBMS</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">Web Development</span>
        </div>
      </div>
    </section>
  );
}
