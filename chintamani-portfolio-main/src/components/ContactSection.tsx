import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Check, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onPlaceholderLink: (platform: 'GitHub' | 'LinkedIn', placeholderUrl: string) => void;
}

export function ContactSection({ onPlaceholderLink }: ContactSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmailPlaceholder = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.placeholders.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleDraftSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setStatusMessage('Please fill in your name, email address, and message.');
      return;
    }

    const formatted = `To: ${PROFILE.name} (${PROFILE.placeholders.email})\nFrom: ${senderName.trim()} <${senderEmail.trim()}>\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setStatusMessage(
        'Message draft copied to your clipboard. Update the placeholder email address in portfolioData.ts to enable direct mailto delivery.'
      );
    } catch {
      setStatusMessage(
        'Draft prepared. Update the placeholder email address in portfolioData.ts to connect your personal inbox.'
      );
    }
  };

  return (
    <section id="contact" className="border-t border-white/[0.07]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-400">
              <Mail className="h-4 w-4" />
              <span>06. Contact</span>
            </div>

            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
              Open to AI/ML learning collaborations and student opportunities.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-zinc-300">
              Connect for academic project discussions, open-source teamwork, or engineering internships.
              Replace the placeholder contact links below with your live profiles before publishing.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-xl border border-white/[0.08] bg-[#0B0D12] p-4">
                <p className="text-xs font-medium text-zinc-400">Direct Email</p>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={PROFILE.placeholders.emailHref}
                    className="text-sm font-medium text-emerald-400 underline-offset-4 hover:underline"
                  >
                    {PROFILE.placeholders.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmailPlaceholder}
                    className="btn-outline-animated inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <span>Copy</span>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onPlaceholderLink('GitHub', PROFILE.placeholders.githubUrlPlaceholder)}
                  className="btn-outline-animated inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </button>

                <button
                  type="button"
                  onClick={() => onPlaceholderLink('LinkedIn', PROFILE.placeholders.linkedinUrlPlaceholder)}
                  className="btn-outline-animated inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Interactive Contact Draft Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleDraftSubmit}
              className="rounded-2xl border border-white/[0.09] bg-[#0B0D12] p-6 sm:p-8"
              noValidate
            >
              <h3 className="font-display text-lg font-semibold text-white">Compose a Message</h3>
              <p className="mt-1 text-xs text-zinc-400">
                Drafts a formatted inquiry directly to your clipboard.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07090D] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400/70 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07090D] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400/70 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share project details, collaboration ideas, or internship inquiries..."
                  className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07090D] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400/70 focus:outline-none"
                />
              </div>

              {statusMessage && (
                <p
                  role="status"
                  className="mt-4 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200"
                >
                  {statusMessage}
                </p>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  className="btn-accent-outline inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <Send className="h-4 w-4" />
                  <span>Copy Message Draft</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
