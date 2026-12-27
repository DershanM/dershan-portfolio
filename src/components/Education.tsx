import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Education() {
  const { education } = PORTFOLIO_DATA;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Foundation"
          description="Formal computer science and engineering education."
        />

        <div className="grid gap-6">
          {education.map((edu) => (
            <motion.div
              key={edu.degree}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-colors hover:border-violet-400/35 sm:flex-row sm:items-center sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/25 via-blue-500/20 to-cyan-500/20 text-cyan-300 ring-1 ring-white/10">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-300 sm:text-base">
                    {edu.institution}
                  </p>
                </div>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-slate-300">
                <Calendar className="h-3.5 w-3.5 text-violet-400" />
                <span>{edu.duration}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
