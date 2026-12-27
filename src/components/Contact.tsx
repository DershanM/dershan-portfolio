import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Download, Mail, MapPin, Phone, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from './BrandIcons';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  const { personal } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Reliable"
          description="Open to Java Backend, Spring Boot, and Full Stack Software Engineering opportunities."
        />

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-violet-950/35 via-[#0b0f1e]/90 to-cyan-950/30 p-7 backdrop-blur-xl sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Get in touch directly
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Whether you are hiring for Java backend engineering, Spring Boot API development, or enterprise full-stack roles, feel free to reach out via email.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:scale-[1.02] hover:shadow-cyan-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Email</span>
                </a>

                <a
                  href={personal.phoneHref}
                  aria-label={`Call Me at ${personal.phoneDisplay}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-blue-400/45 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Phone className="h-4 w-4 text-blue-300" />
                  <span>Call Me</span>
                </a>

                <a
                  href={personal.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-5 py-3 text-sm font-medium text-emerald-200 transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <WhatsAppIcon className="h-4 w-4 text-emerald-400" />
                  <span>Chat on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span className="text-emerald-300">Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-cyan-300" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={personal.resumeUrl}
                  download={personal.resumeFileName}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-violet-400/40 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Download className="h-4 w-4 text-violet-300" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>

            <div className="space-y-3.5 lg:col-span-5">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#080b15]/80 p-4 transition-colors hover:border-cyan-400/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-slate-400">Professional Email</div>
                  <div className="truncate text-sm font-semibold text-white">
                    {personal.email}
                  </div>
                </div>
              </a>

              <a
                href={personal.phoneHref}
                aria-label={`Call ${personal.phoneDisplay}`}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#080b15]/80 p-4 transition-colors hover:border-emerald-400/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-slate-400">Phone &amp; WhatsApp</div>
                  <div className="truncate text-sm font-semibold text-white">
                    {personal.phoneDisplay}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#080b15]/80 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-400">Location</div>
                  <div className="text-sm font-semibold text-white">{personal.location}</div>
                </div>
              </div>

              {(personal.linkedinUrl || personal.githubUrl) && (
                <div className="flex gap-3">
                  {personal.linkedinUrl && (
                    <a
                      href={personal.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#080b15]/80 p-3.5 text-sm font-medium text-slate-200 transition-colors hover:border-blue-400/40 hover:text-white"
                    >
                      <LinkedinIcon className="h-4 w-4 text-blue-400" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                  {personal.githubUrl && (
                    <a
                      href={personal.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-[#080b15]/80 p-3.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white"
                    >
                      <GithubIcon className="h-4 w-4 text-cyan-400" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
