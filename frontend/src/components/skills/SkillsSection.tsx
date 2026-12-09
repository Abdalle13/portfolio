import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Database, Wrench } from 'lucide-react';
import type { Skill } from '@/types';
import { TechIcon } from './TechIcons';

interface SkillsSectionProps {
  skills: Skill[];
  isLoading: boolean;
}

type DisplayCategory =
  | 'Frontend'
  | 'Backend'
  | 'Databases & Backend Services'
  | 'Tools & Platforms';

interface CategoryConfig {
  id: DisplayCategory;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CATEGORY_CONFIGS: CategoryConfig[] = [
  { id: 'Frontend', title: 'Frontend', icon: Layout },
  { id: 'Backend', title: 'Backend', icon: Server },
  { id: 'Databases & Backend Services', title: 'Databases & Backend Services', icon: Database },
  { id: 'Tools & Platforms', title: 'Tools & Platforms', icon: Wrench },
];

const DEFAULT_SKILLS: Array<{ name: string; category: DisplayCategory }> = [
  // Frontend (7)
  { name: 'HTML', category: 'Frontend' },
  { name: 'CSS', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  // Backend (4)
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'REST APIs', category: 'Backend' },
  { name: 'Mongoose', category: 'Backend' },
  // Databases & Backend Services (2)
  { name: 'MongoDB', category: 'Databases & Backend Services' },
  { name: 'Supabase', category: 'Databases & Backend Services' },
  // Tools & Platforms (6)
  { name: 'Git', category: 'Tools & Platforms' },
  { name: 'GitHub', category: 'Tools & Platforms' },
  { name: 'VS Code', category: 'Tools & Platforms' },
  { name: 'Postman', category: 'Tools & Platforms' },
  { name: 'Netlify', category: 'Tools & Platforms' },
  { name: 'ImageKit', category: 'Tools & Platforms' },
];

function classifySkill(skill: Skill): DisplayCategory {
  const lower = skill.name.trim().toLowerCase();
  if (lower === 'mongoose') return 'Backend';
  if (lower === 'mongodb' || lower === 'supabase') return 'Databases & Backend Services';
  if (skill.category === 'Database') return 'Databases & Backend Services';
  if (skill.category === 'Backend') return 'Backend';
  if (skill.category === 'Tools & Platforms') return 'Tools & Platforms';
  return 'Frontend';
}

function buildGroupedSkills(apiSkills: Skill[]): Record<DisplayCategory, Array<{ id: string; name: string }>> {
  const groups: Record<DisplayCategory, Array<{ id: string; name: string }>> = {
    Frontend: [],
    Backend: [],
    'Databases & Backend Services': [],
    'Tools & Platforms': [],
  };

  if (apiSkills.length === 0) {
    DEFAULT_SKILLS.forEach((item, index) => {
      groups[item.category].push({ id: `default-${index}`, name: item.name });
    });
    return groups;
  }

  const seen = new Set<string>();

  for (const skill of apiSkills) {
    if (skill.active === false) continue;
    const rawLower = skill.name.trim().toLowerCase();

    // Replace legacy Vercel default with preferred deployment platform Netlify; skip unrequested PostgreSQL
    if (rawLower === 'postgresql') continue;
    const normalizedName = rawLower === 'vercel' ? 'Netlify' : skill.name.trim();
    const dedupeKey = normalizedName.toLowerCase();

    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    const targetCategory =
      dedupeKey === 'netlify'
        ? 'Tools & Platforms'
        : classifySkill({ ...skill, name: normalizedName });

    groups[targetCategory].push({
      id: skill._id || dedupeKey,
      name: normalizedName,
    });
  }

  // Ensure Supabase is included under Databases & Backend Services if absent from an older seed
  if (!seen.has('supabase')) {
    groups['Databases & Backend Services'].push({ id: 'supabase-service', name: 'Supabase' });
  }

  // Ensure Netlify is included under Tools & Platforms if absent from an older seed
  if (!seen.has('netlify')) {
    groups['Tools & Platforms'].push({ id: 'netlify-platform', name: 'Netlify' });
  }

  return groups;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills, isLoading }) => {
  const groupedSkills = React.useMemo(() => buildGroupedSkills(skills), [skills]);

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 bg-slate-50/60 dark:bg-slate-900/30 border-y border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="space-y-2 mb-10 sm:mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
            Skills
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
            Technologies I Use
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            Technologies and tools I use to build modern web applications, develop backend systems, and manage software projects.
          </p>
        </motion.div>

        {/* 2x2 Compact Category Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-44 rounded-2xl bg-slate-200/70 dark:bg-slate-800/50 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CATEGORY_CONFIGS.map((cat, idx) => {
              const Icon = cat.icon;
              const items = groupedSkills[cat.id];

              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 sm:p-6 shadow-sm"
                >
                  {/* Category Header */}
                  <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                        {cat.title}
                      </h3>
                    </div>
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                      {items.length}
                    </span>
                  </div>

                  {/* Compact Technology Items */}
                  <div className="flex flex-wrap gap-2.5">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 hover:border-primary-500/50 dark:hover:border-primary-500/40 hover:bg-white dark:hover:bg-slate-800/70 transition-colors"
                      >
                        <TechIcon name={item.name} className="w-5 h-5 shrink-0" />
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
