import { motion } from 'motion/react';
import { GraduationCap, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function AboutEducationSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
        {/* About Me */}
        <motion.div
          id="about"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-400">
            <User className="h-4 w-4" />
            <span>01. About Me</span>
          </div>

          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
            Building foundational engineering skills for real-world AI systems.
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-300">
            <p>
              I am <span className="font-medium text-white">{PROFILE.name}</span>, currently pursuing my{' '}
              {PROFILE.degree} at {PROFILE.university} ({PROFILE.semester}). My coursework and independent
              projects center on strengthening core computer science fundamentals while exploring how
              machine learning and web applications can solve practical environmental and agricultural challenges.
            </p>
            <p>
              Across my academic journey so far, I have built a strong base in C Programming, Python, Java,
              Data Structures, and relational databases with MySQL, alongside modern web development to turn
              ideas into clear, usable interfaces.
            </p>
            <p className="rounded-xl border border-white/[0.08] bg-[#0D1016] p-4 text-sm text-zinc-400">
              <span className="font-medium text-zinc-200">Personal Bio Note: </span>
              [Placeholder: Add a short personal statement about your specific AI/ML interests, location (
              {PROFILE.placeholders.location}), or long-term engineering goals.]
            </p>
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          id="education"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-400">
            <GraduationCap className="h-4 w-4" />
            <span>02. Education</span>
          </div>

          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
            Academic background and current focus.
          </h2>

          <div className="mt-6 rounded-2xl border border-white/[0.09] bg-[#0B0D12] p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-white">{PROFILE.university}</h3>
              <span className="font-mono text-xs font-medium text-emerald-400 tabular-nums">
                {PROFILE.semester}
              </span>
            </div>

            <p className="mt-2 text-base font-medium text-zinc-200">{PROFILE.degree}</p>

            <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-5 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-zinc-400">Current Semester</span>
                <span className="font-mono text-zinc-200 tabular-nums">{PROFILE.semester}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-zinc-400">Expected Graduation</span>
                <span className="text-zinc-400">{PROFILE.placeholders.graduationYear}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-zinc-400">Academic Score</span>
                <span className="text-zinc-400">{PROFILE.placeholders.cgpa}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-zinc-400">Key Subjects</span>
                <span className="text-right text-zinc-200">
                  Data Structures · DBMS &amp; MySQL · Python · Java · C
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
