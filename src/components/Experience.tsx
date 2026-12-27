import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  const { experience } = PORTFOLIO_DATA;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Journey"
          description="Building reliable backend services, optimizing data pipelines, and resolving production challenges across enterprise banking and cybersecurity."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical glowing timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-violet-500 via-cyan-400 to-orange-400/40 sm:left-4"
          />

          <div className="space-y-10">
            {experience.map((job, idx) => (
              <motion.article
                key={`${job.company}-${job.duration}`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full bg-[#06070d] ring-2 ring-cyan-400 sm:-left-[31px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                </span>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-colors hover:border-white/20 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                          {job.role}
                        </h3>
                        <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-0.5 text-xs font-medium text-violet-200">
                          {job.domain}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-2 text-base font-medium text-cyan-300">
                        <Briefcase className="h-4 w-4 shrink-0" />
                        <span>{job.company}</span>
                      </div>
                    </div>

                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      <span>
                        {job.durationSummary} · {job.duration}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {job.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {job.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/10 bg-[#0b0f1e] px-2.5 py-1 font-mono text-xs text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
