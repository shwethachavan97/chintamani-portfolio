import { useState, useEffect } from 'react';
import { X, CheckCircle2, Info } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutEducationSection } from './components/AboutEducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { ResumeSection } from './components/ResumeSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  PROFILE,
  PROJECTS,
  RESUME_PLACEHOLDERS,
  SKILLS,
  type ProjectItem,
} from './data/portfolioData';

interface NoticeState {
  title: string;
  description: string;
  tone: 'success' | 'info';
}

function buildResumeDocumentHtml(): string {
  const skillsHtml = SKILLS.map((s) => `<li><strong>${s.name}</strong> — ${s.focusLabel}</li>`).join('');
  const projectsHtml = PROJECTS.map(
    (p) =>
      `<div style="margin-bottom: 12px;"><strong>${p.title}</strong> (${p.technologies.join(', ')})<br/><span>${p.summary}</span></div>`
  ).join('');
  const achievementsHtml = RESUME_PLACEHOLDERS.achievements.map((a) => `<li>${a}</li>`).join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${PROFILE.name} — Resume</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #111827; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
    h1 { margin: 0 0 4px; font-size: 28px; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.06em; color: #065f46; border-bottom: 1px solid #d1d5db; padding-bottom: 4px; margin-top: 24px; }
    .meta { color: #4b5563; font-size: 14px; margin-bottom: 16px; }
    ul { padding-left: 18px; margin: 8px 0; }
    li { margin-bottom: 4px; font-size: 14px; }
  </style>
</head>
<body>
  <h1>${PROFILE.name}</h1>
  <div class="meta">
    ${PROFILE.degree} · ${PROFILE.university} (${PROFILE.semester})<br/>
    Email: ${PROFILE.placeholders.email} · GitHub: ${PROFILE.placeholders.githubUrlPlaceholder} · LinkedIn: ${PROFILE.placeholders.linkedinUrlPlaceholder}
  </div>
  <h2>Career Objective</h2>
  <p style="font-size:14px;">${RESUME_PLACEHOLDERS.objective}</p>
  <h2>Education</h2>
  <p style="font-size:14px;"><strong>${PROFILE.university}</strong> — ${PROFILE.degree} (${PROFILE.semester})<br/>Expected Graduation: ${PROFILE.placeholders.graduationYear} · Score: ${PROFILE.placeholders.cgpa}</p>
  <h2>Technical Skills</h2>
  <ul>${skillsHtml}</ul>
  <h2>Projects</h2>
  ${projectsHtml}
  <h2>Achievements &amp; Certifications</h2>
  <ul>${achievementsHtml}</ul>
</body>
</html>`;
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [notice, setNotice] = useState<NoticeState | null>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 5500);
    return () => clearTimeout(timer);
  }, [notice]);

  const handleDownloadResume = () => {
    const htmlContent = buildResumeDocumentHtml();
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Chintamani_Chavan_Resume_Template.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setNotice({
      title: 'Resume template downloaded',
      description:
        'Saved Chintamani_Chavan_Resume_Template.html. Open it in any browser to customize placeholders or print to PDF.',
      tone: 'success',
    });
  };

  const handlePlaceholderLink = (platform: 'GitHub' | 'LinkedIn', placeholderUrl: string) => {
    setNotice({
      title: `${platform} URL Placeholder`,
      description: `Replace "${placeholderUrl}" in src/data/portfolioData.ts with your live ${platform} profile URL before publishing.`,
      tone: 'info',
    });
  };

  const handlePlaceholderRepo = (project: ProjectItem) => {
    setNotice({
      title: `${project.title} Repository`,
      description: `${project.repoPlaceholder}. Update src/data/portfolioData.ts to link your live repository.`,
      tone: 'info',
    });
  };

  return (
    <div className="ambient-canvas min-h-screen text-[#EAECEF]">
      <Navbar />

      <main>
        <HeroSection
          onDownloadResume={handleDownloadResume}
          onPlaceholderLink={handlePlaceholderLink}
        />
        <AboutEducationSection />
        <SkillsSection />
        <ProjectsSection
          onSelectProject={setSelectedProject}
          onPlaceholderRepo={handlePlaceholderRepo}
        />
        <ResumeSection onDownloadResume={handleDownloadResume} />
        <ContactSection onPlaceholderLink={handlePlaceholderLink} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Accessible floating feedback notice */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 w-[calc(100%-2rem)] max-w-md rounded-xl border border-white/15 bg-[#0E1117]/95 p-4 shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-start gap-3">
            {notice.tone === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            ) : (
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            )}
            <div className="flex-1">
              <p className="font-display text-sm font-semibold text-white">{notice.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-300">{notice.description}</p>
            </div>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Dismiss notification"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
