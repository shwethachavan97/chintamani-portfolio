import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Download, FileText } from 'lucide-react';
import { PROFILE, PROJECTS, RESUME_PLACEHOLDERS, SKILLS } from '../data/portfolioData';

interface ResumeSectionProps {
  onDownloadResume: () => void;
}

export function ResumeSection({ onDownloadResume }: ResumeSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopySummary = async () => {
    const summaryText = [
      `${PROFILE.name}`,
      `${PROFILE.degree} — ${PROFILE.university} (${PROFILE.semester})`,
      `Email: ${PROFILE.placeholders.email}`,
      `GitHub: ${PROFILE.placeholders.githubUrlPlaceholder}`,
      `LinkedIn: ${PROFILE.placeholders.linkedinUrlPlaceholder}`,
      '',
      'TECHNICAL SKILLS',
      SKILLS.map((s) => `- ${s.name} (${s.focusLabel})`).join('\n'),
      '',
      'PROJECTS',
      PROJECTS.map((p) => `- ${p.title}: ${p.summary}`).join('\n'),
      '',
      'ADDITIONAL SECTIONS',
      `Objective: ${RESUME_PLACEHOLDERS.objective}`,
      `Achievements: ${RESUME_PLACEHOLDERS.achievements.join(' | ')}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="resume" className="border-t border-white/[0.07] bg-[#07090D]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-400">
              <FileText className="h-4 w-4" />
              <span>05. Resume</span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
              Structured academic profile and downloadable template.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onDownloadResume}
              className="btn-accent-outline inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </button>

            <button
              type="button"
              onClick={handleCopySummary}
              className="btn-outline-animated inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Copied Summary</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Resume Sheet Preview */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-2xl border border-white/[0.09] bg-[#0B0D12] p-6 sm:p-10"
        >
          {/* Sheet Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">{PROFILE.name}</h3>
              <p className="mt-1 text-sm text-emerald-400">
                {PROFILE.degree} · {PROFILE.university} ({PROFILE.semester})
              </p>
            </div>
            <div className="space-y-1 text-xs text-zinc-400 sm:text-right">
              <p>{PROFILE.placeholders.email}</p>
              <p>
                {PROFILE.placeholders.githubLabel} · {PROFILE.placeholders.linkedinLabel}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-zinc-400">Career Objective</h4>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {RESUME_PLACEHOLDERS.objective}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-zinc-400">Projects</h4>
                <div className="mt-3 space-y-4">
                  {PROJECTS.map((project) => (
                    <div key={project.id} className="border-b border-white/[0.06] pb-3 last:border-b-0 last:pb-0">
                      <p className="font-display text-base font-semibold text-white">{project.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-300">{project.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-5">
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-zinc-400">Technical Skills</h4>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
                  {SKILLS.map((s) => s.name).join(' · ')}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-zinc-400">Relevant Coursework</h4>
                <ul className="mt-2.5 space-y-1.5 text-sm text-zinc-300">
                  {RESUME_PLACEHOLDERS.coursework.map((course, idx) => (
                    <li key={idx} className={course.startsWith('[Placeholder') ? 'text-zinc-500' : ''}>
                      {course}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-zinc-400">
                  Achievements &amp; Certifications
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-sm text-zinc-500">
                  {RESUME_PLACEHOLDERS.achievements.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
