import { motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderGit2,
  Landmark,
  Shield,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolio';
import { GithubIcon } from './BrandIcons';
import { SectionHeading } from './SectionHeading';

const SUPPORTING_ACCENTS: Record<ProjectItem['accent'], string> = {
  cyan: 'from-cyan-500/20 via-blue-500/10 to-transparent hover:border-cyan-400/40',
  purple: 'from-violet-500/20 via-purple-500/10 to-transparent hover:border-violet-400/40',
  blue: 'from-blue-500/20 via-indigo-500/10 to-transparent hover:border-blue-400/40',
  orange: 'from-orange-500/15 via-amber-500/10 to-transparent hover:border-orange-400/40',
};

export function Projects() {
  const { professionalProjects, supportingProjects } = PORTFOLIO_DATA;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Professional Projects"
          title="Enterprise Production Systems"
          description="Core enterprise applications delivered in professional engineering roles, led by 3.5 years in Banking / Financial Services and 7 months in Cybersecurity."
        />

        {/* Major Professional Project Experience */}
        <div className="space-y-6">
          {professionalProjects.map((project, index) => {
            const isPrimary = Boolean(project.isPrimary);
            const Icon = isPrimary ? Landmark : Shield;

            return (
              <motion.article
                key={project.title}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative overflow-hidden rounded-3xl backdrop-blur-xl transition-all duration-300 ${
                  isPrimary
                    ? 'border border-violet-400/40 bg-gradient-to-br from-violet-950/50 via-[#0d1124]/95 to-blue-950/40 p-7 shadow-2xl shadow-violet-900/20 sm:p-9'
                    : 'border border-cyan-400/25 bg-gradient-to-br from-cyan-950/30 via-[#0b0f1c]/90 to-[#0a0d18]/90 p-6 sm:p-8'
                }`}
              >
                {/* Top accent wash */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${
                    isPrimary
                      ? 'from-violet-500 via-blue-500 to-cyan-400'
                      : 'from-cyan-400 via-blue-500 to-violet-500/50'
                  }`}
                />

                <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex shrink-0 items-center justify-center rounded-2xl ring-1 ring-white/15 ${
                        isPrimary
                          ? 'h-14 w-14 bg-gradient-to-br from-violet-500/30 via-blue-500/25 to-cyan-500/20 text-violet-200'
                          : 'h-12 w-12 bg-gradient-to-br from-cyan-500/25 to-blue-500/15 text-cyan-300'
                      }`}
                    >
                      <Icon className={isPrimary ? 'h-7 w-7' : 'h-6 w-6'} />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        {isPrimary ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/40 bg-violet-500/20 px-3 py-0.5 text-xs font-semibold text-violet-200">
                            <Award className="h-3.5 w-3.5 text-amber-300" />
                            Primary Professional Experience
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-0.5 text-xs font-medium text-cyan-200">
                            Professional Experience
                          </span>
                        )}
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 text-xs font-medium text-slate-300">
                          {project.domain}
                        </span>
                      </div>

                      <h3
                        className={`mt-2 font-display font-bold text-white ${
                          isPrimary ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                        }`}
                      >
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">{project.subtitle}</p>
                    </div>
                  </div>

                  <div
                    className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs font-semibold ${
                      isPrimary
                        ? 'border border-violet-400/40 bg-violet-500/15 text-violet-100'
                        : 'border border-cyan-400/30 bg-cyan-500/10 text-cyan-200'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    <span>Duration: {project.duration}</span>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {project.description}
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {project.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-xs leading-relaxed text-slate-300 sm:text-sm"
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isPrimary ? 'text-violet-400' : 'text-cyan-400'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-lg border px-3 py-1 font-mono text-xs font-medium ${
                        tech === 'Java' || tech === 'Spring Boot'
                          ? 'border-cyan-400/35 bg-cyan-500/10 text-cyan-200'
                          : 'border-white/10 bg-[#070a14] text-slate-300'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Supporting / Additional Resume Projects */}
        <div className="mt-14">
          <h3 className="mb-6 font-display text-lg font-semibold text-slate-200 sm:text-xl">
            Additional Backend Projects
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            {supportingProjects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b0f1c]/80 p-6 backdrop-blur-md transition-colors duration-300 ${SUPPORTING_ACCENTS[project.accent]}`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b opacity-50 transition-opacity group-hover:opacity-80 ${SUPPORTING_ACCENTS[project.accent]}`}
                />

                <div className="relative">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-cyan-200">
                      <FolderGit2 className="h-3.5 w-3.5 text-cyan-400" />
                      {project.category}
                    </span>

                    {(project.githubUrl || project.liveUrl) && (
                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:text-white"
                          >
                            <GithubIcon className="h-4 w-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:text-white"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <h4 className="font-display text-lg font-bold text-white transition-colors group-hover:text-cyan-200">
                    {project.title}
                  </h4>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                    <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-violet-300 uppercase">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Contribution</span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {project.contribution}
                    </p>
                  </div>
                </div>

                <div className="relative mt-5 flex flex-wrap gap-2 pt-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-[#060811] px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
