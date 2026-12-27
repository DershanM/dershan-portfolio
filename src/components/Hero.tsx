import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Database,
  Download,
  Mail,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Hero() {
  const { personal } = PORTFOLIO_DATA;
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: 'easeOut' as const },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Intro & CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            {...fadeUp(0.05)}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-200 sm:text-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            <span>{personal.role}</span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.12)}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              {personal.name}
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.18)}
            className="mt-4 font-display text-xl font-medium text-slate-200 sm:text-2xl"
          >
            {personal.headline}
          </motion.p>

          <motion.p
            {...fadeUp(0.24)}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {personal.tagline}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            {...fadeUp(0.3)}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-all hover:scale-[1.02] hover:shadow-cyan-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={personal.resumeUrl}
              download={personal.resumeFileName}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Download className="h-4 w-4 text-cyan-300" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Contact / Social Links */}
          <motion.div
            {...fadeUp(0.36)}
            className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-400"
          >
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Mail className="h-4 w-4 text-violet-400" />
              <span>{personal.email}</span>
            </a>

            {personal.linkedinUrl && (
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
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
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
              >
                <GithubIcon className="h-4 w-4 text-cyan-400" />
                <span>GitHub</span>
              </a>
            )}
          </motion.div>
        </div>

        {/* Right Column: Developer-Themed Interactive Visual */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.2, ease: 'easeOut' }}
          className="relative lg:col-span-5"
        >
          {/* Soft glow behind card */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-violet-600/25 via-blue-500/20 to-cyan-400/20 blur-2xl"
          />

          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0b0f1c]/90 shadow-2xl backdrop-blur-xl">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-xs text-slate-400">
                DeveloperProfile.java
              </span>
              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                Java 8
              </span>
            </div>

            {/* Code Body */}
            <div className="p-5 font-mono text-xs leading-6 sm:text-[13px]">
              <div className="text-violet-400">@RestController</div>
              <div>
                <span className="text-blue-400">public class</span>{' '}
                <span className="text-cyan-300">DershanPortfolio</span> {'{'}
              </div>
              <div className="pl-4">
                <span className="text-blue-400">private final</span>{' '}
                <span className="text-slate-200">String role</span> ={' '}
                <span className="text-amber-300">&quot;Java Backend Developer&quot;</span>;
              </div>
              <div className="pl-4">
                <span className="text-blue-400">private final</span>{' '}
                <span className="text-slate-200">String experience</span> ={' '}
                <span className="text-amber-300">&quot;~4 Years&quot;</span>;
              </div>
              <div className="mt-2 pl-4 text-slate-500">// Core Production Stack</div>
              <div className="pl-4">
                <span className="text-blue-400">List</span>&lt;
                <span className="text-cyan-300">String</span>&gt; stack ={' '}
                <span className="text-blue-400">List</span>.of(
              </div>
              <div className="pl-8 text-emerald-300">
                &quot;Spring Boot&quot;, &quot;REST APIs&quot;, &quot;SQL&quot;,
              </div>
              <div className="pl-8 text-emerald-300">
                &quot;MySQL&quot;, &quot;ClickHouse&quot;, &quot;Elasticsearch&quot;
              </div>
              <div className="pl-4">);</div>
              <div>{'}'}</div>
            </div>

            {/* Bottom Architecture Pills */}
            <div className="grid grid-cols-2 gap-2.5 border-t border-white/10 bg-white/[0.02] p-4">
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
                <Server className="h-4 w-4 shrink-0 text-violet-400" />
                <div>
                  <div className="text-[11px] font-semibold text-white">Spring Boot</div>
                  <div className="text-[10px] text-slate-400">REST &amp; Microservices</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
                <Database className="h-4 w-4 shrink-0 text-cyan-400" />
                <div>
                  <div className="text-[11px] font-semibold text-white">Data Engines</div>
                  <div className="text-[10px] text-slate-400">MySQL · ClickHouse · ES</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-blue-400" />
                <div>
                  <div className="text-[11px] font-semibold text-white">Cybersecurity</div>
                  <div className="text-[10px] text-slate-400">IP Intel &amp; Log Alerts</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
                <Cpu className="h-4 w-4 shrink-0 text-orange-400" />
                <div>
                  <div className="text-[11px] font-semibold text-white">Banking FinTech</div>
                  <div className="text-[10px] text-slate-400">100+ Prod Issues Solved</div>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle floating badge */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0d1222]/90 px-4 py-2 text-xs text-slate-300 shadow-lg backdrop-blur-md lg:absolute lg:-bottom-5 lg:-left-6 lg:mt-0"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Banking &amp; Cybersecurity Enterprise Systems</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
