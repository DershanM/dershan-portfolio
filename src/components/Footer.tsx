import { ArrowUp, Mail, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from './BrandIcons';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Footer() {
  const { personal } = PORTFOLIO_DATA;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#05060b]/90 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <div className="font-display text-base font-bold text-white">
            {personal.name}
          </div>
          <div className="text-xs text-slate-400">{personal.role}</div>
        </div>

        <p className="text-xs text-slate-500">
          &copy; {currentYear} {personal.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-2.5">
          <a
            href={`mailto:${personal.email}`}
            aria-label="Send email"
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>

          <a
            href={personal.phoneHref}
            aria-label={`Call ${personal.phoneDisplay}`}
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
          >
            <Phone className="h-4 w-4" />
          </a>

          <a
            href={personal.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>

          {personal.linkedinUrl && (
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          )}

          {personal.githubUrl && (
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          )}

          <a
            href="#home"
            aria-label="Back to top"
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
