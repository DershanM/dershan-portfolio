import { motion, useReducedMotion } from 'framer-motion';
import {
  CloudCog,
  Code,
  Database,
  Layers,
  ServerCog,
  Wrench,
} from 'lucide-react';
import { PORTFOLIO_DATA, type SkillCategory } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const CATEGORY_ICONS = [Code, ServerCog, Database, Layers, CloudCog, Wrench];

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  { border: string; iconBg: string; badgeHover: string }
> = {
  purple: {
    border: 'hover:border-violet-400/40',
    iconBg: 'from-violet-500/25 to-purple-600/15 text-violet-300',
    badgeHover: 'hover:border-violet-400/40 hover:text-violet-200',
  },
  blue: {
    border: 'hover:border-blue-400/40',
    iconBg: 'from-blue-500/25 to-indigo-600/15 text-blue-300',
    badgeHover: 'hover:border-blue-400/40 hover:text-blue-200',
  },
  cyan: {
    border: 'hover:border-cyan-400/40',
    iconBg: 'from-cyan-500/25 to-teal-600/15 text-cyan-300',
    badgeHover: 'hover:border-cyan-400/40 hover:text-cyan-200',
  },
  orange: {
    border: 'hover:border-orange-400/40',
    iconBg: 'from-orange-500/20 to-amber-600/15 text-orange-300',
    badgeHover: 'hover:border-orange-400/40 hover:text-orange-200',
  },
};

export function Skills() {
  const { skillCategories } = PORTFOLIO_DATA;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Core Engineering Stack"
          description="Technologies, databases, and engineering practices applied in production across enterprise banking and cybersecurity systems."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = CATEGORY_ICONS[index % CATEGORY_ICONS.length];
            const accent = ACCENT_STYLES[category.accent];

            return (
              <motion.div
                key={category.title}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-all duration-300 ${accent.border}`}
              >
                <div className="mb-4 flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ring-1 ring-white/10 ${accent.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400">{category.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg border border-white/10 bg-[#0b0f1e]/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors ${accent.badgeHover}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
