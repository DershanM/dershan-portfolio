import { motion, useReducedMotion } from 'framer-motion';
import { Code2, DatabaseZap, Layers, ShieldAlert } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const FOCUS_ICONS = [Layers, DatabaseZap, ShieldAlert, Code2];

export function About() {
  const { about } = PORTFOLIO_DATA;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Backend Precision Meets Enterprise Scale"
          description={about.intro}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative & Key Metrics */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md sm:p-8">
              <p className="text-base leading-relaxed text-slate-300">
                {about.background}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3.5">
                {about.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/10 bg-[#0b0f1d]/80 p-4"
                  >
                    <div className="font-display text-xl font-bold text-white sm:text-2xl">
                      <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                        {item.value}
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-medium text-slate-400">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Key Areas of Expertise */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {about.focusAreas.map((area, index) => {
              const Icon = FOCUS_ICONS[index % FOCUS_ICONS.length];
              return (
                <motion.div
                  key={area.title}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/35 hover:bg-white/[0.045]"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 via-blue-500/20 to-cyan-500/20 text-cyan-300 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {area.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
